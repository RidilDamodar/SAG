"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { SITE_META } from "@/data/sagData";

export function SagLogo({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    <Image
      src="/images/sag-logo.png"
      alt="SAG Brand Wordmark"
      width={72}
      height={36}
      preload
      className={`${className} object-contain shrink-0 brightness-110 contrast-110`}
    />
  );
}

const NAV_ITEMS = [
  { label: "HOME", href: "/", match: (p: string) => p === "/" },
  { label: "ABOUT", href: "/#about", match: () => false },
  {
    label: "PORTFOLIO",
    href: "/portfolio",
    match: (p: string) => p.startsWith("/portfolio"),
  },
  {
    label: "GALLERY",
    href: "/gallery",
    match: (p: string) => p.startsWith("/gallery"),
  },
  {
    label: "CONTACT",
    href: "/contact",
    match: (p: string) => p.startsWith("/contact"),
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [drawerOpen]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 transition-colors duration-300 bg-[#0c0f17]/90 backdrop-blur-md border-b border-[#1f2a3e]/80 shadow-[0_4px_24px_rgba(0,0,0,0.6)]">
      <div className="h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4 sm:gap-6">
        <Link
          href="/"
          onClick={() => setDrawerOpen(false)}
          className="flex items-center gap-3 sm:gap-4 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc89f]/70 rounded-sm"
        >
          <SagLogo className="h-8 sm:h-9 w-auto transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col min-w-0 justify-center border-l border-[#1f2a3e] pl-3 sm:pl-4">
            <span className="font-tech text-xs uppercase tracking-[0.25em] text-[#f4f4f5] font-semibold truncate">
              {SITE_META.brand}
            </span>
            <span className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#dfc89f] truncate hidden sm:inline">
              {SITE_META.tagline}
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-4 lg:gap-8">
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-8 font-tech text-xs tracking-[0.2em]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = item.match(pathname);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`uppercase transition-colors relative py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc89f]/70 rounded-sm ${
                    isActive
                      ? "text-[#dfc89f] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#dfc89f]"
                      : "text-[#cbd5e1] hover:text-[#ebd5ab]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            aria-label={drawerOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-[#cbd5e1] hover:text-[#dfc89f] border border-transparent hover:border-[#1f2a3e] rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc89f]/70"
          >
            {drawerOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {drawerOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
            className="lg:hidden fixed inset-0 top-20 bg-black/60 backdrop-blur-xs z-40"
          />
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden relative z-50 bg-[#0b1326] border-b border-[#1f2a3e] px-4 sm:px-6 py-5 flex flex-col gap-1.5 font-tech text-xs tracking-[0.2em] shadow-2xl animate-modal-in"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = item.match(pathname);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`uppercase min-h-[44px] flex items-center px-3 rounded-md transition-colors ${
                    isActive
                      ? "text-[#dfc89f] font-semibold bg-[#dfc89f]/10 border-l-2 border-[#dfc89f]"
                      : "text-[#f0f6fc] hover:text-[#dfc89f] hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setDrawerOpen(false)}
              className="mt-3 min-h-[46px] px-4 py-3 bg-[#dfc89f]/15 text-[#ebd5ab] border border-[#dfc89f]/40 uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#dfc89f] hover:text-[#0c0f17] transition-colors font-semibold"
            >
              <span>GET IN TOUCH</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </nav>
        </>
      )}
    </header>
  );
}
