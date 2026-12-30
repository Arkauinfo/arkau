"use client";
import { useState } from "react";
import { addToCart } from "../lib/cart";
import type { Product } from "../lib/products";
import s from "./site.module.css";

export default function AddButton({ product, compact = false }: { product: Product; compact?: boolean }) {
  const [busy, setBusy] = useState(false);
  const unavailable = product.status !== "available";

  async function add() {
    if (unavailable || busy) return;
    setBusy(true);
    try { await addToCart(product.variantId ?? product.slug, 1); } finally { setBusy(false); }
  }

  return (
    <button type="button" className={`${s.add} ${compact ? s.addSm : ""}`} disabled={unavailable || busy} onClick={add}
      aria-label={unavailable ? `${product.name}: not available` : `Add ${product.name}`}>
      {busy ? "Adding" : "Add"}
    </button>
  );
}
