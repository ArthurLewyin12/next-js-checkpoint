import Head from "next/head";
import styles from "@/styles/About.module.css";
import { profile, about, education, skills } from "@/data/profile";

// About page -> "/about"
export default function About() {
  return (
    <>
      <Head>
        <title>{`About | ${profile.name}`}</title>
      </Head>

      <h1 className="page-title">About me</h1>
      <p className="lead">Who I am and what I&apos;m learning.</p>

      <section className="section">
        {about.map((paragraph) => (
          <p key={paragraph} className={styles.paragraph}>
            {paragraph}
          </p>
        ))}
      </section>

      <section className="section">
        <h2 className="section-title">Education</h2>
        {education.map((item) => (
          <div key={item.school} className={styles.school}>
            <div>
              <h3 className={styles.schoolName}>{item.school}</h3>
              <p className={styles.degree}>{item.degree}</p>
            </div>
            <span className={styles.period}>{item.period}</span>
          </div>
        ))}
      </section>

      <section className="section">
        <h2 className="section-title">Skills</h2>
        <ul className={styles.skills}>
          {skills.map((skill) => (
            <li key={skill} className={styles.skill}>
              {skill}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
