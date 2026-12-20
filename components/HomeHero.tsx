"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Signup from "./Signup";
import SiteHeader from "./SiteHeader";
import s from "./site.module.css";

type Cell = { x: number; y: number; o: boolean };

// Deterministic 0..1 value per grid cell, so the pixels stay put between renders
const rnd = (i: number, j: number) => {
  let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

// "Big pixels": 1x1 cells (24px) snapped to the background dot grid.
// Under the photo: densest near it, thinning out with distance. On top of the photo: only a few.
function build(hero: HTMLElement): Cell[] {
  const hr = hero.getBoundingClientRect();
  const photo = hero.querySelector<HTMLElement>("[data-photo]");
  if (!photo) return [];
  const pr = photo.getBoundingClientRect();
  const px = pr.left - hr.left, py = pr.top - hr.top, pw = pr.width, ph = pr.height;
  if (!pw || !ph) return [];
  const avoid = Array.from(hero.querySelectorAll<HTMLElement>("[data-avoid]")).map((n) => {
    const r = n.getBoundingClientRect();
    return { l: r.left - hr.left - 12, t: r.top - hr.top - 12, r: r.right - hr.left + 12, b: r.bottom - hr.top + 12 };
  });
  avoid.push({ l: 0, t: 0, r: hr.width, b: 64 }); // header row
  const cx = px + pw / 2, cy = py + ph / 2;
  const out: Cell[] = [];
  for (let i = 0; 12 + 24 * i + 24 <= hr.width; i++) {
    for (let j = 0; 12 + 24 * j + 24 <= hr.height; j++) {
      const x = 12 + 24 * i, y = 12 + 24 * j;
      if (avoid.some((a) => x + 24 > a.l && x < a.r && y + 24 > a.t && y < a.b)) continue;
      const mx = x + 12, my = y + 12;
      const inRect = x >= px && x + 24 <= px + pw && y >= py && y + 24 <= py + ph;
      const u = (mx - px) / pw, v = (my - py) / ph;
      const notch = (u > 0.7 && v < 0.08) || (u < 0.22 && v > 0.88);
      if (inRect && !notch) {
        if (rnd(i + 977, j + 31) < 0.007) out.push({ x, y, o: true });
        continue;
      }
      const r = Math.hypot((mx - cx) / (pw / 2), (my - cy) / (ph / 2));
      if (rnd(i, j) < 0.17 * Math.exp(-((r / 1.35) ** 2))) out.push({ x, y, o: false });
    }
  }
  return out;
}

const Arrow = () => (
  <svg className={s.arr} viewBox="0 0 10 10" aria-hidden="true"><path d="M1 9L9 1M3 1h6v6" /></svg>
);

export default function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const [cells, setCells] = useState<Cell[]>([]);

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
        el.style.setProperty("--px", (x / r.width - 0.5) * -2.8 + "px");
        el.style.setProperty("--py", (y / r.height - 0.5) * -2.8 + "px");
      }
    };
    const update = () => setCells(build(el));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    document.fonts?.ready.then(update);
    el.addEventListener("pointermove", move);
    return () => { ro.disconnect(); el.removeEventListener("pointermove", move); };
  }, []);

  return (
    <section ref={ref} className={s.hero}>
      <SiteHeader minimal />
      <div className={s.grid} />
      <div className={s.gridLive} />
      {cells.filter((c) => !c.o).map((c) => <div key={`u${c.x}-${c.y}`} className={s.pxl} style={{ left: c.x, top: c.y }} />)}
      <div className={s.photo} data-photo>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/background-photo.jpg" alt="" />
      </div>
      <div className={s.photo2}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/background-photo.jpg" alt="" />
      </div>
      {cells.filter((c) => c.o).map((c) => <div key={`o${c.x}-${c.y}`} className={s.pxl} style={{ left: c.x, top: c.y }} />)}
      <p className={`${s.micro} ${s.m2}`} data-avoid>Fig. 01: everyday goods, designed to last</p>
      <p className={`${s.micro} ${s.m3}`} data-avoid>© 2026 Arkau</p>
      <Link href="/shop" className={`${s.word} ${s.wordShop}`} data-avoid>SHOP<Arrow /></Link>
      <div className={s.heroText} data-avoid>
        <h1 className={s.big}>Join the<br />drop list</h1>
        <Signup source="homepage" large />
        <p className={`${s.micro} ${s.microBelow}`}>Drop list: first access to new releases</p>
      </div>
      <Link href="/ethos" className={`${s.word} ${s.wordEthos}`} data-avoid>ETHOS<Arrow /></Link>
    </section>
  );
}
