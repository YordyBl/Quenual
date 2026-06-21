import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";

const displayFont = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Quenual",
    default: "Quenual — Digital Solutions for Startups & Founders",
  },
  description:
    "Quenual delivers corporate and social digital solutions for startups and founders. Build, optimize, and validate your digital products with expert guidance.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${displayFont.variable} ${bodyFont.variable} min-h-screen bg-background font-sans antialiased`}
      >
        <SiteHeader />
        <main className="min-h-[calc(100vh-16rem)]">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
