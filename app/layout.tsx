import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Scalio Studio | Premium Web Design for US Businesses",
  description:
    "Scalio Studio builds premium websites, landing pages, and AI automation for ambitious US business owners who want more leads, trust, and revenue online. Get started with a free consultation.",
  keywords: [
    "web design agency",
    "business website design",
    "landing page design",
    "AI automation",
    "US small business",
    "conversion optimization",
    "lead generation",
    "digital marketing",
    "web design for entrepreneurs",
    "premium web design",
  ],
  authors: [
    {
      name: "Scalio Studio",
      url: "https://scaliostudio.com",
    },
  ],
  creator: "Scalio Studio",
  publisher: "Scalio Studio",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://scaliostudio.com",
  },
  openGraph: {
    title: "Scalio Studio | Premium Web Design for US Businesses",
    description:
      "Premium websites and AI-powered digital experiences built for ambitious US business owners. Scale your business online.",
    url: "https://scaliostudio.com",
    siteName: "Scalio Studio",
    images: [
      {
        url: "https://scaliostudio.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Scalio Studio - Premium Web Design",
        type: "image/png",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Scalio Studio | Premium Web Design for US Businesses",
    description:
      "Premium websites and AI automation to grow your business online. Get qualified leads and revenue.",
    images: ["https://scaliostudio.com/og-image.png"],
  },
  metadataBase: new URL("https://scaliostudio.com"),
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Scalio Studio",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Scalio Studio",
    url: "https://scaliostudio.com",
    description: "Premium web design and AI automation for US business owners",
    contactPoint: {
      "@type": "ContactPoint",
      availableLanguage: "en",
    },
    areaServed: "US",
    serviceType: ["Web Design", "Web Development", "AI Automation", "Landing Page Design"],
    priceRange: "$$$",
  };

  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground overflow-x-hidden selection:bg-blue-500/30 selection:text-white">
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
