// PLACEHOLDER DATA. Replace names, statuses and images with the real archive after the photoshoot,
// then swap this file for a Shopify Storefront API fetch that returns the same shape.
export type Category = "scent" | "cloth" | "light" | "furniture" | "home";
export type Status = "available" | "sold-out" | "coming-soon";
export type Product = {
  slug: string; name: string; category: Category; status: Status;
  price?: string; tint: string; images: string[]; blurb: string;
  specs?: Partial<Record<"Materials" | "Dimensions" | "Care" | "Shipping", string>>;
  feature?: boolean;
};

export const CATEGORIES: Category[] = ["scent", "cloth", "light", "furniture", "home"];

export const products: Product[] = [
  { slug: "bag", name: "Bag", category: "cloth", status: "coming-soon", tint: "#6E8F3B", images: [], feature: true, blurb: "Coming soon." },
  { slug: "fragrance", name: "Fragrance", category: "scent", status: "sold-out", tint: "#C9C3A8", images: [], blurb: "Add a short description." },
  { slug: "beanie", name: "Beanie", category: "cloth", status: "sold-out", tint: "#2F4A36", images: [], blurb: "Add a short description." },
  { slug: "incense-holder", name: "Incense holder", category: "home", status: "sold-out", tint: "#8A7B5E", images: [], blurb: "Add a short description." },
  { slug: "necklace", name: "Necklace", category: "cloth", status: "sold-out", tint: "#9DB07A", images: [], blurb: "Add a short description." },
  { slug: "catch-all", name: "Catch-all", category: "home", status: "sold-out", tint: "#55684A", images: [], blurb: "Add a short description." },
];

export const bySlug = (slug: string) => products.find((p) => p.slug === slug);
