import type { Metadata } from "next";
import { Space_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { siteDescription, siteTitle, siteUrl } from "@/lib/site";
import "./globals.css";

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  keywords: ["seikatsu", "seikatsu fm", "lofi", "a.lemu"],
  authors: [{ name: "@a.lemu" }],
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    title: siteTitle,
    description: siteDescription,
    url: "./",
  },
  twitter: { card: "summary", site: "@a.lemu" },
  verification: { google: "kS6UtrcH0BuKvbBiIHoAZyXOdvqbjh0752UuFB8v154" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={spaceMono.variable}>
      <body>{children}</body>
    </html>
  );
}
