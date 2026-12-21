"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Archivo, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import GoldenBrandLockup from "@/components/GoldenBrandLockup/GoldenBrandLockup";
import styles from "./HeroBanner.module.css";

const display = Archivo({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display",
});
const body = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-mono",
});

/** Lines that "boot" on the PC screen as the visitor scrolls (t = scroll progress threshold) */
const BOOT_LINES = [
  { label: "LOADING SKILLS", t: 0.18 },
  { label: "BUILDING PROJECTS", t: 0.4 },
  { label: "SHAPING FUTURES", t: 0.62 },
];

type HeroBannerProps = {
  /** Where the CTA goes */
  ctaHref?: string;
  /** Optional logo, e.g. "/sims-logo.png" (place the file in /public) */
  logoSrc?: string;
  /** Path of the PC image (blank-screen version, text is rendered live on top) */
  pcSrc?: string;
};

export default function HeroBanner({
  ctaHref = "/apply",
  logoSrc,
  pcSrc = "/images/retro-pc.png",
}: HeroBannerProps) {
  const trackRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  // Scroll progress (0 -> 1 while the hero is pinned) smoothly interpolated as CSS variable --p
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let raf = 0;
    let current = 0;
    let target = 0;

    const getTarget = () => {
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      return total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
    };

    const tick = () => {
      raf = 0;
      target = getTarget();
      const diff = target - current;
      if (Math.abs(diff) < 0.0005) {
        current = target;
        el.style.setProperty("--p", current.toFixed(4));
        return;
      }
      current += diff * 0.22;
      el.style.setProperty("--p", current.toFixed(4));
      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    current = target = getTarget();
    el.style.setProperty("--p", current.toFixed(4));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Pointer tilt for the 3D feel
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--ry", `${(nx * 14).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-ny * 8).toFixed(2)}deg`);
  };
  const onLeave = () => {
    const el = tiltRef.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };

  return (
    <section
      ref={trackRef}
      className={`${styles.track} ${display.variable} ${body.variable} ${mono.variable}`}
      aria-labelledby="sims-hero-title"
    >
      <div className={styles.sticky} onPointerMove={onMove} onPointerLeave={onLeave}>
        <div className={styles.glow} aria-hidden="true" />

        <div className={styles.inner}>
          {/* ------------------------------ Copy ------------------------------ */}
          <div className={styles.copy}>
            <GoldenBrandLockup logoSrc={logoSrc} />

            <h1 id="sims-hero-title" className={styles.title}>
              <span className={`${styles.line} ${styles.l1}`}>Building Skills.</span>
              <span className={`${styles.line} ${styles.l2}`}>Creating Opportunities.</span>
              <span className={`${styles.line} ${styles.l3}`}>Shaping Futures.</span>
            </h1>

            <p className={styles.sub}>
              Take the first step towards your tech career. Join our 3-month
              internship program and gain practical experience with guidance from
              experienced trainers.
            </p>

            <Link href={ctaHref} className={styles.cta}>
              <span>Apply for Internship</span>
              <span className={styles.arrow} aria-hidden="true">
                →
              </span>
            </Link>
          </div>

          {/* ------------------------------- PC ------------------------------- */}
          <div className={styles.stage}>
            <div className={styles.tilt} ref={tiltRef}>
              <div className={styles.pc}>
                <Image
                  src={pcSrc}
                  alt="Retro 90s desktop computer showing SIMS Raipur Tech on its screen"
                  width={1800}
                  height={1560}
                  priority
                  sizes="(min-width: 960px) 46vw, 90vw"
                  className={styles.pcImg}
                />

                {/* live text drawn on the monitor glass */}
                <div className={styles.screen} aria-hidden="true">
                  <p className={styles.cmd}>
                    <span className={styles.typed}>C:\&gt; RUN SIMS.EXE</span>
                  </p>

                  <div className={styles.name}>
                    <span className={styles.nameBig}>SIMS</span>
                    <span className={styles.nameSmall}>RAIPUR TECH</span>
                  </div>
                  <div className={styles.bar} />

                  <ul className={styles.boot}>
                    {BOOT_LINES.map((l) => (
                      <li
                        key={l.label}
                        className={styles.status}
                        style={{ "--t": l.t } as CSSProperties}
                      >
                        <span>&gt; {l.label}</span>
                        <i />
                        <b>OK</b>
                      </li>
                    ))}
                  </ul>

                  <span className={styles.prompt} />
                  <div className={styles.crt} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* scroll cue + progress */}
        <div className={styles.hint} aria-hidden="true">
          <span className={styles.mouse}>
            <i />
          </span>
          <span>Scroll</span>
        </div>
        <div className={styles.progress} aria-hidden="true">
          <div className={styles.progressFill} />
        </div>
      </div>
    </section>
  );
}