import Head from "next/head";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import styles from "@/styles/Home.module.css";
import { profile, projects } from "@/data/profile";

// Home page -> "/" (because the file is pages/index.js)
export default function Home() {
  // on the home page we only show the projects marked as featured
  const featured = projects.filter((project) => project.featured);

  return (
    <>
      <Head>
        <title>{`${profile.name} | Portfolio`}</title>
        <meta name="description" content={profile.description} />
      </Head>

      <section className={styles.hero}>
        <div>
          <p className={styles.hello}>Hi, I&apos;m</p>
          <h1 className="page-title">{profile.name}</h1>
          <p className="lead">{profile.headline}.</p>
          <p className={styles.text}>{profile.description}</p>
          <div className={styles.buttons}>
            <Link href="/projects" className={styles.primary}>
              See my projects
            </Link>
            <Link href="/contact" className={styles.secondary}>
              Contact me
            </Link>
          </div>
        </div>
        <div className={styles.avatar} aria-hidden="true">
          {profile.initials}
        </div>
      </section>

      <section className="section">
        <div className={styles.sectionHead}>
          <h2 className="section-title">Some projects</h2>
          <Link href="/projects" className={styles.more}>
            All projects →
          </Link>
        </div>
        <div className={styles.grid}>
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </>
  );
}
