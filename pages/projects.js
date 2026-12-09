import Head from "next/head";
import ProjectCard from "@/components/ProjectCard";
import styles from "@/styles/Projects.module.css";
import { profile, projects } from "@/data/profile";

// Projects page -> "/projects"
// This page uses server-side rendering: getServerSideProps runs on the server
// for every request, and what it returns is given to the page as props.
// The HTML arrives in the browser already filled with the projects.
export async function getServerSideProps() {
  return {
    props: {
      projects,
      // the date of the request, to see that the page is really made on the server each time
      renderedAt: new Date().toLocaleString("en-GB", { timeZone: "UTC" }),
    },
  };
}

export default function Projects({ projects, renderedAt }) {
  return (
    <>
      <Head>
        <title>{`Projects | ${profile.name}`}</title>
      </Head>

      <h1 className="page-title">Projects</h1>
      <p className="lead">The projects I built during my training, from algorithms to React apps.</p>

      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <p className={styles.note}>Page rendered on the server on {renderedAt} (UTC).</p>
    </>
  );
}
