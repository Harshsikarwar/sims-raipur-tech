import styles from "./Training.module.css";

type TrainingGalleryItem = {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt: string;
  layout: "large" | "tall" | "wide" | "standard";
};

type Trainer = {
  name: string;
  detail?: string;
  image?: string;
  imageAlt: string;
};

type TrainingProps = {
  /**
   * Add your images in /public/images/training and set the paths below.
   * Example: "/images/training/expert-guidance.jpg"
   */
  images?: Partial<Record<"expertGuidance" | "practicalLearning" | "technicalFundamentals" | "professionalGrowth", string>>;
  trainerImages?: Partial<Record<"rajatYadu" | "pNishad", string>>;
};

export default function Training({ images = {}, trainerImages = {} }: TrainingProps) {
  const galleryItems: TrainingGalleryItem[] = [
    {
      number: "01",
      eyebrow: "GUIDED BY EXPERTS",
      title: "Learn with expert guidance.",
      description:
        "Get guidance from experienced trainers as you learn and work on your chosen technical post and skill.",
      image: images.expertGuidance ?? "/images/Internship_guidance.png",
      imageAlt: "Trainer guiding students during a technical training session",
      layout: "large",
    },
    {
      number: "02",
      eyebrow: "PRACTICAL LEARNING",
      title: "Connect learning with practice.",
      description:
        "Apply the academic knowledge you have gained to practical work in a working environment.",
      image: images.practicalLearning ?? "/images/academic_knowledge.png",
      imageAlt: "Students applying their technical knowledge during training",
      layout: "tall",
    },
    {
      number: "03",
      eyebrow: "STRONG FUNDAMENTALS",
      title: "Strengthen your technical foundation.",
      description:
        "Build confidence in the fundamentals of your chosen post and skill with support from trainers.",
      image: images.technicalFundamentals ?? "/images/Person_interviewing.png",
      imageAlt: "Close-up of a student learning technical concepts on a computer",
      layout: "wide",
    },
    {
      number: "04",
      eyebrow: "PROFESSIONAL GROWTH",
      title: "Build habits for the workplace.",
      description:
        "Develop professional habits such as punctuality, regular attendance and responsibility.",
      image: images.professionalGrowth ?? "/images/Building_workplace.png",
      imageAlt: "Students collaborating in a professional training environment",
      layout: "standard",
    },
  ];

  const trainers: Trainer[] = [
    {
      name: "Dr. Rajat Yadu",
      image: trainerImages.rajatYadu,
      imageAlt: "Dr. Rajat Yadu, internship training provider",
    },
    {
      name: "Mr. P. Nishad",
      detail: "PhD Scholar, NIT Raipur",
      image: trainerImages.pNishad,
      imageAlt: "Mr. P. Nishad, internship training provider",
    },
  ];

  return (
    <section className={styles.training} aria-labelledby="training-title" id="training">
      <div className={styles.ambient} aria-hidden="true" />

      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.headingGroup}>
            <span className={styles.kicker}>
              <span className={styles.kickerDot} /> HOW YOU LEARN AT SIMS RAIPUR TECH
            </span>
            <h2 id="training-title" className={styles.title}>
              Training that turns <span>knowledge into practice.</span>
            </h2>
          </div>
          <p className={styles.intro}>
            Learn with expert guidance, apply what you know and develop the
            professional habits needed for your next step.
          </p>
        </header>

        <div className={styles.gallery}>
          {galleryItems.map((item) => (
            <article
              className={`${styles.card} ${styles[item.layout]}`}
              key={item.number}
            >
              <div
                className={styles.visual}
                role="img"
                aria-label={item.image ? item.imageAlt : undefined}
                style={
                  item.image
                    ? { backgroundImage: `url("${item.image}")` }
                    : undefined
                }
              >
                {!item.image && (
                  <div className={styles.imagePlaceholder} aria-hidden="true">
                    <span className={styles.placeholderNumber}>{item.number}</span>
                    <span className={styles.placeholderText}>ADD TRAINING IMAGE</span>
                    <span className={styles.placeholderHint}>/public/images/training/</span>
                  </div>
                )}
                <div className={styles.imageShade} />
                <div className={styles.visualTopline}>
                  <span className={styles.cardNumber}>{item.number}</span>
                  <span className={styles.visualTag}>SIMS RAIPUR TECH</span>
                </div>
                <div className={styles.cardCopy}>
                  <span className={styles.eyebrow}>{item.eyebrow}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span className={styles.cornerMark} aria-hidden="true">↗</span>
              </div>
            </article>
          ))}
        </div>

        <section className={styles.trainers} aria-labelledby="trainers-title">
          <div className={styles.trainersHeading}>
            <span className={styles.kicker}>LEARN FROM THE TRAINERS</span>
            <h3 id="trainers-title">Guidance from experienced minds.</h3>
            <p>
              Trainers guide interns during the programme and help them
              understand how concepts are used in practical work.
            </p>
          </div>

          <div className={styles.trainerList}>
            {trainers.map((trainer, index) => (
              <article className={styles.trainerCard} key={trainer.name}>
                <div
                  className={styles.trainerPhoto}
                  role="img"
                  aria-label={trainer.image ? trainer.imageAlt : undefined}
                  style={
                    trainer.image
                      ? { backgroundImage: `url("${trainer.image}")` }
                      : undefined
                  }
                >
                  {!trainer.image && (
                    <span className={styles.trainerPlaceholder} aria-hidden="true">
                      TRAINER PHOTO {String(index + 1).padStart(2, "0")}
                    </span>
                  )}
                </div>
                <div className={styles.trainerInfo}>
                  <h4>{trainer.name}</h4>
                  {trainer.detail && <p>{trainer.detail}</p>}
                </div>
                <span className={styles.trainerArrow} aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
