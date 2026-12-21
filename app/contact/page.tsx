import SiteHeader from "../../components/SiteHeader";
import Footer from "../../components/Footer";
import s from "../../components/site.module.css";

export const metadata = { title: "Contact — Arkau" };

const PIXELS = [[78, 56], [82, 56], [82, 64], [10, 72]];

export default function Contact() {
  return (
    <main className={s.page}>
      <div className={s.grid} />
      {PIXELS.map(([l, t], i) => (
        <div key={i} className={s.pxl} style={{ left: `calc(round(down, ${l}%, 24px) + 12px)`, top: `calc(round(down, ${t}vh, 24px) + 12px)` }} />
      ))}
      <SiteHeader />
      <section className={s.contact}>
        <p className={s.kicker}>Contact</p>
        <a className={s.mail} href="mailto:arkau.studio@gmail.com">
          arkau.studio@gmail.com
          <svg className={s.arr} viewBox="0 0 10 10" aria-hidden="true"><path d="M1 9L9 1M3 1h6v6" /></svg>
        </a>
      </section>
      <Footer />
    </main>
  );
}
