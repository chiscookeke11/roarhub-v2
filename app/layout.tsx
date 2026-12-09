import type { Metadata } from "next";
import { Barlow_Condensed, Geist, Geist_Mono, Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/Footer";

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
  subsets: ["latin"]
})

const oufit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"]
})


const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin", "latin-ext"],
  weight: ["800", "400", "500"]
})

export const metadata: Metadata = {
  title: "Roar Hub Nigeria",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable}
      ${geistMono.variable}
      ${jakarta.variable}
       ${oufit.variable}
       ${barlow.variable}
       h-full antialiased`}
    >
      <body className="relative bg-white ">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
