import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { StickyMobileCta } from "@/components/layout/sticky-mobile-cta";
import { createMetadata } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = createMetadata({
  title: "Meta Ads Expert in Nepal | Predictable Leads With Facebook & Instagram Ads",
  description:
    "Premium Meta Ads strategy, lead generation funnels, and digital marketing consulting for Nepali businesses ready to turn Facebook and Instagram into a predictable growth system.",
  path: "/",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-screen bg-white text-slate-950">
        <Navbar />
        {children}
        <Footer />
        <StickyMobileCta />
      </body>
    </html>
  );
}
