import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope } from "next/font/google";

import { ShopProvider } from "@/components/shop-provider";

import "./globals.css";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

const title = "ODS · OD Services | Cigarettes électroniques";
const description =
  "JNR, La Vie, North, Haven : choisis ton modèle et commande sur WhatsApp. Disponibilité et livraison confirmées par le vendeur. Vente réservée aux adultes.";

export const metadata: Metadata = {
  metadataBase: new URL(productionHost ? `https://${productionHost}` : "http://localhost:3000"),
  title: { default: title, template: "%s | ODS" },
  description,
  openGraph: { title, description, siteName: "ODS", locale: "fr_CI", type: "website", url: "/" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#111411",
  colorScheme: "dark",
  viewportFit: "cover",
};

const RootLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => (
  <html lang="fr" data-scroll-behavior="smooth" className={`${dmSans.variable} ${manrope.variable}`}>
    <body className="min-h-dvh font-sans">
      <ShopProvider>{children}</ShopProvider>
    </body>
  </html>
);

export default RootLayout;
