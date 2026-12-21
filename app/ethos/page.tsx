import Link from "next/link";
import Footer from "../../components/Footer";
import SiteHeader from "../../components/SiteHeader";
import s from "../../components/site.module.css";

export const metadata = { title: "Ethos — Arkau" };

// DRAFT COPY: rewrite in your own voice.
export default function Ethos() {
  return (
    <main className={s.page}>
      <div className={s.grid} />
      <SiteHeader />
      <article className={s.prose}>
        <h1 className={s.big}>Ethos</h1>
        <p className={s.lead}>Everyday goods, designed to last.</p>
        <p>Arkau brings objects from an ecological, ecosocialist future into the present: made with natural materials, made to be kept, made to feel human.</p>
        <p>Nature and technology work together here. Nothing is disposable, and nothing is louder than it needs to be.</p>
        <Link href="/shop" className={`${s.word} ${s.inline}`}>SEE WHAT WE'VE MADE</Link>
      </article>
      <Footer />
    </main>
  );
}
