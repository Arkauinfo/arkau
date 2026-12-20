import Link from "next/link";
import s from "./site.module.css";

export default function SiteHeader() {
  return (
    <header className={s.header}>
      <Link href="/" className={s.mark}>Arkau</Link>
      <nav className={s.nav}>
        <Link href="/ethos">Ethos</Link>
        <Link href="/shop">Shop</Link>
      </nav>
    </header>
  );
}
