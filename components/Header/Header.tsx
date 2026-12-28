"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Archivo, Space_Grotesk } from "next/font/google";
import styles from "./Header.module.css";

const display = Archivo({
  subsets: ["latin"],
  weight: ["800", "900"],
  variable: "--font-display",
});
const body = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
});

export type NavItem = {
  label: string;
  description: string;
  href: string;
  /** Renders as the highlighted call-to-action pill */
  highlight?: boolean;
};

const NAV: NavItem[] = [
  {
    label: "Internship Programs",
    description: "Paid and unpaid categories",
    href: "/#internship-programs",
  },
  {
    label: "Eligibility",
    description: "Qualifications and requirements",
    href: "/#eligibility",
  },
  {
    label: "Training",
    description: "Skills, practical learning and guidance",
    href: "/#training",
  },
  {
    label: "Apply Now",
    description: "Application form",
    href: "/apply",
    highlight: true,
  },
  {
    label: "About Us",
    description: "SIMS background and training providers",
    href: "/#about",
  },
  {
    label: "Contact",
    description: "Address, phone, email and location",
    href: "/#contact",
  },
];

type HeaderProps = {
  items?: NavItem[];
  /** Optional logo, e.g. "/images/sims-logo.jpg" (file in /public) */
  logoSrc?: string;
};

export default function Header({ items = NAV, logoSrc = "/images/sims-logo.jpg" }: HeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setOpen(false);

    if (href.startsWith("/#") && pathname === "/") {
      const targetId = href.slice(2);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.pushState(null, "", href);
      }
    }
  };

  // compact + glass style once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile menu after navigating
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // lock page scroll + Escape to close while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={[
        styles.header,
        display.variable,
        body.variable,
        scrolled || open ? styles.scrolled : "",
      ].join(" ")}
    >
      <div className={styles.bar}>
        {/* ------------------------------ Brand ------------------------------ */}
        <Link href="/" className={styles.brand} aria-label="SIMS Raipur Tech – home">
          {logoSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoSrc} alt="" className={styles.logo} />
          ) : (
            <span className={styles.mark} aria-hidden="true">
              S
            </span>
          )}
          <span className={styles.brandText}>
            <b>SIMS</b>
            <small>RAIPUR TECH</small>
          </span>
        </Link>

        {/* ------------------------- Desktop navigation ------------------------- */}
        <nav className={styles.nav} aria-label="Main">
          <ul>
            {items.map((item, i) => {
              const tipId = `nav-tip-${i}`;
              const last = i === items.length - 1;
              return (
                <li key={item.href} className={styles.item}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    aria-describedby={tipId}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={[
                      styles.link,
                      item.highlight ? styles.pill : "",
                      isActive(item.href) ? styles.active : "",
                    ].join(" ")}
                  >
                    {item.label}
                  </Link>
                  <span
                    id={tipId}
                    role="tooltip"
                    className={`${styles.tip} ${last ? styles.tipEnd : ""}`}
                  >
                    {item.description}
                  </span>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* --------------------------- Mobile toggle --------------------------- */}
        <button
          type="button"
          className={`${styles.burger} ${open ? styles.burgerOpen : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* ---------------------------- Mobile menu ---------------------------- */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`${styles.sheet} ${open ? styles.sheetOpen : ""}`}
      >
        <ul className={styles.sheetList}>
          {items.map((item, i) => (
            <li
              key={item.href}
              className={styles.sheetItem}
              style={{ "--i": i } as CSSProperties}
            >
              <Link
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={[
                  styles.sheetLink,
                  item.highlight ? styles.sheetCta : "",
                  isActive(item.href) ? styles.sheetActive : "",
                ].join(" ")}
              >
                <span className={styles.sheetText}>
                  <strong>{item.label}</strong>
                  <small>{item.description}</small>
                </span>
                <span className={styles.sheetArrow} aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}