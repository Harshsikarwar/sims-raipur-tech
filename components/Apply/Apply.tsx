"use client";

import { FormEvent, useState } from "react";
import "./apply.css";

type ApplicationData = {
  fullName: string;
  email: string;
  mobile: string;
  city: string;
  college: string;
  qualification: string;
  course: string;
  currentYear: string;
  technicalKnowledge: string;
  internshipType: string;
  technicalDomain: string;
  reason: string;
  message: string;
  resume: File | null;
};

const initialData: ApplicationData = {
  fullName: "",
  email: "",
  mobile: "",
  city: "",
  college: "",
  qualification: "",
  course: "",
  currentYear: "",
  technicalKnowledge: "",
  internshipType: "",
  technicalDomain: "",
  reason: "",
  message: "",
  resume: null,
};

const steps = [
  "Personal Details",
  "Education",
  "Internship",
  "Review & Submit",
];

export default function ApplyPage() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<ApplicationData>(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [apiError, setApiError] = useState("");

  const updateField = (field: keyof ApplicationData, value: string | File | null) => {
    setData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validateStep = () => {
    const nextErrors: Record<string, string> = {};

    if (step === 0) {
      if (!data.fullName.trim()) nextErrors.fullName = "Please enter your full name.";

      if (!data.email.trim()) {
        nextErrors.email = "Please enter your email.";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        nextErrors.email = "Please enter a valid email address.";
      }

      if (!/^[6-9]\d{9}$/.test(data.mobile)) {
        nextErrors.mobile = "Enter a valid 10-digit Indian mobile number.";
      }

      if (!data.city.trim()) nextErrors.city = "Please enter your current city.";
    }

    if (step === 1) {
      if (!data.college.trim()) nextErrors.college = "Please enter your college or university.";
      if (!data.qualification) nextErrors.qualification = "Please select your qualification.";
      if (!data.course.trim()) nextErrors.course = "Please enter your course or degree.";
      if (!data.currentYear) nextErrors.currentYear = "Please select your current academic year.";
      if (!data.technicalKnowledge.trim()) {
        nextErrors.technicalKnowledge = "Please describe your technical knowledge.";
      }
    }

    if (step === 2) {
      if (!data.internshipType) nextErrors.internshipType = "Please select an internship category.";
      if (!data.technicalDomain) nextErrors.technicalDomain = "Please select your preferred domain.";
      if (!data.reason.trim()) nextErrors.reason = "Please tell us why you want to join.";
      if (data.resume && data.resume.type !== "application/pdf") {
        nextErrors.resume = "Only PDF resumes are accepted.";
      }
      if (data.resume && data.resume.size > 5 * 1024 * 1024) {
        nextErrors.resume = "Resume must be smaller than 5 MB.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const nextStep = () => {
    if (!validateStep()) return;
    setStep((prev) => Math.min(prev + 1, steps.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const previousStep = () => {
    setStep((prev) => Math.max(prev - 1, 0));
    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setApiError("");

    if (!data.fullName || !data.email || !data.mobile) {
      setApiError("Some required application details are missing.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        if (value instanceof File) {
          formData.append(key, value);
        } else if (value !== null) {
          formData.append(key, String(value));
        }
      });

      const response = await fetch("/api/apply", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to submit your application.");
      }

      setSuccess(result.applicationId || "Your application has been submitted.");
      setData(initialData);
      setStep(0);
    } catch (error) {
      setApiError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field: keyof ApplicationData) =>
    errors[field] ? "form-control invalid" : "form-control";

  return (
    <main className="apply-page">
      <div className="apply-noise" />

      <section className="apply-hero">
        <div className="apply-eyebrow">
          <span className="eyebrow-dot" />
          SIMS RAIPUR TECH · CAREER OPPORTUNITY
        </div>

        <h1>
          Start your <span>journey.</span>
        </h1>

        <p>
          Take the next step towards practical experience, technical
          learning, and professional growth.
        </p>
      </section>

      {success ? (
        <section className="apply-success">
          <div className="success-icon">✓</div>
          <p className="form-kicker">APPLICATION RECEIVED</p>
          <h2>Thank you for applying!</h2>
          <p>
            Your application has been submitted successfully. Our team will
            review your details and contact you if you are shortlisted.
          </p>
          <div className="application-id">
            <span>Application reference</span>
            <strong>{success}</strong>
          </div>
          <button
            type="button"
            className="primary-btn"
            onClick={() => setSuccess("")}
          >
            Back to application <span>→</span>
          </button>
        </section>
      ) : (
        <section className="apply-layout">
          <aside className="apply-sidebar">
            <div className="sidebar-heading">
              <span>APPLICATION PROCESS</span>
              <h2>Four steps.<br />One opportunity.</h2>
            </div>

            <div className="step-list">
              {steps.map((label, index) => (
                <div
                  key={label}
                  className={`step-item ${step === index ? "active" : ""} ${
                    step > index ? "completed" : ""
                  }`}
                >
                  <div className="step-number">
                    {step > index ? "✓" : `0${index + 1}`}
                  </div>
                  <div>
                    <strong>{label}</strong>
                    <small>
                      {index === 0 && "Tell us about yourself"}
                      {index === 1 && "Your academic background"}
                      {index === 2 && "Choose your internship"}
                      {index === 3 && "Check and submit"}
                    </small>
                  </div>
                </div>
              ))}
            </div>

            <div className="sidebar-note">
              <span className="note-icon">✳</span>
              <div>
                <strong>Before you begin</strong>
                <p>
                  Keep your academic details and contact information ready.
                  Resume upload is optional.
                </p>
              </div>
            </div>
          </aside>

          <div className="apply-form-panel">
            <div className="form-top">
              <div>
                <span className="form-kicker">
                  STEP 0{step + 1} / 04
                </span>
                <h2>{steps[step]}</h2>
              </div>
              <span className="step-percentage">
                {Math.round(((step + 1) / steps.length) * 100)}%
              </span>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${((step + 1) / steps.length) * 100}%` }}
              />
            </div>

            <form onSubmit={handleSubmit}>
              {step === 0 && (
                <div className="form-step">
                  <p className="step-description">
                    Let's get to know you. Enter your basic contact details.
                  </p>

                  <div className="field-group">
                    <label htmlFor="fullName">Full name <i>*</i></label>
                    <input
                      id="fullName"
                      className={inputClass("fullName")}
                      placeholder="Enter your full name"
                      value={data.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                    />
                    {errors.fullName && <small className="error-text">{errors.fullName}</small>}
                  </div>

                  <div className="field-grid">
                    <div className="field-group">
                      <label htmlFor="email">Email address <i>*</i></label>
                      <input
                        id="email"
                        type="email"
                        className={inputClass("email")}
                        placeholder="you@example.com"
                        value={data.email}
                        onChange={(e) => updateField("email", e.target.value)}
                      />
                      {errors.email && <small className="error-text">{errors.email}</small>}
                    </div>

                    <div className="field-group">
                      <label htmlFor="mobile">Mobile number <i>*</i></label>
                      <input
                        id="mobile"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        className={inputClass("mobile")}
                        placeholder="10-digit mobile number"
                        value={data.mobile}
                        onChange={(e) =>
                          updateField("mobile", e.target.value.replace(/\D/g, ""))
                        }
                      />
                      {errors.mobile && <small className="error-text">{errors.mobile}</small>}
                    </div>
                  </div>

                  <div className="field-group">
                    <label htmlFor="city">Current city <i>*</i></label>
                    <input
                      id="city"
                      className={inputClass("city")}
                      placeholder="Your city"
                      value={data.city}
                      onChange={(e) => updateField("city", e.target.value)}
                    />
                    {errors.city && <small className="error-text">{errors.city}</small>}
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="form-step">
                  <p className="step-description">
                    Share your academic background and the technical skills
                    you have started learning.
                  </p>

                  <div className="field-group">
                    <label htmlFor="college">College / University <i>*</i></label>
                    <input
                      id="college"
                      className={inputClass("college")}
                      placeholder="Enter college or university name"
                      value={data.college}
                      onChange={(e) => updateField("college", e.target.value)}
                    />
                    {errors.college && <small className="error-text">{errors.college}</small>}
                  </div>

                  <div className="field-grid">
                    <div className="field-group">
                      <label htmlFor="qualification">Qualification <i>*</i></label>
                      <select
                        id="qualification"
                        className={inputClass("qualification")}
                        value={data.qualification}
                        onChange={(e) => updateField("qualification", e.target.value)}
                      >
                        <option value="">Select qualification</option>
                        <option value="Undergraduate">Undergraduate</option>
                        <option value="Postgraduate">Postgraduate</option>
                        <option value="Diploma">Diploma</option>
                        <option value="Graduate">Graduate</option>
                        <option value="Other">Other</option>
                      </select>
                      {errors.qualification && <small className="error-text">{errors.qualification}</small>}
                    </div>

                    <div className="field-group">
                      <label htmlFor="course">Course / Degree <i>*</i></label>
                      <input
                        id="course"
                        className={inputClass("course")}
                        placeholder="e.g. BCA, B.Tech, MCA"
                        value={data.course}
                        onChange={(e) => updateField("course", e.target.value)}
                      />
                      {errors.course && <small className="error-text">{errors.course}</small>}
                    </div>
                  </div>

                  <div className="field-group">
                    <label htmlFor="currentYear">Current academic year <i>*</i></label>
                    <select
                      id="currentYear"
                      className={inputClass("currentYear")}
                      value={data.currentYear}
                      onChange={(e) => updateField("currentYear", e.target.value)}
                    >
                      <option value="">Select your year</option>
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                      <option value="Final Year">Final Year</option>
                      <option value="Graduated">Graduated</option>
                    </select>
                    {errors.currentYear && <small className="error-text">{errors.currentYear}</small>}
                  </div>

                  <div className="field-group">
                    <label htmlFor="technicalKnowledge">
                      Technical knowledge / skills <i>*</i>
                    </label>
                    <textarea
                      id="technicalKnowledge"
                      className={inputClass("technicalKnowledge")}
                      placeholder="Mention languages, tools, technologies or subjects you know..."
                      rows={4}
                      value={data.technicalKnowledge}
                      onChange={(e) => updateField("technicalKnowledge", e.target.value)}
                    />
                    {errors.technicalKnowledge && (
                      <small className="error-text">{errors.technicalKnowledge}</small>
                    )}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="form-step">
                  <p className="step-description">
                    Choose the internship category and technical area that
                    match your interests.
                  </p>

                  <div className="field-group">
                    <label>Choose internship category <i>*</i></label>
                    <div className="choice-grid">
                      <button
                        type="button"
                        className={`choice-card ${data.internshipType === "Paid" ? "selected" : ""}`}
                        onClick={() => updateField("internshipType", "Paid")}
                      >
                        <span className="choice-tag">PAID INTERNSHIP</span>
                        <strong>Paid</strong>
                        <span className="choice-price">₹5,000 stipend</span>
                        <small>3 months · 4 hours/day · Interview required</small>
                      </button>

                      <button
                        type="button"
                        className={`choice-card ${data.internshipType === "Unpaid" ? "selected" : ""}`}
                        onClick={() => updateField("internshipType", "Unpaid")}
                      >
                        <span className="choice-tag">LEARNING TRACK</span>
                        <strong>Unpaid</strong>
                        <span className="choice-price">Skill development</span>
                        <small>3 months · 2 hours/day · Basic knowledge required</small>
                      </button>
                    </div>
                    {errors.internshipType && (
                      <small className="error-text">{errors.internshipType}</small>
                    )}
                    <p className="field-hint">
                      Both categories are on-site at SIMS Raipur. The paid
                      stipend is provided at successful completion.
                    </p>
                  </div>

                  <div className="field-group">
                    <label htmlFor="technicalDomain">Preferred technical domain <i>*</i></label>
                    <select
                      id="technicalDomain"
                      className={inputClass("technicalDomain")}
                      value={data.technicalDomain}
                      onChange={(e) => updateField("technicalDomain", e.target.value)}
                    >
                      <option value="">Select your preferred domain</option>
                      <option value="Web Development">Web Development</option>
                      <option value="Python Development">Python Development</option>
                      <option value="Java Development">Java Development</option>
                      <option value="Data Science">Data Science</option>
                      <option value="Artificial Intelligence / Gen AI">Artificial Intelligence / Gen AI</option>
                      <option value="Database Management">Database Management</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.technicalDomain && (
                      <small className="error-text">{errors.technicalDomain}</small>
                    )}
                  </div>

                  <div className="field-group">
                    <label htmlFor="reason">Why do you want to join this internship? <i>*</i></label>
                    <textarea
                      id="reason"
                      className={inputClass("reason")}
                      placeholder="Tell us about your goals and what you expect to learn..."
                      rows={4}
                      value={data.reason}
                      onChange={(e) => updateField("reason", e.target.value)}
                    />
                    {errors.reason && <small className="error-text">{errors.reason}</small>}
                  </div>

                  <div className="field-group">
                    <label htmlFor="resume">Resume (PDF, optional)</label>
                    <label className="upload-box" htmlFor="resume">
                      <span className="upload-icon">↑</span>
                      <strong>{data.resume ? data.resume.name : "Choose your resume"}</strong>
                      <small>PDF only · Maximum 5 MB</small>
                      <input
                        id="resume"
                        type="file"
                        accept=".pdf,application/pdf"
                        onChange={(e) =>
                          updateField("resume", e.target.files?.[0] || null)
                        }
                      />
                    </label>
                    {errors.resume && <small className="error-text">{errors.resume}</small>}
                  </div>

                  <div className="field-group">
                    <label htmlFor="message">Additional message (optional)</label>
                    <textarea
                      id="message"
                      className="form-control"
                      placeholder="Anything else you would like us to know?"
                      rows={3}
                      value={data.message}
                      onChange={(e) => updateField("message", e.target.value)}
                    />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="form-step review-step">
                  <p className="step-description">
                    Review your information carefully before submitting your
                    application.
                  </p>

                  <ReviewSection
                    title="Personal details"
                    onEdit={() => setStep(0)}
                    items={[
                      ["Full name", data.fullName],
                      ["Email", data.email],
                      ["Mobile", data.mobile],
                      ["City", data.city],
                    ]}
                  />

                  <ReviewSection
                    title="Education"
                    onEdit={() => setStep(1)}
                    items={[
                      ["College", data.college],
                      ["Qualification", data.qualification],
                      ["Course", data.course],
                      ["Academic year", data.currentYear],
                      ["Technical knowledge", data.technicalKnowledge],
                    ]}
                  />

                  <ReviewSection
                    title="Internship preferences"
                    onEdit={() => setStep(2)}
                    items={[
                      ["Category", data.internshipType],
                      ["Domain", data.technicalDomain],
                      ["Resume", data.resume?.name || "Not uploaded"],
                      ["Reason", data.reason],
                      ["Additional message", data.message || "Not provided"],
                    ]}
                  />

                  <div className="declaration">
                    <span>✓</span>
                    <p>
                      By submitting this form, I confirm that the information
                      provided is accurate and may be used by SIMS Raipur Tech
                      for internship application and selection purposes.
                    </p>
                  </div>

                  {apiError && <div className="api-error">{apiError}</div>}
                </div>
              )}

              <div className="form-actions">
                {step > 0 ? (
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={previousStep}
                    disabled={loading}
                  >
                    <span>←</span> Back
                  </button>
                ) : (
                  <span />
                )}

                {step < steps.length - 1 ? (
                  <button
                    type="button"
                    className="primary-btn"
                    onClick={nextStep}
                  >
                    Continue <span>→</span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="primary-btn"
                    disabled={loading}
                  >
                    {loading ? "Submitting..." : "Submit application"}
                    {!loading && <span>→</span>}
                  </button>
                )}
              </div>
            </form>

            <div className="form-footer">
              <span>SIMS RAIPUR TECH</span>
              <span>APPLICATION FORM · 2026</span>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

function ReviewSection({
  title,
  items,
  onEdit,
}: {
  title: string;
  items: [string, string][];
  onEdit: () => void;
}) {
  return (
    <div className="review-section">
      <div className="review-heading">
        <h3>{title}</h3>
        <button type="button" onClick={onEdit}>Edit ↗</button>
      </div>
      <div className="review-grid">
        {items.map(([label, value]) => (
          <div className="review-item" key={label}>
            <span>{label}</span>
            <strong>{value || "—"}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}