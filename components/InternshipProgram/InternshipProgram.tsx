"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import styles from "./InternshipProgram.module.css";

type InternshipProgramProps = {
  /** Destination for the application buttons. Defaults to the #apply section. */
  applyHref?: string;
};

type TiltStyle = CSSProperties & {
  "--rotate-x"?: string;
  "--rotate-y"?: string;
  "--card-index"?: number;
};

const programs = [
  {
    id: "paid",
    label: "Paid internship",
    title: "Paid Internship",
    amount: "₹5,000",
    amountCaption: "stipend paid at completion",
    description:
      "A three-month, on-site internship with expert-led training and a four-hour daily schedule. The stipend is paid at the end of the internship.",
    hours: "4 hours per working day",
    featured: true,
  },
  {
    id: "unpaid",
    label: "Unpaid internship",
    title: "Unpaid Internship",
    amount: "No stipend",
    amountCaption: "expert-led training",
    description:
      "A three-month, on-site internship with expert-led training and a two-hour daily schedule—suited to learners balancing training with their studies.",
    hours: "2 hours per working day",
    featured: false,
  },
] as const;

function updateTilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === "touch") return;

  const element = event.currentTarget;
  const bounds = element.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;

  element.style.setProperty("--rotate-x", `${((0.5 - y) * 7).toFixed(2)}deg`);
  element.style.setProperty("--rotate-y", `${((x - 0.5) * 9).toFixed(2)}deg`);
}

function resetTilt(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--rotate-x", "0deg");
  event.currentTarget.style.setProperty("--rotate-y", "0deg");
}

export default function InternshipProgram({
  applyHref = "#apply",
}: InternshipProgramProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 760px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncPreferences = () => {
      setIsMobile(mobileQuery.matches);
      setPrefersReducedMotion(motionQuery.matches);
      if (!mobileQuery.matches) setActiveSlide(0);
    };

    syncPreferences();
    mobileQuery.addEventListener("change", syncPreferences);
    motionQuery.addEventListener("change", syncPreferences);

    return () => {
      mobileQuery.removeEventListener("change", syncPreferences);
      motionQuery.removeEventListener("change", syncPreferences);
    };
  }, []);

  useEffect(() => {
    if (!isMobile || prefersReducedMotion || isPaused) return;

    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % programs.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [isMobile, prefersReducedMotion, isPaused]);

  const showPreviousSlide = () => {
    setActiveSlide((current) => (current - 1 + programs.length) % programs.length);
  };

  const showNextSlide = () => {
    setActiveSlide((current) => (current + 1) % programs.length);
  };

  return (
    <section className={styles.section} aria-labelledby="internship-program-title" id="#internship-programs">
      <div className={styles.backgroundGrid} aria-hidden="true" />
      <div className={styles.ambientGlow} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.introGrid}>
          <div className={styles.introCopy}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} />
              SIMS RAIPUR TECH <span className={styles.eyebrowDivider}>/</span> INTERNSHIPS
            </p>

            <h2 className={styles.heading} id="internship-program-title">
              Practical training. <span>Real experience.</span>
            </h2>

            <p className={styles.description}>
              Explore our three-month, on-site internship programmes in Raipur.
              Both tracks include training with experts, with different daily
              time commitments and stipend arrangements.
            </p>

            <div className={styles.metaList} aria-label="Internship overview">
              <span className={styles.metaItem}>
                <span className={styles.metaIcon} aria-hidden="true">◷</span>
                3 months
              </span>
              <span className={styles.metaItem}>
                <span className={styles.metaIcon} aria-hidden="true">⌖</span>
                On-site · Raipur
              </span>
              <span className={styles.metaItem}>
                <span className={styles.metaIcon} aria-hidden="true">✳</span>
                Training with experts
              </span>
            </div>
          </div>

          <div
            className={styles.visual}
            onPointerMove={updateTilt}
            onPointerLeave={resetTilt}
            aria-label="3D illustration of a trainer guiding two students during a coding session"
            role="img"
          >
            <div className={styles.visualSpin}>
              <div className={styles.visualFace}>
                <div className={styles.visualFrame}>
                  <Image
                    className={styles.visualImage}
                    src="/images/internship-3d.png"
                    alt="A trainer guiding two students as they work together on a laptop"
                    fill
                    priority={false}
                    sizes="(max-width: 760px) 92vw, 48vw"
                  />
                </div>
              </div>
              <div className={`${styles.visualFace} ${styles.visualFaceBack}`} aria-hidden="true">
                <div className={styles.visualFrame}>
                  <Image
                    className={styles.visualImage}
                    src="/images/internship-3d.png"
                    alt=""
                    fill
                    priority={false}
                    sizes="(max-width: 760px) 92vw, 48vw"
                  />
                </div>
              </div>
            </div>
            <span className={styles.imageCaption}>LEARN · PRACTISE · GROW</span>
          </div>
        </div>

        <div className={styles.programHeader}>
          <div>
            <p className={styles.sectionKicker}>OUR INTERNSHIP PROGRAMMES</p>
            <h3 className={styles.programHeading}>Choose your internship track.</h3>
          </div>
          <p className={styles.programSubheading}>
            Compare the two available options and choose the schedule that works for you.
          </p>
        </div>

        <div
          className={styles.cardSlider}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsPaused(false);
            }
          }}
        >
          <div className={styles.cardGrid}>
          {programs.map((program, index) => (
            <article
              key={program.id}
              className={`${styles.programCard} ${program.featured ? styles.featuredCard : ""} ${isMobile && activeSlide === index ? styles.activeSlide : ""}`}
              onPointerMove={updateTilt}
              onPointerLeave={resetTilt}
              style={{ "--card-index": index } as TiltStyle}
              aria-hidden={isMobile && activeSlide !== index}
              inert={isMobile && activeSlide !== index}
            >
              <div className={styles.cardTopline}>
                <span className={styles.cardLabel}>
                  <span className={styles.cardLabelDot} /> {program.label}
                </span>
                <span className={styles.cardNumber}>0{index + 1}</span>
              </div>

              <h4 className={styles.cardTitle}>{program.title}</h4>
              <p className={styles.cardDescription}>{program.description}</p>

              <div className={styles.stipendBlock}>
                <span className={styles.stipendAmount}>{program.amount}</span>
                <span className={styles.stipendCaption}>{program.amountCaption}</span>
              </div>

              <div className={styles.cardDetails}>
                <div className={styles.detailRow}>
                  <span>Duration</span>
                  <strong>3 months</strong>
                </div>
                <div className={styles.detailRow}>
                  <span>Daily schedule</span>
                  <strong>{program.hours}</strong>
                </div>
                <div className={styles.detailRow}>
                  <span>Training</span>
                  <strong>With experts</strong>
                </div>
                <div className={styles.detailRow}>
                  <span>Mode</span>
                  <strong>On-site · Raipur</strong>
                </div>
              </div>

              <a className={styles.cardLink} href={applyHref}>
                Apply for this internship <span aria-hidden="true">↗</span>
              </a>
              {program.featured && <span className={styles.cardEdgeGlow} aria-hidden="true" />}
            </article>
          ))}
          </div>

          <div className={styles.sliderControls} aria-label="Internship slider controls">
            <button className={styles.sliderArrow} type="button" onClick={showPreviousSlide} aria-label="Previous internship">
              ‹
            </button>
            <div className={styles.sliderDots}>
              {programs.map((program, index) => (
                <button
                  key={program.id}
                  type="button"
                  className={`${styles.sliderDot} ${activeSlide === index ? styles.activeDot : ""}`}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show ${program.title}`}
                  aria-current={activeSlide === index ? "true" : undefined}
                />
              ))}
            </div>
            <span className={styles.slideCount} aria-live="polite">
              0{activeSlide + 1} <span>/</span> 0{programs.length}
            </span>
            <button className={styles.sliderArrow} type="button" onClick={showNextSlide} aria-label="Next internship">
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
