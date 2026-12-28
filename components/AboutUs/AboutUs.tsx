
"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import styles from "./AboutUs.module.css";

type FacultyMember = {
  name: string;
  designation: string;
  expertise: string;
  image: string;
};

const FACULTY: FacultyMember[] = [
  {
    name: "Dr. Rajat Yadu",
    designation: "Training Provider",
    expertise: "Expert Guidance",
    image: "",
  },
  {
    name: "Mr. P. Nishad",
    designation: "PhD Scholar, NIT Raipur",
    expertise: "Technical Mentorship",
    image: "",
  },
];

const FACTS = [
  { number: "01", label: "Organization", value: "SIMS Raipur Pvt. Ltd." },
  { number: "02", label: "Industry", value: "Technology & Education" },
  { number: "03", label: "Specialization", value: "Computer Science & IT" },
  { number: "04", label: "Approach", value: "Practical Learning" },
];

const OBJECTIVES = [
  {
    number: "01",
    title: "Learning Through Practice",
    description:
      "Connecting theoretical knowledge with practical implementation and real-world applications.",
  },
  {
    number: "02",
    title: "Technical Excellence",
    description:
      "Building strong technical foundations and encouraging continuous learning.",
  },
  {
    number: "03",
    title: "Industry Readiness",
    description:
      "Developing the skills and confidence required in professional environments.",
  },
  {
    number: "04",
    title: "Professional Development",
    description:
      "Encouraging responsibility, teamwork, communication and workplace discipline.",
  },
];

function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${
        visible ? styles.visible : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* Responsive auto-changing fade slider */
function AutoSlider({
  items,
  className = "",
  label,
  desktopCount = 2,
}: {
  items: ReactNode[];
  className?: string;
  label: string;
  desktopCount?: number;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth <= 600) {
        setVisibleCount(1);
      } else if (window.innerWidth <= 959) {
        setVisibleCount(2);
      } else {
        setVisibleCount(desktopCount);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);

    return () => window.removeEventListener("resize", updateVisibleCount);
  }, [desktopCount]);

  const pageCount = Math.ceil(items.length / visibleCount);

  useEffect(() => {
    setActiveIndex(0);
  }, [visibleCount]);

  useEffect(() => {
    if (pageCount <= 1) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % pageCount);
    }, 4500);

    return () => window.clearInterval(interval);
  }, [pageCount]);

  const previous = () => {
    setActiveIndex((current) =>
      current === 0 ? pageCount - 1 : current - 1
    );
  };

  const next = () => {
    setActiveIndex((current) => (current + 1) % pageCount);
  };

  const visibleItems = items.slice(
    activeIndex * visibleCount,
    activeIndex * visibleCount + visibleCount
  );

  return (
    <div className={`${styles.autoSlider} ${className}`}>
      <div className={styles.sliderViewport}>
        <div
          key={`${activeIndex}-${visibleCount}`}
          className={styles.sliderTrack}
          aria-live="polite"
        >
          {visibleItems}
        </div>
      </div>

      {pageCount > 1 && (
        <div className={styles.sliderControls}>
          <button
            type="button"
            className={styles.sliderArrow}
            onClick={previous}
            aria-label={`Previous ${label}`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <div className={styles.sliderDots}>
            {Array.from({ length: pageCount }).map((_, index) => (
              <button
                type="button"
                key={index}
                className={`${styles.sliderDot} ${
                  activeIndex === index ? styles.activeDot : ""
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to ${label} slide ${index + 1}`}
                aria-current={
                  activeIndex === index ? "true" : undefined
                }
              />
            ))}
          </div>

          <button
            type="button"
            className={styles.sliderArrow}
            onClick={next}
            aria-label={`Next ${label}`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

export default function AboutUs() {
  const factCards = FACTS.map((fact) => (
    <article className={styles.factCard} key={fact.number}>
      <span className={styles.factNumber}>{fact.number}</span>

      <div>
        <span className={styles.factLabel}>{fact.label}</span>
        <h3>{fact.value}</h3>
      </div>
    </article>
  ));

  const objectiveCards = OBJECTIVES.map((objective) => (
    <article className={styles.objectiveCard} key={objective.number}>
      <span className={styles.objectiveNumber}>
        {objective.number}
      </span>

      <div className={styles.objectiveIcon}>
        <span />
      </div>

      <h3>{objective.title}</h3>
      <p>{objective.description}</p>
    </article>
  ));

  const facultyCards = FACULTY.map((member, index) => (
    <article className={styles.facultyCard} key={member.name}>
      <div className={styles.facultyImage}>
        {member.image ? (
          <img src={member.image} alt={member.name} />
        ) : (
          <div className={styles.imagePlaceholder}>
            <span>FACULTY IMAGE</span>
          </div>
        )}

        <span className={styles.facultyImageIndex}>
          0{index + 1}
        </span>
      </div>

      <div className={styles.facultyInfo}>
        <span className={styles.facultyExpertise}>
          {member.expertise}
        </span>

        <h3>{member.name}</h3>
        <p>{member.designation}</p>
      </div>
    </article>
  ));

  return (
    <section className={styles.about} id="about">
      <div className={styles.backgroundGrid} aria-hidden="true" />
      <div className={styles.ambientGlow} aria-hidden="true" />

      <div className={styles.wrap}>
        {/* Company Information */}
        <Reveal className={styles.factsSection}>
          <div className={styles.sectionTop}>
            <div>
              <span className={styles.eyebrow}>
                ABOUT THE COMPANY
              </span>
              <h2>SIMS Raipur</h2>
            </div>

            <p>
              An organization focused on technology, education and
              professional growth.
            </p>
          </div>

          <AutoSlider
            items={factCards}
            className={styles.factsGrid}
            label="company facts"
            desktopCount={4}
          />
        </Reveal>

        {/* Objectives */}
        <Reveal className={styles.objectivesSection}>
          <div className={styles.sectionTop}>
            <div>
              <span className={styles.eyebrow}>OUR APPROACH</span>
              <h2>What We Focus On</h2>
            </div>

            <p>
              Our focus is on developing technical abilities and
              preparing learners for professional environments.
            </p>
          </div>

          <AutoSlider
            items={objectiveCards}
            className={styles.objectivesGrid}
            label="objectives"
            desktopCount={2}
          />
        </Reveal>

        {/* Expert Faculty */}
        <Reveal className={styles.facultySection}>
          <div className={styles.sectionTop}>
            <div>
              <span className={styles.eyebrow}>
                LEARN FROM THE EXPERTS
              </span>
              <h2>Expert Guidance & Faculty</h2>
            </div>

            <p>
              Guidance and mentorship to support technical learning
              and professional development.
            </p>
          </div>

          <AutoSlider
            items={facultyCards}
            className={styles.facultyGrid}
            label="faculty members"
            desktopCount={2}
          />
        </Reveal>
      </div>
    </section>
  );
}
