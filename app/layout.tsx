import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rajat Gems and Jewelleries | Jewellery Catalogue",
  description:
    "Browse the Rajat Gems and Jewelleries catalogue and enquire about jewellery through WhatsApp.",
  icons: { icon: "/images/rajat-logo.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
