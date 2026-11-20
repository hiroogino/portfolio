import Link from "next/link";
import styles from "./Header.module.css";

const navItems = [
  { href: "/works", label: "実績一覧" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "お問い合わせ" },
];

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.siteName}>
          Hiroyuki Ogino
        </Link>
        <ul className={styles.nav}>
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={styles.navLink}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
