import type { Metadata, Viewport } from "next";
import { Shippori_Mincho, Zen_Kaku_Gothic_New } from "next/font/google";
import type { ReactNode } from "react";

import { profile } from "@/lib/content";

import "./globals.css";

const mincho = Shippori_Mincho({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mincho",
});
const gothic = Zen_Kaku_Gothic_New({
  weight: ["500", "700", "900"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-gothic",
});

const description = `${profile.title}. ${profile.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: "Satyam Sharma",
  description,
  openGraph: { title: "Satyam Sharma", description, url: profile.siteUrl, type: "website" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f4efe6" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${mincho.variable} ${gothic.variable}`}>
      <body className="font-serif antialiased">{children}</body>
    </html>
  );
}
