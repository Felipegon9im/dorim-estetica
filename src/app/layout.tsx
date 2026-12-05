import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site, mapsLink } from "@/content/site";
import { instaLink } from "@/lib/wa";
import BgVideo from "@/components/BgVideo";
import "./globals.css";

// Fontes hospedadas no próprio site (mais rápido e sem chamadas ao Google — bom para LGPD).
const playfair = localFont({
  variable: "--font-serif",
  display: "swap",
  src: [
    { path: "../fonts/playfair-display-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/playfair-display-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/playfair-display-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/playfair-display-latin-500-italic.woff2", weight: "500", style: "italic" },
  ],
});
const inter = localFont({
  variable: "--font-sans",
  display: "swap",
  src: [
    { path: "../fonts/inter-latin-300-normal.woff2", weight: "300" },
    { path: "../fonts/inter-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/inter-latin-500-normal.woff2", weight: "500" },
    { path: "../fonts/inter-latin-600-normal.woff2", weight: "600" },
  ],
});

const title = `${site.name} | ${site.role} em ${site.city}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  keywords: [
    "enfermeira esteta",
    `estética avançada ${site.city}`,
    "botox",
    "jato de plasma",
    "harmonização de glúteos",
    "gordura localizada",
    "subcisão de celulite",
    "secagem de microvasos",
  ],
  alternates: { canonical: "/" },
  openGraph: { title, description: site.description, type: "website", locale: "pt_BR", siteName: site.name, images: ["/img/poster.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#FBF8F0", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: `${site.name} — ${site.role}`,
  description: site.description,
  url: site.url,
  image: `${site.url}/img/poster.jpg`,
  ...(site.whatsapp ? { telephone: `+${site.whatsapp}` } : {}),
  sameAs: [instaLink],
  areaServed: `${site.city}, ${site.state}`,
  hasMap: mapsLink,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.street}, ${site.address.complement}`,
    addressLocality: site.city,
    addressRegion: site.state,
    ...(site.address.zip ? { postalCode: site.address.zip } : {}),
    addressCountry: "BR",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <BgVideo />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
