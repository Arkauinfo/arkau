import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Arkau",
  description: "Everyday goods, designed to last.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}