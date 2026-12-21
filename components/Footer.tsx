import Link from "next/link";
import s from "./site.module.css";

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.flinks}>
        <a href="https://www.instagram.com/arkau.studios/" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href="https://www.youtube.com/@arkau.studio" target="_blank" rel="noopener noreferrer">YouTube</a>
        <Link href="/contact">Contact</Link>
      </div>
      <span className={s.fsmall}>© 2026 Arkau</span>
    </footer>
  );
}
