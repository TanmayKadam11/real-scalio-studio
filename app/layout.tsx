import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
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
    "Scalio Studio builds premium websites, landing pages, and AI automation for ambitious US business owners who want more leads, trust, and revenue online.",
  keywords: [
    "web design agency",
    "business website",
    "landing page design",
    "AI automation",
    "US small business",
  ],
  openGraph: {
    title: "Scalio Studio | Premium Web Design for US Businesses",
    description:
      "Premium websites and AI-powered digital experiences built for ambitious US business owners.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground overflow-x-hidden selection:bg-blue-500/30 selection:text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
