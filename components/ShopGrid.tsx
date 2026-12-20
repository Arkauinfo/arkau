"use client";
import { useState } from "react";
import Link from "next/link";
import { CATEGORIES, products, type Category } from "../lib/products";
import s from "./site.module.css";

const label = { "sold-out": "Sold out", "coming-soon": "Coming soon", available: "" } as const;

export default function ShopGrid() {
  const [cat, setCat] = useState<Category | "all">("all");
  const [cols, setCols] = useState<2 | 4>(4);
  const list = products.filter((p) => cat === "all" || p.category === cat);

  return (
    <>
      <div className={s.bar}>
        <div className={s.filters} role="group" aria-label="Filter by category">
          {(["all", ...CATEGORIES] as const).map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={cat === c ? s.on : ""}>{c === "all" ? "All" : c[0].toUpperCase() + c.slice(1)}</button>
          ))}
        </div>
        <div className={s.filters} role="group" aria-label="Grid size">
          {([4, 2] as const).map((n) => (
            <button key={n} onClick={() => setCols(n)} aria-pressed={cols === n} className={cols === n ? s.on : ""}>{n} across</button>
          ))}
        </div>
      </div>
      <div className={s.cards} style={{ ["--cols" as string]: cols }}>
        {list.map((p, i) => (
          <Link key={p.slug} href={`/shop/${p.slug}`} className={`${s.card} ${cols === 4 && i === 0 && cat === "all" ? s.feature : ""}`}>
            <div className={s.ph} style={{ background: p.tint }}>
              {p.images[0] && /* eslint-disable-next-line @next/next/no-img-element */ <img src={p.images[0]} alt={p.name} />}
              {p.status !== "available" && <span className={s.tag}>{label[p.status]}</span>}
            </div>
            <p className={s.cname}>{p.name}{p.price && <span> {p.price}</span>}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
