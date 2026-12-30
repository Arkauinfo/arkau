import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import Footer from "../../components/Footer";
import Globe from "../../components/Globe";
import s from "../../components/site.module.css";

export const metadata = { title: "Ethos — Arkau" };

// DRAFT COPY: adapted from the purpose/mission/values doc. Edit freely.
export default function Ethos() {
  return (
    <main className={s.page}>
      <div className={s.grid} />
      <SiteHeader />
      <section className={s.ethos}>
        <div className={s.ethosText}>
          <h1 className={s.ethosTitle}>Ethos</h1>
          <p className={s.lead}>Healthy living should be the easy choice.</p>
          <p>We make everyday things with one aim: to help personal, communal, and ecological health feel like the simple, default way to live.</p>
          <p>That means fewer, better objects, made to last, and being honest about what they are made of, how they are made, and where they fall short. We are early, and we would rather do this carefully than loudly.</p>
          <p className={s.values}>Responsibility · Honesty · Accessibility · Optimism · Intentionality</p>
          <Link href="/shop" className={s.seelink}>SEE WHAT WE'VE MADE</Link>
        </div>
        <div className={s.globeWrap}>
          <Globe />
          <p className={s.globeCap}>Sustainable products, designed to last</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
