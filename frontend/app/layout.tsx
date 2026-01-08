import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "AHPC - Association for Happiness of the Palestinian Child",
  description: "A non-profit cultural and educational charitable organization supporting orphan children in Palestine",
  keywords: "Palestine, charity, NGO, orphans, children, education, AHPC, Nablus",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
