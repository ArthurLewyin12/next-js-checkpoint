import Navbar from "./Navbar";
import styles from "./Layout.module.css";
import { profile } from "@/data/profile";

// Used in _app.js, so every page has the same layout: the content, a footer and the navbar
export default function Layout({ children }) {
  return (
    <>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <p>{profile.name}, 2026. Made with Next.js.</p>
      </footer>
      <Navbar />
    </>
  );
}
