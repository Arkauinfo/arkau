"use client";
import { useEffect, useRef } from "react";
import s from "./site.module.css";

// Very coarse continent outlines (lon, lat pairs). Rendered as a low-res halftone, so rough is fine.
const LAND: number[][] = [
  [-168,66,-157,71,-141,70,-128,70,-115,68,-96,70,-85,69,-82,63,-93,58,-90,52,-80,51,-78,58,-70,61,-62,58,-56,52,-66,45,-70,43,-76,38,-76,34,-81,31,-80,26,-83,29,-90,30,-97,27,-97,22,-90,21,-87,21,-88,16,-83,15,-83,10,-79,9,-86,12,-92,15,-105,20,-109,26,-114,31,-117,33,-121,35,-124,40,-124,48,-130,55,-140,60,-150,61,-158,57,-165,55,-160,59,-165,62],
  [-80,9,-77,8,-72,12,-62,10,-52,5,-50,0,-45,-2,-35,-5,-39,-14,-41,-22,-48,-26,-53,-34,-58,-38,-65,-41,-66,-47,-69,-52,-72,-54,-75,-50,-73,-40,-71,-30,-70,-18,-76,-14,-81,-5,-80,0,-77,4],
  [-73,78,-60,82,-30,83,-20,78,-20,70,-40,64,-48,61,-55,68,-66,76],
  [-9,43,-9,37,-5,36,0,38,3,43,9,44,13,42,16,38,19,40,14,45,19,42,23,37,26,40,30,41,36,36,35,32,35,28,43,13,50,15,58,20,57,24,61,25,67,24,73,20,77,8,80,13,80,16,87,21,92,22,94,17,98,16,100,13,101,3,104,1,103,6,105,9,109,12,108,17,106,20,108,22,114,22,120,26,122,31,122,37,119,39,121,41,126,38,129,35,130,42,135,43,141,52,140,58,155,59,160,62,163,60,165,62,180,66,180,69,170,70,150,71,130,72,113,74,100,78,88,75,80,73,68,69,60,69,45,68,40,66,32,70,28,71,20,70,14,67,5,62,5,59,10,59,9,57,8,54,5,53,2,51,-4,48,-2,47],
  [-17,21,-13,28,-6,36,10,37,11,33,20,31,32,31,34,28,43,12,51,12,48,5,40,-3,40,-15,35,-24,32,-29,27,-34,20,-35,17,-30,12,-17,13,-6,9,-1,9,4,5,6,-4,5,-8,4,-13,8,-17,14],
  [114,-22,122,-18,130,-12,137,-12,142,-11,146,-19,153,-26,150,-37,140,-38,135,-35,130,-32,115,-34],
  [44,-25,50,-15,48,-13,44,-17],
  [-5,50,1,51,2,53,-2,57,-5,58,-6,55,-3,53],
  [130,31,135,34,140,36,142,40,141,45,138,38,133,35],
  [95,5,98,4,106,-3,105,-6,100,-2],
  [109,2,115,5,119,1,117,-3,111,-3],
  [131,-1,141,-3,150,-10,142,-9,138,-8],
  [172,-35,178,-38,174,-41,172,-40],
  [-24,65,-14,66,-14,64,-22,63],
];

const W = 180, H = 90; // land mask, 2 degrees per cell
let mask: Uint8Array | null = null;

function inside(p: number[], lon: number, lat: number) {
  let c = false;
  for (let i = 0, j = p.length - 2; i < p.length; i += 2) {
    const xi = p[i], yi = p[i + 1], xj = p[j], yj = p[j + 1];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) c = !c;
    j = i;
  }
  return c;
}

function getMask() {
  if (mask) return mask;
  const m = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const lon = -180 + (x + 0.5) * 2, lat = 90 - (y + 0.5) * 2;
      m[y * W + x] = LAND.some((p) => inside(p, lon, lat)) ? 1 : 0;
    }
  }
  mask = m;
  return m;
}

// A low-frame-rate (about 7 fps) spinning halftone Earth.
export default function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const m = getMask();
    let angle = 0, size = 0;
    const land = (lon: number, lat: number) =>
      lat < -72 || m[Math.min(H - 1, Math.floor((90 - lat) / 2)) * W + Math.min(W - 1, Math.floor((lon + 180) / 2))] === 1;

    const draw = () => {
      ctx.clearRect(0, 0, size, size);
      const R = size * 0.46, c = size / 2, d = Math.max(7, size / 46);
      ctx.fillStyle = "#14803A";
      let row = 0;
      for (let y = c - R; y <= c + R; y += d, row++) {
        for (let x = c - R + ((row % 2) * d) / 2; x <= c + R; x += d) {
          const nx = (x - c) / R, ny = (c - y) / R, r2 = nx * nx + ny * ny;
          if (r2 > 1) continue;
          const nz = Math.sqrt(1 - r2);
          const lat = (Math.asin(ny) * 180) / Math.PI;
          const lon = ((((Math.atan2(nx, nz) * 180) / Math.PI - angle + 540) % 360) - 180);
          const rad = (d / 2) * (land(lon, lat) ? 0.92 : 0.2) * (0.3 + 0.7 * nz);
          if (rad < 0.4) continue;
          ctx.beginPath();
          ctx.arc(x, y, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };
    const fit = () => {
      const dpr = window.devicePixelRatio || 1;
      size = cv.clientWidth;
      cv.width = size * dpr;
      cv.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(cv);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = calm ? 0 : window.setInterval(() => { angle = (angle + 6) % 360; draw(); }, 130);
    return () => { ro.disconnect(); window.clearInterval(id); };
  }, []);

  return <canvas ref={ref} className={s.globe} role="img" aria-label="Earth, in green halftone" />;
}
