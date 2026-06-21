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
    default: "Quenual — Soluciones digitales para startups y fundadores",
  },
  description:
    "Quenual entrega soluciones digitales corporativas y sociales para startups y fundadores. Construí, optimizá y validá tus productos digitales con un socio técnico disciplinado.",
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
    <html lang="es" className="dark">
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
