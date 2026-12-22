// PLACEHOLDER DATA. Statuses, categories and descriptions are guesses: edit them freely.
// When Shopify is connected, swap this file for a Storefront API fetch that returns the same shape.
export type Category = "scent" | "cloth" | "light" | "furniture" | "home";
export type Status = "available" | "sold-out" | "coming-soon";
export type Product = {
  slug: string; name: string; category: Category; status: Status;
  price?: string; tint: string; images: string[]; blurb: string;
  specs?: Partial<Record<"Materials" | "Dimensions" | "Care" | "Shipping", string>>;
  micro?: string; // small line above the name on shop cards (defaults to the category)
  variantId?: string; // Shopify variant id (gid://shopify/ProductVariant/...) once connected
  macro?: string; // macro/material photo path
};

export const CATEGORIES: Category[] = ["scent", "cloth", "light", "furniture", "home"];

// Photos live at public/images/products/2026/<slug>/<slug>-1.jpg, <slug>-2.jpg, ... (1 = main shot, then page order).
// Set the number in photos("slug", N) to how many photos a product has. 0 shows a colored placeholder.
const EXT = "JPG"; // must match your files exactly (case-sensitive on the live site)
const photos = (slug: string, n: number) =>
  Array.from({ length: n }, (_, i) => `/images/products/2026/${slug}/${slug}-${i + 1}.${EXT}`);

const base = { status: "sold-out" as Status, blurb: "Add a short description." };

export const products: Product[] = [
  { ...base, slug: "espresso-cup", name: "Espresso Cup", micro: "ceramic", category: "home", tint: "#C9C3A8", images: photos("espresso-cup", 1) },
  { ...base, slug: "brutalist-concrete-incense-holder", name: "Incense Holder", micro: "concrete · brutalist", category: "home", tint: "#8A7B5E", images: photos("brutalist-concrete-incense-holder", 2) },
  { ...base, slug: "brutalist-concrete-catch-all", name: "Catch-All", micro: "concrete · brutalist", category: "home", tint: "#55684A", images: photos("brutalist-concrete-catch-all", 1) },
  { ...base, slug: "shark-ring", name: "Shark Ring", category: "cloth", tint: "#9DB07A", images: photos("shark-ring", 5) },
  { ...base, slug: "tilde-tanktop-ribbed", name: "Tilde Tanktop, Ribbed", category: "cloth", tint: "#6E8F3B", images: photos("tilde-tanktop-ribbed", 0) },
  { ...base, slug: "tilde-tanktop-mesh", name: "Tilde Tanktop, Mesh", category: "cloth", tint: "#2F4A36", images: photos("tilde-tanktop-mesh", 0) },
  { ...base, slug: "shorts", name: "Shorts", category: "cloth", tint: "#C9C3A8", images: photos("shorts", 0) },
  { ...base, slug: "walnut-spatula", name: "Walnut Spatula", category: "home", tint: "#8A7B5E", images: photos("walnut-spatula", 0) },
  { ...base, slug: "fidlock-belt", name: "Fidlock Belt", category: "cloth", tint: "#55684A", images: photos("fidlock-belt", 0) },
  { ...base, slug: "pocket-crossbody-bag", name: "Pocket Crossbody Bag", category: "cloth", tint: "#6E8F3B", images: photos("pocket-crossbody-bag", 0) },
  { ...base, slug: "k-crossbody-bag", name: "K Crossbody Bag", category: "cloth", tint: "#9DB07A", images: photos("k-crossbody-bag", 0) },
];

export const bySlug = (slug: string) => products.find((p) => p.slug === slug);
