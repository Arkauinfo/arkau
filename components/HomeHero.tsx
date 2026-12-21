"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Signup from "./Signup";
import SiteHeader from "./SiteHeader";
import s from "./site.module.css";

type Cell = { x: number; y: number; o: boolean };
type R = { x: number; y: number; w: number; h: number };

// Deterministic 0..1 value per grid cell, so the pixels stay put between renders
const rnd = (i: number, j: number) => {
  let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

const TOP_COUNT = 8; // pixels drawn on top of the photos

// "Big pixels": 1x1 cells (24px) snapped to the background dot grid.
// Under the photos: densest near them, thinning out with distance. On top of the photos: TOP_COUNT, spread apart.
function build(hero: HTMLElement): Cell[] {
  const hr = hero.getBoundingClientRect();
  const rect = (sel: string): R | null => {
    const n = hero.querySelector<HTMLElement>(sel);
    if (!n) return null;
    const r = n.getBoundingClientRect();
    return { x: r.left - hr.left, y: r.top - hr.top, w: r.width, h: r.height };
  };
  const p1 = rect("[data-photo]"), p2 = rect("[data-photo2]");
  if (!p1 || !p1.w || !p1.h) return [];
  const avoid = Array.from(hero.querySelectorAll<HTMLElement>("[data-avoid]")).map((n) => {
    const r = n.getBoundingClientRect();
    return { l: r.left - hr.left - 12, t: r.top - hr.top - 12, r: r.right - hr.left + 12, b: r.bottom - hr.top + 12 };
  });
  avoid.push({ l: 0, t: 0, r: hr.width, b: 64 }); // header row
  const within = (q: R | null, x: number, y: number) => !!q && q.w > 0 && x >= q.x && x + 24 <= q.x + q.w && y >= q.y && y + 24 <= q.y + q.h;
  const cx = p1.x + p1.w / 2, cy = p1.y + p1.h / 2;
  const out: Cell[] = [];
  const top: { x: number; y: number; k: number }[] = [];
  for (let i = 0; 12 + 24 * i + 24 <= hr.width; i++) {
    for (let j = 0; 12 + 24 * j + 24 <= hr.height; j++) {
      const x = 12 + 24 * i, y = 12 + 24 * j;
      if (avoid.some((a) => x + 24 > a.l && x < a.r && y + 24 > a.t && y < a.b)) continue;
      const mx = x + 12, my = y + 12;
      const u = (mx - p1.x) / p1.w, v = (my - p1.y) / p1.h;
      const notch = (u > 0.7 && v < 0.08) || (u < 0.22 && v > 0.88);
      if ((within(p1, x, y) && !notch) || within(p2, x, y)) {
        top.push({ x, y, k: rnd(i + 977, j + 31) });
        continue;
      }
      const r = Math.hypot((mx - cx) / (p1.w / 2), (my - cy) / (p1.h / 2));
      if (rnd(i, j) < 0.17 * Math.exp(-((r / 1.35) ** 2))) out.push({ x, y, o: false });
    }
  }
  const picks: { x: number; y: number }[] = [];
  for (const c of top.sort((a, b) => a.k - b.k)) {
    if (picks.length >= TOP_COUNT) break;
    if (picks.every((q) => Math.hypot(q.x - c.x, q.y - c.y) >= 96)) picks.push(c);
  }
  picks.forEach((c) => out.push({ x: c.x, y: c.y, o: true }));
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
      if (calm) return;
      el.style.setProperty("--px", (x / r.width - 0.5) * -2.8 + "px");
      el.style.setProperty("--py", (y / r.height - 0.5) * -2.8 + "px");
      // glitch the pixels on top of the photos when the cursor passes near them
      el.querySelectorAll<HTMLElement>("[data-over]").forEach((n) => {
        const nx = Number(n.dataset.x) + 12, ny = Number(n.dataset.y) + 12;
        if (Math.hypot(x - nx, y - ny) < 80 && !n.classList.contains(s.glitch)) {
          n.classList.add(s.glitch);
          n.addEventListener("animationend", () => n.classList.remove(s.glitch), { once: true });
        }
      });
    };
    const update = () => setCells(build(el));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    document.fonts?.ready.then(update);
    el.addEventListener("pointermove", move);

    // pixels blink off one at a time, at random moments, for ~150-260ms (some double-blink)
    let timer = 0;
    const blink = (node: HTMLElement) => {
      node.style.opacity = "0";
      window.setTimeout(() => {
        node.style.opacity = "";
        if (Math.random() < 0.3) {
          window.setTimeout(() => {
            node.style.opacity = "0";
            window.setTimeout(() => { node.style.opacity = ""; }, 90);
          }, 90);
        }
      }, 150 + Math.random() * 110);
    };
    const tick = () => {
      const nodes = el.querySelectorAll<HTMLElement>("[data-px]");
      if (nodes.length) blink(nodes[Math.floor(Math.random() * nodes.length)]);
      timer = window.setTimeout(tick, 300 + Math.random() * 700);
    };
    if (!calm) timer = window.setTimeout(tick, 1500);

    return () => { ro.disconnect(); el.removeEventListener("pointermove", move); window.clearTimeout(timer); };
  }, []);

  const px = (c: Cell) => (
    <div key={`${c.o ? "o" : "u"}${c.x}-${c.y}`} className={s.pxl} style={{ left: c.x, top: c.y }}
      data-px="" data-over={c.o ? "" : undefined} data-x={c.x} data-y={c.y} />
  );

  return (
    <section ref={ref} className={s.hero}>
      <SiteHeader minimal />
      <div className={s.grid} />
      <div className={s.gridLive} />
      {cells.filter((c) => !c.o).map(px)}
      <div className={s.photo} data-photo>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/background-photo.jpg" alt="" />
      </div>
      <div className={s.photo2} data-photo2>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/background-photo.jpg" alt="" />
      </div>
      {cells.filter((c) => c.o).map(px)}
      <p className={`${s.micro} ${s.m2}`} data-avoid>Fig. 01: everyday goods, designed to last</p>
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
