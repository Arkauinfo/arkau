// PLACEHOLDER DATA. Statuses, categories and descriptions are guesses: edit freely.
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

// Photos live at public/images/products/2026/<slug>/1.JPG, 2.JPG, 3.JPG (1 = main shot, then page order).
// The folder name must match the slug exactly (lowercase, hyphens, no spaces).
const EXT = "JPG";
const photos = (slug: string, n: number) =>
  Array.from({ length: n }, (_, i) => `/images/products/2026/${slug}/${i + 1}.${EXT}`);

const make = (slug: string, name: string, category: Category, tint: string, micro?: string): Product => ({
  slug, name, category, tint, micro,
  status: "sold-out",
  blurb: "Add a short description.",
  images: photos(slug, 3),
});

// The first product gets the large feature card on the shop page.
export const products: Product[] = [
  make("incense-holder", "Incense Holder", "home", "#8A7B5E", "concrete · brutalist"),
  make("catch-all", "Catch-All", "home", "#55684A", "concrete · brutalist"),
  make("pocket-bag", "Pocket Crossbody Bag", "cloth", "#6E8F3B"),
  make("k-bag", "K Crossbody Bag", "cloth", "#9DB07A"),
  make("espresso", "Espresso Cup", "home", "#C9C3A8", "ceramic"),
  make("bowl", "Bowl", "home", "#8A7B5E"),
  make("juice-cup", "Juice Cup", "home", "#9DB07A"),
  make("espresso-cup-2", "Espresso Cup 2", "home", "#C9C3A8", "ceramic"),
  make("fidlock-belt", "Fidlock Belt", "cloth", "#55684A"),
  make("walnut-spatula", "Walnut Spatula", "home", "#8A7B5E"),
  make("crochet-hat", "Crochet Hat", "cloth", "#6E8F3B"),
  make("cat-hat", "Cat Hat", "cloth", "#2F4A36"),
  make("thin-ring", "Thin Ring", "cloth", "#9DB07A"),
  make("thick-ring", "Thick Ring", "cloth", "#55684A"),
  make("shark-ring", "Shark Ring", "cloth", "#C9C3A8"),
  make("volatus-ring", "Volatus Ring", "cloth", "#2F4A36"),
  make("brightlight-shorts", "Brightlight Shorts", "cloth", "#6E8F3B"),
  make("tofu-bag-charm", "Tofu Bag Charm", "cloth", "#C9C3A8"),
  make("tilde-tanktop-mesh", "Tilde Tanktop, Mesh", "cloth", "#2F4A36"),
  make("tilde-tanktop-ribbed", "Tilde Tanktop, Ribbed", "cloth", "#9DB07A"),
];

// Only offer filters for categories that actually have products.
export const CATEGORIES: Category[] = (["scent", "cloth", "light", "furniture", "home"] as Category[]).filter((c) =>
  products.some((p) => p.category === c)
);

export const bySlug = (slug: string) => products.find((p) => p.slug === slug);
