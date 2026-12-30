import HomeHero from "../components/HomeHero";
import Footer from "../components/Footer";
import s from "../components/site.module.css";

export default function Home() {
  return (
    <main className={s.page}>
      <HomeHero />
      <Footer />
    </main>
  );
}
