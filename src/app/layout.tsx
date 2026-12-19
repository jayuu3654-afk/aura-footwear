import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { GlassNavbar } from "@/components/layout/GlassNavbar";
import { FlashDropBanner } from "@/components/layout/FlashDropBanner";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { SearchModal } from "@/components/layout/SearchModal";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.RAILWAY_PUBLIC_DOMAIN
    ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AURA — Engineered for Motion | Luxury Studio Footwear",
    template: "%s | AURA Footwear",
  },
  description:
    "Discover AURA minimalist luxury sneakers crafted with carbon-tuned AeroCore cushioning, 3D monofilament knit, and architectural silhouettes. Free express shipping over ₹10,000.",
  keywords: [
    "AURA footwear",
    "luxury sneakers India",
    "minimalist running shoes",
    "carbon plate sneakers",
    "AeroCore shoes",
    "designer shoes online",
    "Apple style footwear store",
  ],
  authors: [{ name: "AURA Footwear Studio" }],
  creator: "AURA Footwear Studio",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "AURA Footwear",
    title: "AURA — Engineered for Motion | Luxury Studio Footwear",
    description:
      "Minimalist studio footwear with carbon-tuned AeroCore rebound and 3D monofilament knit.",
    images: [
      {
        url: "/media/hero-obsidian/poster.webp",
        width: 1280,
        height: 720,
        alt: "AURA Zero One Obsidian Flagship Sneaker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AURA — Engineered for Motion",
    description:
      "Minimalist luxury sneakers engineered with carbon-tuned AeroCore foam.",
    images: ["/media/hero-obsidian/poster.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  manifest: "/manifest.json",
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "AURA Footwear Studio",
      url: SITE_URL,
      logo: `${SITE_URL}/media/hero-obsidian/poster.webp`,
      contactPoint: {
        "@type": "ContactPoint",
        email: "jayuu3654@gmail.com",
        contactType: "customer service",
      },
    },
    {
      "@type": "WebSite",
      name: "AURA Footwear",
      url: SITE_URL,
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <StoreProvider>
          <SmoothScroll />
          <FlashDropBanner />
          <GlassNavbar />
          <CartDrawer />
          <SearchModal />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
