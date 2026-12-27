"use server";

import nodemailer from "nodemailer";
import { google } from "googleapis";
import { Readable } from "stream";

export interface ApplyActionResult {
  success: boolean;
  applicationId?: string;
  error?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_REGEX = /^[6-9]\d{9}$/;
const MAX_RESUME_SIZE = 5 * 1024 * 1024; // 5 MB

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

async function appendApplicationToGoogleSheet(row: string[]): Promise<void> {
  const sheetId = process.env.GOOGLE_SHEET_ID;
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const range = process.env.GOOGLE_SHEET_RANGE || "Sheet1!A:P";

  if (!sheetId || !clientEmail || !privateKey) {
    console.warn(
      "Google Sheets credentials not configured; skipping sheet append."
    );
    return;
  }

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: [
      "https://www.googleapis.com/auth/spreadsheets",
      "https://www.googleapis.com/auth/drive.file",
    ],
  });

  const sheets = google.sheets({ version: "v4", auth });

  await sheets.spreadsheets.values.append({
    spreadsheetId: sheetId,
    range,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [row],
    },
  });
}

async function uploadResumeToGoogleDrive(
  filename: string,
  buffer: Buffer
): Promise<string | null> {
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID;

  if (!clientEmail || !privateKey) {
    return null;
  }

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/drive.file"],
  });

  const drive = google.drive({ version: "v3", auth });

  const fileMetadata: { name: string; parents?: string[] } = {
    name: filename,
  };
  if (folderId) {
    fileMetadata.parents = [folderId];
  }

  const created = await drive.files.create({
    requestBody: fileMetadata,
    media: {
      mimeType: "application/pdf",
      body: Readable.from(buffer),
    },
    fields: "id, webViewLink",
  });

  const fileId = created.data.id;
  if (!fileId) return null;

  await drive.permissions.create({
    fileId,
    requestBody: {
      role: "reader",
      type: "anyone",
    },
  });

  return created.data.webViewLink || `https://drive.google.com/file/d/${fileId}/view`;
}

/**
 * Server Action to validate an internship application (including optional PDF resume)
 * and email it to the SIMS admissions/HR inbox.
 */
export async function submitApplication(
  formData: FormData
): Promise<ApplyActionResult> {
  const fullName = getString(formData, "fullName");
  const email = getString(formData, "email");
  const mobile = getString(formData, "mobile");
  const city = getString(formData, "city");
  const college = getString(formData, "college");
  const qualification = getString(formData, "qualification");
  const course = getString(formData, "course");
  const currentYear = getString(formData, "currentYear");
  const technicalKnowledge = getString(formData, "technicalKnowledge");
  const internshipType = getString(formData, "internshipType");
  const technicalDomain = getString(formData, "technicalDomain");
  const reason = getString(formData, "reason");
  const message = getString(formData, "message");
  const resumeEntry = formData.get("resume");

  if (!fullName) {
    return { success: false, error: "Please enter your full name." };
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    return { success: false, error: "Please enter a valid email address." };
  }
  if (!MOBILE_REGEX.test(mobile)) {
    return {
      success: false,
      error: "Please enter a valid 10-digit Indian mobile number.",
    };
  }
  if (!city || !college || !qualification || !course || !currentYear) {
    return {
      success: false,
      error: "Please complete all required personal and education details.",
    };
  }
  if (!internshipType || !technicalDomain || !reason) {
    return {
      success: false,
      error: "Please complete all required internship details.",
    };
  }

  let resumeAttachment:
    | { filename: string; content: Buffer; contentType: string }
    | undefined;

  if (resumeEntry instanceof File && resumeEntry.size > 0) {
    if (resumeEntry.type !== "application/pdf") {
      return { success: false, error: "Only PDF resumes are accepted." };
    }
    if (resumeEntry.size > MAX_RESUME_SIZE) {
      return {
        success: false,
        error: "Resume must be smaller than 5 MB.",
      };
    }

    const arrayBuffer = await resumeEntry.arrayBuffer();
    resumeAttachment = {
      filename: resumeEntry.name || "resume.pdf",
      content: Buffer.from(arrayBuffer),
      contentType: "application/pdf",
    };
  }

  const smtpHost = process.env.SMTP_HOST || process.env.EMAIL_HOST;
  const smtpPort = Number(
    process.env.SMTP_PORT || process.env.EMAIL_PORT || "587"
  );
  const smtpUser = process.env.SMTP_USER || process.env.EMAIL_HOST_USER;
  const smtpPass = process.env.SMTP_PASS || process.env.EMAIL_HOST_PASSWORD;
  const receiverEmail =
    process.env.APPLY_RECEIVER_EMAIL ||
    process.env.CONTACT_RECEIVER_EMAIL ||
    process.env.DEFAULT_FROM_EMAIL ||
    smtpUser;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ||
    process.env.DEFAULT_FROM_EMAIL ||
    smtpUser;
  const isSecure =
    process.env.SMTP_SECURE === "true" ||
    process.env.EMAIL_USE_SSL?.trim().toLowerCase() === "true" ||
    smtpPort === 465;

  if (!smtpHost || !smtpUser || !smtpPass || !receiverEmail) {
    console.error("Missing SMTP/EMAIL configuration in environment variables.");
    return {
      success: false,
      error:
        "Application email service is not configured. Please try again later.",
    };
  }

  const applicationId = `SIMS-${Date.now().toString(36).toUpperCase()}`;

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: isSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"SIMS Internship Applications" <${fromEmail}>`,
      to: receiverEmail,
      replyTo: email,
      subject: `[${applicationId}] Internship Application: ${fullName} (${technicalDomain})`,
      text: [
        `Application ID: ${applicationId}`,
        "",
        "--- Personal Details ---",
        `Full Name: ${fullName}`,
        `Email: ${email}`,
        `Mobile: ${mobile}`,
        `City: ${city}`,
        "",
        "--- Education ---",
        `College/University: ${college}`,
        `Qualification: ${qualification}`,
        `Course/Degree: ${course}`,
        `Current Year: ${currentYear}`,
        `Technical Knowledge: ${technicalKnowledge || "Not provided"}`,
        "",
        "--- Internship Preferences ---",
        `Internship Type: ${internshipType}`,
        `Technical Domain: ${technicalDomain}`,
        `Reason to Join: ${reason}`,
        `Additional Message: ${message || "None"}`,
        `Resume Attached: ${resumeAttachment ? resumeAttachment.filename : "No"}`,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
          <h2 style="margin-bottom: 4px;">New Internship Application</h2>
          <p style="margin-top: 0; color: #4b5563;"><strong>Application ID:</strong> ${escapeHtml(applicationId)}</p>

          <h3>Personal Details</h3>
          <p><strong>Full Name:</strong> ${escapeHtml(fullName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Mobile:</strong> ${escapeHtml(mobile)}</p>
          <p><strong>City:</strong> ${escapeHtml(city)}</p>

          <h3>Education</h3>
          <p><strong>College/University:</strong> ${escapeHtml(college)}</p>
          <p><strong>Qualification:</strong> ${escapeHtml(qualification)}</p>
          <p><strong>Course/Degree:</strong> ${escapeHtml(course)}</p>
          <p><strong>Current Year:</strong> ${escapeHtml(currentYear)}</p>
          <p><strong>Technical Knowledge:</strong> ${escapeHtml(technicalKnowledge || "Not provided")}</p>

          <h3>Internship Preferences</h3>
          <p><strong>Internship Type:</strong> ${escapeHtml(internshipType)}</p>
          <p><strong>Technical Domain:</strong> ${escapeHtml(technicalDomain)}</p>
          <p><strong>Reason to Join:</strong></p>
          <p style="white-space: pre-wrap;">${escapeHtml(reason)}</p>
          <p><strong>Additional Message:</strong></p>
          <p style="white-space: pre-wrap;">${escapeHtml(message || "None")}</p>
        </div>
      `,
      attachments: resumeAttachment ? [resumeAttachment] : undefined,
    });

    let resumeCell = "None";
    if (resumeAttachment) {
      try {
        const driveUrl = await uploadResumeToGoogleDrive(
          `${applicationId}-${resumeAttachment.filename}`,
          resumeAttachment.content
        );
        resumeCell = driveUrl || resumeAttachment.filename;
      } catch (driveError) {
        console.warn("Google Drive upload failed, falling back to filename:", driveError);
        resumeCell = resumeAttachment.filename;
      }
    }

    await appendApplicationToGoogleSheet([
      applicationId,
      new Date().toISOString(),
      fullName,
      email,
      mobile,
      city,
      college,
      qualification,
      course,
      currentYear,
      technicalKnowledge,
      internshipType,
      technicalDomain,
      reason,
      message,
      resumeCell,
    ]);

    return {
      success: true,
      applicationId,
    };
  } catch (error) {
    console.error("Failed to send application email:", error);
    return {
      success: false,
      error: "Failed to submit your application. Please try again later.",
    };
  }
}
