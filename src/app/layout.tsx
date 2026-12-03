import type { Metadata, Viewport } from "next";
import { Poppins, Manrope, Inter } from "next/font/google";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { SITE_URL, BUSINESS_INFO } from "@/data/site-data";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#173F2B",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Tree Service Sacramento CA | Tree Removal & Trimming | All Terrain",
  description:
    "Need tree removal or tree trimming in Sacramento, CA? All Terrain Tree Service offers free estimates, cleanup and 24/7 emergency service. Call today!",
  keywords: [
    "Tree Service Sacramento CA",
    "Tree Removal Sacramento CA",
    "Tree Trimming Sacramento",
    "Tree Pruning Sacramento CA",
    "Emergency Tree Service Sacramento",
    "Tree Service Near Me",
    "Tree Removal Near Me",
    "Tree Cleanup Sacramento",
    "Residential Tree Services",
    "Commercial Tree Services",
    "Storm Damage Tree Removal",
    "Tree Debris Hauling",
  ],
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title:
      "Tree Service Sacramento CA | Tree Removal & Trimming | All Terrain",
    description:
      "Need tree removal or tree trimming in Sacramento, CA? All Terrain Tree Service offers free estimates, cleanup and 24/7 emergency service. Call today!",
    url: `${SITE_URL}/`,
    siteName: BUSINESS_INFO.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "All Terrain Tree Service Inc. — Tree Removal and Trimming in Sacramento, CA",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Tree Service Sacramento CA | Tree Removal & Trimming | All Terrain",
    description:
      "Need tree removal or tree trimming in Sacramento, CA? All Terrain Tree Service offers free estimates, cleanup and 24/7 emergency service. Call today!",
    images: ["/images/og-image.webp"],
  },
  icons: {
    icon: [
      { url: "/images/icon-192.webp", type: "image/webp", sizes: "192x192" },
    ],
    apple: [
      { url: "/images/icon-192.webp", type: "image/webp", sizes: "192x192" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-US"
      className={`${poppins.variable} ${manrope.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-white text-[#252525] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#F28C28] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#102D20]"
        >
          Skip to main content
        </a>
        <AnalyticsScripts />
        {children}
      </body>
    </html>
  );
}
