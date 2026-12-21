import Link from "next/link";
import { products } from "../lib/products";
import s from "./site.module.css";

export default function Recommended({ current }: { current: string }) {
  const me = products.find((p) => p.slug === current);
  const list = products
    .filter((p) => p.slug !== current)
    .sort((a, b) => Number(b.category === me?.category) - Number(a.category === me?.category))
    .slice(0, 4);
  return (
    <section className={s.recs}>
      <h2>Other pieces</h2>
      <div className={s.recgrid}>
        {list.map((p) => (
          <Link key={p.slug} href={`/shop/${p.slug}`} className={s.plink}>
            <div className={s.ph} style={{ background: p.tint }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {p.images[0] && <img src={p.images[0]} alt={p.name} />}
            </div>
            <p className={s.cname}>{p.name}</p>
            <p className={s.cprice}>{p.price ?? "$$"}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
