import Link from "next/link";
import { useRouter } from "next/router";
import { Home2, User, Briefcase, Sms } from "iconsax-reactjs";
import styles from "./Navbar.module.css";

// The pages of the site. Each href matches a file of the pages folder (file-based routing):
// "/" -> pages/index.js, "/about" -> pages/about.js, "/projects" -> pages/projects.js...
const links = [
  { href: "/", label: "Home", Icon: Home2 },
  { href: "/about", label: "About", Icon: User },
  { href: "/projects", label: "Projects", Icon: Briefcase },
  { href: "/contact", label: "Contact", Icon: Sms },
];

// A small bar fixed at the bottom of the screen, like a dock
export default function Navbar() {
  // useRouter gives the current path, to highlight the page we are on
  const { pathname } = useRouter();

  return (
    <nav className={styles.nav} aria-label="Main">
      <ul className={styles.list}>
        {links.map(({ href, label, Icon }) => {
          const active = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                className={active ? `${styles.link} ${styles.active}` : styles.link}
                aria-current={active ? "page" : undefined}
              >
                <Icon size={20} color="currentColor" variant={active ? "Bold" : "Linear"} />
                <span className={styles.label}>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
