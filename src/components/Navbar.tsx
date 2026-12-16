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
      width={932}
      height={658}
      preload
      className={`${className} object-contain shrink-0 contrast-110 saturate-110`}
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [drawerOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 backdrop-blur-xl backdrop-saturate-150 border-b ${scrolled
        ? "bg-white/88 border-slate-900/12 shadow-[0_10px_34px_-8px_rgba(12,15,23,0.42),inset_0_1px_0_rgba(255,255,255,0.95)]"
        : "bg-gradient-to-b from-white/86 via-slate-50/80 to-white/74 border-white/60 shadow-[0_8px_28px_-6px_rgba(12,15,23,0.32),inset_0_1px_0_rgba(255,255,255,0.92)]"
        }`}
    >
      {/* Subtle architectural glass specular sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90"
      />

      <div className="h-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4 sm:gap-6">
        <Link
          href="/"
          onClick={() => setDrawerOpen(false)}
          className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c6b32]/60 rounded-lg py-0.5"
        >
          <div className="flex items-center justify-center rounded-md bg-white/70 px-1.5 py-0.5 ring-1 ring-slate-900/8 shadow-[0_2px_8px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] transition-all duration-300 group-hover:bg-white/95 group-hover:shadow-[0_4px_12px_rgba(15,23,42,0.1)]">
            <SagLogo className="h-7 sm:h-8 w-auto transition-transform duration-300 group-hover:scale-105" />
          </div>
          <div className="flex flex-col min-w-0 justify-center border-l border-slate-900/15 pl-2.5 sm:pl-3.5 leading-tight">
            <span className="font-tech text-xs uppercase tracking-[0.25em] text-[#0c0f17] font-bold truncate">
              {SITE_META.brand}
            </span>
            <span className="font-tech text-[9.5px] uppercase tracking-[0.16em] text-[#7a5a24] font-medium truncate hidden sm:inline">
              {SITE_META.tagline}
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-4 lg:gap-6">
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-2 xl:gap-3 font-tech text-xs tracking-[0.18em]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = item.match(pathname);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`uppercase transition-all duration-300 relative px-3.5 py-1.5 rounded-full hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c6b32]/60 ${isActive
                    ? "text-[#0c0f17] font-semibold bg-slate-900/[0.07] ring-1 ring-slate-900/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] after:absolute after:bottom-0.5 after:left-4 after:right-4 after:h-[2px] after:rounded-full after:bg-gradient-to-r after:from-[#b45309] after:via-[#8c6b32] after:to-[#1d4ed8] after:transition-transform after:duration-300"
                    : "text-slate-700 hover:text-[#0c0f17] hover:bg-white/75 hover:ring-1 hover:ring-slate-900/8"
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
            className="lg:hidden min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-800 hover:text-[#0c0f17] bg-white/65 hover:bg-white/95 border border-slate-900/12 rounded-lg shadow-xs transition-all duration-200 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c6b32]/60"
          >
            <span className={`transition-transform duration-300 ${drawerOpen ? "rotate-90" : "rotate-0"}`}>
              {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </span>
          </button>
        </div>
      </div>

      {drawerOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
            className="lg:hidden fixed inset-0 top-14 bg-[#0c0f17]/45 backdrop-blur-sm z-40 animate-backdrop-in"
          />
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden relative z-50 bg-white/92 backdrop-blur-2xl backdrop-saturate-150 border-b border-slate-900/12 px-4 sm:px-6 py-5 flex flex-col gap-1.5 font-tech text-xs tracking-[0.2em] shadow-[0_24px_48px_-12px_rgba(12,15,23,0.4)] animate-modal-in"
          >
            {NAV_ITEMS.map((item, idx) => {
              const isActive = item.match(pathname);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  style={{ animationDelay: `${idx * 45}ms` }}
                  className={`animate-hero-fade uppercase min-h-[44px] flex items-center px-3.5 rounded-lg transition-all duration-200 ${isActive
                    ? "text-[#0c0f17] font-semibold bg-slate-900/[0.07] border-l-2 border-[#8c6b32]"
                    : "text-slate-700 hover:text-[#0c0f17] hover:bg-slate-900/[0.04] hover:translate-x-1"
                    }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setDrawerOpen(false)}
              style={{ animationDelay: `${NAV_ITEMS.length * 45}ms` }}
              className="animate-hero-fade btn-sheen mt-3 min-h-[46px] px-4 py-3 rounded-lg bg-[#0c0f17] text-[#f5e6c8] border border-[#0c0f17] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#1a2236] hover:text-white shadow-md transition-all duration-200 font-semibold group"
            >
              <span>GET IN TOUCH</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </nav>
        </>
      )}
    </header>
  );
}
