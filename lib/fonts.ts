import { Martian_Mono } from "next/font/google";

// Technical display font used on shop cards. If the build ever complains about this font,
// swap Martian_Mono for JetBrains_Mono (same options) and it will still work.
export const tech = Martian_Mono({ subsets: ["latin"], variable: "--font-tech", display: "swap" });
