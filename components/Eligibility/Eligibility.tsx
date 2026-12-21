"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import styles from "./Eligibility.module.css";

type TiltStyle = CSSProperties & {
  "--rotate-x"?: string;
  "--rotate-y"?: string;
  "--card-index"?: number;
};

const eligibilityCriteria = [
  {
    id: "degree-level",
    number: "01",
    label: "Degree level",
    title: "Bachelor's or Master's",
    description:
      "Students currently pursuing, or graduates who have completed, a Bachelor's or Master's degree can apply.",
    detail: "Pursuing students & graduates",
    icon: "◎",
  },
  {
    id: "relevant-qualifications",
    number: "02",
    label: "Relevant qualifications",
    title: "Computer Science & IT",
    description:
      "Relevant qualifications include BCA, MCA, B.Sc. (CS), M.Sc. (CS), B.Tech, or another relevant degree in Computer Science or IT.",
    detail: "BCA · MCA · B.Sc. (CS) · M.Sc. (CS) · B.Tech",
    icon: "⌘",
  },
  {
    id: "fundamentals",
    number: "03",
    label: "What you should know",
    title: "Fundamental knowledge",
    description:
      "Applicants should have fundamental knowledge of the post and technical skill they are applying for.",
    detail: "Know the basics of your chosen skill",
    icon: "✳",
  },
] as const;

function updateTilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === "touch") return;

  const element = event.currentTarget;
  const bounds = element.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;

  element.style.setProperty("--rotate-x", `${((0.5 - y) * 6).toFixed(2)}deg`);
  element.style.setProperty("--rotate-y", `${((x - 0.5) * 8).toFixed(2)}deg`);
}

function resetTilt(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--rotate-x", "0deg");
  event.currentTarget.style.setProperty("--rotate-y", "0deg");
}

export default function Eligibility() {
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
      setActiveSlide((current) => (current + 1) % eligibilityCriteria.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [isMobile, prefersReducedMotion, isPaused]);

  const showPreviousSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + eligibilityCriteria.length) % eligibilityCriteria.length,
    );
  };

  const showNextSlide = () => {
    setActiveSlide((current) => (current + 1) % eligibilityCriteria.length);
  };

  return (
    <section className={styles.section} aria-labelledby="eligibility-title" id="eligibility">
      <div className={styles.backgroundGrid} aria-hidden="true" />
      <div className={styles.ambientGlow} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.introGrid}>
          <div className={styles.introCopy}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} />
              SIMS RAIPUR TECH <span className={styles.eyebrowDivider}>/</span> ELIGIBILITY
            </p>

            <h2 className={styles.heading} id="eligibility-title">
              The right foundation. <span>A stronger start.</span>
            </h2>

            <p className={styles.description}>
              Our internship programme is intended for students pursuing or graduates of
              Bachelor's or Master's degrees in Computer Science or IT. Applicants should
              also understand the fundamentals of the post and skill they choose.
            </p>

            <div className={styles.metaList} aria-label="Eligibility overview">
              <span className={styles.metaItem}>
                <span className={styles.metaIcon} aria-hidden="true">⌂</span>
                Bachelor's & Master's
              </span>
              <span className={styles.metaItem}>
                <span className={styles.metaIcon} aria-hidden="true">⌘</span>
                Computer Science & IT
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
                    sizes="(max-width: 760px) 92vw, 48vw"
                  />
                </div>
              </div>
            </div>
            <span className={styles.imageCaption}>LEARN · PRACTISE · GROW</span>
          </div>
        </div>

        <div className={styles.criteriaHeader}>
          <div>
            <p className={styles.sectionKicker}>WHO CAN APPLY</p>
            <h3 className={styles.criteriaHeading}>A few things to check before applying.</h3>
          </div>
          <p className={styles.criteriaSubheading}>
            Review the academic background and foundational knowledge expected for the programme.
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
          aria-roledescription={isMobile ? "carousel" : undefined}
          aria-label="Internship eligibility criteria"
        >
          <div className={styles.cardGrid}>
            {eligibilityCriteria.map((criterion, index) => (
              <article
                key={criterion.id}
                className={`${styles.criteriaCard} ${isMobile && activeSlide === index ? styles.activeSlide : ""}`}
                onPointerMove={updateTilt}
                onPointerLeave={resetTilt}
                style={{ "--card-index": index } as TiltStyle}
                aria-hidden={isMobile && activeSlide !== index}
                inert={isMobile && activeSlide !== index}
                aria-label={`${criterion.number}. ${criterion.label}`}
              >
                <div className={styles.cardTopline}>
                  <span className={styles.cardLabel}>
                    <span className={styles.cardLabelDot} /> {criterion.label}
                  </span>
                  <span className={styles.cardNumber}>{criterion.number}</span>
                </div>

                <span className={styles.cardIcon} aria-hidden="true">{criterion.icon}</span>
                <h4 className={styles.cardTitle}>{criterion.title}</h4>
                <p className={styles.cardDescription}>{criterion.description}</p>

                <div className={styles.cardDetail}>
                  <span className={styles.detailMark} aria-hidden="true">↗</span>
                  <span>{criterion.detail}</span>
                </div>
                <span className={styles.cardEdgeGlow} aria-hidden="true" />
              </article>
            ))}
          </div>

          <div className={styles.sliderControls} aria-label="Eligibility slider controls">
            <button
              className={styles.sliderArrow}
              type="button"
              onClick={showPreviousSlide}
              aria-label="Previous eligibility criterion"
            >
              ‹
            </button>
            <div className={styles.sliderDots}>
              {eligibilityCriteria.map((criterion, index) => (
                <button
                  key={criterion.id}
                  type="button"
                  className={`${styles.sliderDot} ${activeSlide === index ? styles.activeDot : ""}`}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show ${criterion.label}`}
                  aria-current={activeSlide === index ? "true" : undefined}
                />
              ))}
            </div>
            <span className={styles.slideCount} aria-live="polite">
              0{activeSlide + 1} <span>/</span> 0{eligibilityCriteria.length}
            </span>
            <button
              className={styles.sliderArrow}
              type="button"
              onClick={showNextSlide}
              aria-label="Next eligibility criterion"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
