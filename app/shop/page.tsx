import SiteHeader from "../../components/SiteHeader";
import ShopGrid from "../../components/ShopGrid";
import s from "../../components/site.module.css";

export const metadata = { title: "Shop — Arkau" };

export default function Shop() {
  return (
    <main className={s.page}>
      <SiteHeader />
      <div className={s.wrap}>
        <h1 className={s.title}>Shop</h1>
        <ShopGrid />
      </div>
    </main>
  );
}
