
import type { Metadata, Viewport } from "next";
import {
  Barlow_Condensed,
  Geist,
  Geist_Mono,
  Outfit,
  Plus_Jakarta_Sans,
} from "next/font/google";

import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/Footer";
import { seoKeywords } from "@/data/seo_keywords";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.roarnigeriahub.com"),

  title: {
    default: "Roar Nigeria Hub | Innovation, Startups & Technology",
    template: "%s | Roar Nigeria Hub",
  },

  description:
    "Roar Nigeria Hub is a university-embedded innovation hub at the University of Nigeria, Nsukka, supporting startups, entrepreneurs, researchers and SMEs through incubation, mentorship, technology and innovation.",

  keywords: seoKeywords,

  applicationName: "Roar Nigeria Hub",

  authors: [
    {
      name: "Roar Nigeria Hub",
      url: "https://www.roarnigeriahub.com",
    },
  ],

  creator: "Roar Nigeria Hub",
  publisher: "Roar Nigeria Hub",

  category: "Technology and Innovation",

  referrer: "origin-when-cross-origin",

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

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },

  openGraph: {
    title: "Roar Nigeria Hub | Innovation, Startups & Technology",
    description:
      "Discover Roar Nigeria Hub, an innovation ecosystem empowering startups, entrepreneurs, researchers and technology-driven businesses in Nigeria.",
    url: "https://www.roarnigeriahub.com",
    siteName: "Roar Nigeria Hub",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Roar Nigeria Hub - Innovation, Startups and Technology",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Roar Nigeria Hub | Innovation, Startups & Technology",
    description:
      "Building an ecosystem where innovation, research, entrepreneurship and technology create impact.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${jakarta.variable} ${outfit.variable} ${barlow.variable} h-full antialiased`}
    >
      <body className="relative bg-white">
        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}
