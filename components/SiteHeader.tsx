import Link from "next/link";
import s from "./site.module.css";

export default function SiteHeader({ minimal = false }: { minimal?: boolean }) {
  return (
    <header className={s.header}>
      <Link href="/" className={s.mark}>Arkau</Link>
      {!minimal && (
        <nav className={s.nav}>
          <Link href="/ethos">Ethos</Link>
          <Link href="/shop">Shop</Link>
        </nav>
      )}
    </header>
  );
}
