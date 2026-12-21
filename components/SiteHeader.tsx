import Link from "next/link";
import s from "./site.module.css";

export default function SiteHeader({ minimal = false }: { minimal?: boolean }) {
  return (
    <header className={s.header}>
      <Link href="/" className={s.mark} aria-label="Arkau home">
        {"Arkau".split("").map((ch, i) => (
          <span key={i} aria-hidden="true" style={{ ["--i" as string]: i }}>{ch}</span>
        ))}
      </Link>
      {!minimal && (
        <nav className={s.nav}>
          <Link href="/ethos">Ethos</Link>
          <Link href="/shop">Shop</Link>
        </nav>
      )}
    </header>
  );
}
