"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Signup from "./Signup";
import SiteHeader from "./SiteHeader";
import s from "./site.module.css";

// "Big pixels": l = left (% of width), t = top (vh), w/h in 24px grid cells, o = 1 draws over the photos (multiply).
// Positions snap to the background dot grid.
const PX = [
  { l: 55, t: 72, w: 3, h: 2, c: "#6E8F3B", o: 0 },
  { l: 86, t: 14, w: 3, h: 2, c: "#14803A", o: 0 },
  { l: 90, t: 81, w: 2, h: 2, c: "#12301F", o: 0 },
  { l: 56, t: 38, w: 2, h: 2, c: "#14803A", o: 1 },
  { l: 80, t: 66, w: 3, h: 1, c: "#B9C79A", o: 1 },
  { l: 93, t: 30, w: 2, h: 2, c: "#6E8F3B", o: 1 },
  { l: 68, t: 50, w: 1, h: 1, c: "#12301F", o: 1 },
];
const pxStyle = (p: (typeof PX)[number]) => ({
  left: `calc(round(down, ${p.l}%, 24px) + 12px)`,
  top: `calc(round(down, ${p.t}vh, 24px) + 12px)`,
  width: p.w * 24,
  height: p.h * 24,
  background: p.c,
});
const Arrow = () => (
  <svg className={s.arr} viewBox="0 0 10 10" aria-hidden="true"><path d="M1 9L9 1M3 1h6v6" /></svg>
);

export default function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      el.style.setProperty("--mx", x + "px");
      el.style.setProperty("--my", y + "px");
      if (!calm) {
        el.style.setProperty("--px", (x / r.width - 0.5) * -28 + "px");
        el.style.setProperty("--py", (y / r.height - 0.5) * -28 + "px");
      }
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, []);

  return (
    <section ref={ref} className={s.hero}>
      <SiteHeader minimal />
      <div className={s.grid} />
      <div className={s.gridLive} />
      {PX.filter((p) => !p.o).map((p, i) => <div key={"u" + i} className={s.pxl} style={pxStyle(p)} />)}
      <div className={s.photo}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/background-photo.jpg" alt="" />
      </div>
      <div className={s.photo2}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/background-photo.jpg" alt="" />
      </div>
      {PX.filter((p) => p.o).map((p, i) => <div key={"o" + i} className={`${s.pxl} ${s.pxo}`} style={pxStyle(p)} />)}
      <p className={`${s.micro} ${s.m2}`}>Fig. 01: everyday goods, designed to last</p>
      <p className={`${s.micro} ${s.m3}`}>© 2026 Arkau</p>
      <Link href="/shop" className={`${s.word} ${s.wordShop}`}>SHOP<Arrow /></Link>
      <div className={s.heroText}>
        <h1 className={s.big}>Join the<br />drop list</h1>
        <Signup source="homepage" large />
        <p className={`${s.micro} ${s.microBelow}`}>Drop list: first access to new releases</p>
      </div>
      <Link href="/ethos" className={`${s.word} ${s.wordEthos}`}>ETHOS<Arrow /></Link>
    </section>
  );
}
