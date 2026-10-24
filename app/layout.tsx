import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rajat Gems and Jewelleries | Crafting Timeless Elegance",
  description:
    "Discover gold, diamond and occasion jewellery at Rajat Gems and Jewelleries. Explore collections and enquire about a showroom appointment.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
