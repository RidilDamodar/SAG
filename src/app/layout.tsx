import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { ScrollProgress } from "@/components/ScrollProgress";

export const metadata: Metadata = {
  title: "SAG | Specialized Aluminium Glazing & Steel Engineering",
  description:
    "Precision-engineered aluminium glazing, unitized curtain wall systems, and monumental structural steel envelopes. ISO 9001 & EN 1090-2 EXC3 certified.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Sora:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0c0f17] font-sans-body text-[#f0f6fc] antialiased selection:bg-[#dfc89f]/25 selection:text-[#f5e6c8]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2.5 focus:bg-[#dfc89f] focus:text-[#0c0f17] focus:font-tech focus:text-xs focus:uppercase focus:tracking-widest focus:font-semibold focus:shadow-xl"
        >
          Skip to main content
        </a>
        <Navbar />
        <ScrollProgress />
        <main id="main-content" className="w-full pt-14 bg-[#0c0f17]">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
