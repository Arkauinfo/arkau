import SiteHeader from "../../components/SiteHeader";
import Footer from "../../components/Footer";
import ContactMail from "../../components/ContactMail";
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
        <ContactMail />
      </section>
      <Footer />
    </main>
  );
}
