
"use client";

import Link from "next/link";
import styles from "./Footer.module.css";

const FOOTER_LINKS = [
  { label: "Internship Programs", href: "#internship-programs" },
  { label: "Eligibility", href: "#eligibility" },
  { label: "Training", href: "#training" },
  { label: "Apply Now", href: "/apply" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {

  return (
    <footer className={styles.footer}>
      <div className={styles.footerGlow} aria-hidden="true" />

      <div className={styles.container}>
        {/* Main Footer */}
        <div className={styles.footerMain}>
          {/* Brand */}
          <div className={styles.brandColumn}>
            <Link href="/" className={styles.brand}>
              <span className={styles.brandMark}>S</span>

              <span className={styles.brandText}>
                <strong>SIMS</strong>
                <small>RAIPUR TECH</small>
              </span>
            </Link>

            <p className={styles.brandDescription}>
              Building practical skills, technical knowledge and
              professional confidence through structured internship
              and training opportunities.
            </p>

            <span className={styles.brandTagline}>
              LEARN. BUILD. GROW.
            </span>
          </div>

          {/* Navigation */}
          <div className={styles.linkColumn}>
            <h3>Explore</h3>

            <ul>
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className={styles.linkArrow}>↗</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.contactColumn}>
            <h3>Get In Touch</h3>

            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>@</span>

              <div>
                <span>Email</span>
                <a href="mailto:simsraipurtech@gmail.com">
                  simsraipurtech@gmail.com
                </a>
              </div>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>☎</span>

              <div>
                <span>Phone</span>
                <a href="tel:+918962240300">
                  +91 89622 40300
                </a>
              </div>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>⌖</span>

              <div>
                <span>Location</span>
                <p>Raipur, Chhattisgarh, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.footerBottom}>
          <p>
            © SIMS Raipur Tech. All rights reserved.
          </p>

          <div className={styles.bottomLinks}>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">
              Terms & Conditions
            </Link>
          </div>

          <a href="#" className={styles.backToTop}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
