"use server";

import nodemailer from "nodemailer";

export interface ContactFormState {
  success: boolean;
  message: string;
}

export interface ContactFormInput {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Server Action to validate and send a contact form submission via SMTP.
 */
export async function sendContactEmail(
  input: ContactFormInput
): Promise<ContactFormState> {
  const name = input.name?.trim() ?? "";
  const email = input.email?.trim() ?? "";
  const phone = input.phone?.trim() ?? "";
  const subject = input.subject?.trim() ?? "";
  const message = input.message?.trim() ?? "";

  if (!name) {
    return { success: false, message: "Please enter your full name." };
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    return { success: false, message: "Please enter a valid email address." };
  }

  if (!message) {
    return { success: false, message: "Please enter your message." };
  }

  const smtpHost = process.env.SMTP_HOST || process.env.EMAIL_HOST;
  const smtpPort = Number(
    process.env.SMTP_PORT || process.env.EMAIL_PORT || "587"
  );
  const smtpUser = process.env.SMTP_USER || process.env.EMAIL_HOST_USER;
  const smtpPass = process.env.SMTP_PASS || process.env.EMAIL_HOST_PASSWORD;
  const receiverEmail =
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
    console.error("Missing SMTP configuration in environment variables.");
    return {
      success: false,
      message:
        "Email service is not configured yet. Please try again later or contact us directly.",
    };
  }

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

    const mailSubject = subject || `Website enquiry from ${name} - SIMS Raipur`;

    await transporter.sendMail({
      from: `"SIMS Website Contact" <${fromEmail}>`,
      to: receiverEmail,
      replyTo: email,
      subject: mailSubject,
      text: [
        "New contact form submission from SIMS Raipur website:",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        `Subject: ${subject || "General enquiry"}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
          <h2 style="margin-bottom: 12px;">New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject || "General enquiry")}</p>
          <hr style="margin: 16px 0; border: none; border-top: 1px solid #e5e7eb;" />
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    return {
      success: true,
      message: "Thank you! Your message has been sent successfully.",
    };
  } catch (error) {
    console.error("Failed to send contact email:", error);
    return {
      success: false,
      message: "Failed to send your message. Please try again later.",
    };
  }
}
