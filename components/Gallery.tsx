"use client";
import { useRef, useState } from "react";
import s from "./site.module.css";

// Desktop: photos stack down the page. Mobile: swipeable carousel with thumbnails underneath.
export default function Gallery({ images, tint, name }: { images: string[]; tint: string; name: string }) {
  const shots: (string | null)[] = images.length ? images : [null, null, null];
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const go = (n: number) => {
    const el = ref.current;
    if (el) el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };
  const onScroll = () => {
    const el = ref.current;
    if (el && el.clientWidth) setActive(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div className={s.gallery}>
      <div ref={ref} className={s.stack} onScroll={onScroll}>
        {shots.map((src, i) => (
          <div key={i} className={s.shot} style={{ background: tint }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {src && <img src={src} alt={`${name}, view ${i + 1}`} />}
          </div>
        ))}
      </div>
      {shots.length > 1 && (
        <div className={s.thumbs} role="group" aria-label="Photos">
          {shots.map((src, i) => (
            <button key={i} type="button" className={`${s.thumb} ${i === active ? s.thumbOn : ""}`} style={{ background: tint }}
              onClick={() => go(i)} aria-label={`Show photo ${i + 1}`} aria-current={i === active}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {src && <img src={src} alt="" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
