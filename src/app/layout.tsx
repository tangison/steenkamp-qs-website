import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SkipNav } from "@/components/layout/skip-nav";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Steenkamp Quantity Surveyors — Clarity in construction.",
    template: "%s | Steenkamp Quantity Surveyors",
  },
  description: "Independent quantity surveying that protects your investment, controls costs and brings structure to complex projects. Registered practice in Windhoek, Namibia.",
  keywords: ["quantity surveying", "construction cost management", "Windhoek", "Namibia", "project management", "dispute resolution"],
  authors: [{ name: "Steenkamp Quantity Surveyors" }],
  icons: {
    icon: "/brand/favicon.ico",
    apple: "/brand/favicon-192.png",
  },
  openGraph: {
    title: "Steenkamp Quantity Surveyors — Clarity in construction.",
    description: "Independent quantity surveying that protects your investment, controls costs and brings structure to complex projects.",
    url: "https://steenkampqs.com",
    siteName: "Steenkamp Quantity Surveyors",
    type: "website",
    locale: "en_NA",
  },
  robots: {
    index: false,
    follow: false,
  },
  other: {
    "X-Frame-Options": "DENY",
    "X-Content-Type-Options": "nosniff",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${montserrat.variable} ${geistMono.variable} antialiased`}
      >
        <SkipNav />
        <Header />
        <main id="main-content" className="min-h-[100dvh]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
