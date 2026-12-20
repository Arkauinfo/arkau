"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Signup from "./Signup";
import SiteHeader from "./SiteHeader";
import s from "./site.module.css";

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
      <div className={s.photo}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/background-photo.jpg" alt="" />
      </div>
      <p className={`${s.micro} ${s.m1}`}>Drop list: first access to new releases</p>
      <p className={`${s.micro} ${s.m2}`}>Fig. 01: everyday goods, designed to last</p>
      <p className={`${s.micro} ${s.m3}`}>© 2026 Arkau</p>
      <Link href="/shop" className={`${s.word} ${s.wordShop}`}>SHOP</Link>
      <div className={s.heroText}>
        <h1 className={s.big}>Join the<br />drop list</h1>
        <Signup source="homepage" large />
      </div>
      <Link href="/ethos" className={`${s.word} ${s.wordEthos}`}>ETHOS</Link>
    </section>
  );
}
