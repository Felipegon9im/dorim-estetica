import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import "./globals.css";

// Fontes hospedadas no próprio site (mais rápido e sem chamadas ao Google — bom para LGPD).
const playfair = localFont({ variable: "--font-playfair", display: "swap", src: [
  { path: "../fonts/playfair-display-latin-400-normal.woff2", weight: "400", style: "normal" },
  { path: "../fonts/playfair-display-latin-500-normal.woff2", weight: "500", style: "normal" },
  { path: "../fonts/playfair-display-latin-400-italic.woff2", weight: "400", style: "italic" },
  { path: "../fonts/playfair-display-latin-500-italic.woff2", weight: "500", style: "italic" },
] });
const inter = localFont({ variable: "--font-inter", display: "swap", src: [
  { path: "../fonts/inter-latin-300-normal.woff2", weight: "300" },
  { path: "../fonts/inter-latin-400-normal.woff2", weight: "400" },
  { path: "../fonts/inter-latin-500-normal.woff2", weight: "500" },
  { path: "../fonts/inter-latin-600-normal.woff2", weight: "600" },
] });
const cinzel = localFont({ variable: "--font-cinzel", display: "swap", src: [
  { path: "../fonts/cinzel-latin-400-normal.woff2", weight: "400" },
  { path: "../fonts/cinzel-latin-500-normal.woff2", weight: "500" },
] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | Estética Avançada`,
  description: site.description,
  keywords: ["estética avançada", "enfermeira esteta", "harmonização facial", "bioestimulador de colágeno", "toxina botulínica", site.address.city],
  openGraph: { title: `${site.name} | Estética Avançada`, description: site.description, type: "website", locale: "pt_BR", images: ["/img/poster.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#fffdf9", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: `${site.name} — Estética Avançada`,
  description: site.description,
  url: site.url,
  image: `${site.url}/img/poster.jpg`,
  telephone: `+${site.whatsapp}`,
  sameAs: [`https://www.instagram.com/${site.instagram}/`],
  address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.state, postalCode: site.address.zip, addressCountry: "BR" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${inter.variable} ${cinzel.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
