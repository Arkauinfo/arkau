import HomeHero from "../components/HomeHero";
import s from "../components/site.module.css";

export default function Home() {
  return (
    <main className={s.page}>
      <HomeHero />
    </main>
  );
}
