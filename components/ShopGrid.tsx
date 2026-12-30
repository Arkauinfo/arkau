"use client";
import { useState } from "react";
import Link from "next/link";
import AddButton from "./AddButton";
import { tech } from "../lib/fonts";
import { CATEGORIES, products, type Category } from "../lib/products";
import s from "./site.module.css";

const label = { "sold-out": "Sold out", "coming-soon": "Coming soon", available: "" } as const;
const name = (c: Category | "all") => (c === "all" ? "All" : c[0].toUpperCase() + c.slice(1));

export default function ShopGrid() {
  const [cat, setCat] = useState<Category | "all">("all");
  const [cols, setCols] = useState<2 | 4>(4); // desktop columns
  const [mcols, setMcols] = useState<1 | 2>(2); // mobile columns
  const [open, setOpen] = useState(false);
  const list = products.filter((p) => cat === "all" || p.category === cat);
  const all = ["all", ...CATEGORIES] as const;

  return (
    <>
      <div className={s.bar}>
        <div className={s.filters} role="group" aria-label="Filter by category">
          {all.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={cat === c ? s.on : ""}>{name(c)}</button>
          ))}
        </div>
        <div className={s.filters} role="group" aria-label="Grid size">
          {([4, 2] as const).map((n) => (
            <button key={n} onClick={() => setCols(n)} aria-pressed={cols === n} className={cols === n ? s.on : ""}>{n} across</button>
          ))}
        </div>
      </div>

      <div className={`${s.cards} ${tech.variable} ${cols === 4 ? s.four : ""} ${mcols === 2 ? s.double : ""}`} style={{ ["--cols" as string]: cols, ["--mcols" as string]: mcols }}>
        {list.map((p, i) => (
          <div key={p.slug} className={`${s.card} ${cols === 4 && i === 0 && cat === "all" ? s.feature : ""}`}>
            <Link href={`/shop/${p.slug}`} className={s.plink}>
              <div className={s.ph} style={{ background: p.tint }}>
                {p.images[0] && /* eslint-disable-next-line @next/next/no-img-element */ <img src={p.images[0]} alt={p.name} />}
                {p.status !== "available" && <span className={s.tag}>{label[p.status]}</span>}
              </div>
            </Link>
            <div className={s.cfoot}>
              <Link href={`/shop/${p.slug}`} className={s.ctext}>
                <p className={s.cmicro}>{p.micro ?? p.category}</p>
                <p className={s.cname}>{p.name}</p>
              </Link>
              <div className={s.cright}>
                <Link href={`/shop/${p.slug}`} className={s.cprice}>{p.price ?? "$$"}</Link>
                <AddButton product={p} compact />
              </div>
            </div>
          </div>
        ))}
      </div>

      {open && <div className={s.scrim} onClick={() => setOpen(false)} />}
      <div className={`${s.fbox} ${open ? s.open : ""}`}>
        <button className={s.fbtn} onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? "Close" : cat === "all" ? "Filter" : `Filter: ${cat}`}
        </button>
        <div className={s.fopts} role="group" aria-label="Filter and layout" inert={!open}>
          <p className={s.fhead}>Category</p>
          {all.map((c) => (
            <button key={c} className={cat === c ? s.on : ""} onClick={() => { setCat(c); setOpen(false); }}>{name(c)}</button>
          ))}
          <p className={s.fhead}>Layout</p>
          <button className={mcols === 2 ? s.on : ""} onClick={() => { setMcols(2); setOpen(false); }}>Double wide</button>
          <button className={mcols === 1 ? s.on : ""} onClick={() => { setMcols(1); setOpen(false); }}>Single wide</button>
        </div>
      </div>
    </>
  );
}
