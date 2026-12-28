"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  sendContactEmail,
  type ContactFormState,
} from "../../app/actions/contact";
import styles from "./Contact.module.css";

const CONTACT_EMAIL = "your-email@example.com"; // Replace with official SIMS email
const ADDRESS = "GE Road, Choubey Colony, Raipur, Chhattisgarh";

export default function Contact() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<ContactFormState | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const elements = section.querySelectorAll(`.${styles.reveal}`);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    try {
      const result = await sendContactEmail(form);
      setStatus(result);

      if (result.success) {
        setForm({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      }
    } catch {
      setStatus({
        success: false,
        message: "An unexpected error occurred. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className={styles.contact} ref={sectionRef} id="contact">
      <div className={styles.backgroundGrid} />
      <div className={styles.ambientGlow} />

      <div className={styles.container}>
        {/* Heading */}
        <div className={`${styles.heading} ${styles.reveal}`}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            GET IN TOUCH
          </span>

          <h1>
            Let's Start a <span>Conversation.</span>
          </h1>

          <p>
            Have a question about our training programs, internships, or
            services? Send us a message and we'll be happy to assist you.
          </p>
        </div>

        {/* Contact Content */}
        <div className={styles.contactLayout}>
          {/* Left Information */}
          <div className={`${styles.infoPanel} ${styles.reveal}`}>
            <div className={styles.infoHeader}>
              <span className={styles.smallLabel}>CONTACT INFORMATION</span>
              <h2>
                We'd love to <span>hear from you.</span>
              </h2>
              <p>
                Reach out to our team for information and assistance.
              </p>
            </div>

            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <div className={styles.iconBox}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect
                      x="3"
                      y="5"
                      width="18"
                      height="14"
                      rx="2"
                    />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </div>
                <div>
                  <span>Email</span>
                  <a href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.iconBox}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </div>
                <div>
                  <span>Our Location</span>
                  <p>{ADDRESS}</p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.iconBox}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </div>
                <div>
                  <span>Working Hours</span>
                  <p>Contact us for availability</p>
                </div>
              </div>
            </div>

            <div className={styles.infoFooter}>
              <div className={styles.footerDot} />
              <span>We look forward to connecting with you.</span>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`${styles.formPanel} ${styles.reveal}`}>
            <div className={styles.formHeading}>
              <span className={styles.smallLabel}>SEND US A MESSAGE</span>
              <h2>How can we help?</h2>
              <p>Fill in the details below to get in touch with us.</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className={styles.formGrid}>
                <div className={styles.field}>
                  <label htmlFor="contact-name">Full Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-email">Email Address *</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-phone">Phone Number</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={form.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="What is this regarding?"
                    value={form.subject}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-message">Your Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message here..."
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className={styles.submitButton}
                disabled={isSubmitting}
              >
                <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </button>

              {status && (
                <p
                  className={styles.formNote}
                  role="status"
                  style={{
                    color: status.success ? "#16a34a" : "#dc2626",
                  }}
                >
                  {status.message}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Map */}
        <div className={`${styles.mapSection} ${styles.reveal}`}>
          <div className={styles.mapHeading}>
            <div>
              <span className={styles.smallLabel}>FIND US</span>
              <h2>Our <span>Location.</span></h2>
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                ADDRESS
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mapLink}
            >
              Open in Google Maps
              <span>↗</span>
            </a>
          </div>

          <div className={styles.mapFrame}>
            <iframe
              title="SIMS Raipur location on Google Maps"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                ADDRESS
              )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}