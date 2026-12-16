import React from "react";
import Link from "next/link";
import { Camera, Globe, Mail, MapPin, Phone } from "lucide-react";
import { SITE_META } from "@/data/sagData";
import { SagLogo } from "./Navbar";
import { Reveal } from "./Reveal";

export function Footer() {
  return (
    <footer className="w-full bg-[#080b12] border-t border-[#1f2a3e] text-[#f0f6fc] relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          <Reveal className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex items-center gap-3 group">
              <div className="flex items-center justify-center rounded-md bg-white/95 px-2 py-1 ring-1 ring-white/20 shadow-md">
                <SagLogo className="h-9 w-auto transition-transform duration-300 group-hover:scale-105" />
              </div>
              <span className="font-tech text-xs uppercase tracking-[0.25em] text-white font-semibold">
                {SITE_META.brand}
              </span>
            </div>
            <p className="font-sans-body text-sm text-[#94a3b8] max-w-md leading-relaxed">
              Specialized Aluminium Glazing &amp; Steel Engineering. Structural
              curtain wall architecture, bespoke tensile steel fabrications, and
              ultra-high-performance building envelopes for commercial and
              residential landmarks.
            </p>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#dfc89f] animate-pulse" />
              <span className="font-tech text-[11px] uppercase tracking-widest text-[#dfc89f] font-semibold">
                TOLERANCE SPEC: ISO 9001 / EN 1090-2 EXC3
              </span>
            </div>
          </Reveal>

          <Reveal delay={90} className="lg:col-span-3 flex flex-col gap-4">
            <span className="font-tech text-xs uppercase tracking-[0.2em] text-white font-semibold">
              NAVIGATION
            </span>
            <nav aria-label="Footer Navigation" className="flex flex-col gap-2.5">
              <Link
                href="/"
                className="font-sans-body text-sm text-[#94a3b8] hover:text-[#dfc89f] hover:translate-x-1 transition-all duration-200 w-fit py-0.5"
              >
                Home Overview
              </Link>
              <Link
                href="/#about"
                className="font-sans-body text-sm text-[#94a3b8] hover:text-[#dfc89f] hover:translate-x-1 transition-all duration-200 w-fit py-0.5"
              >
                About Engineering
              </Link>
              <Link
                href="/portfolio"
                className="font-sans-body text-sm text-[#94a3b8] hover:text-[#dfc89f] hover:translate-x-1 transition-all duration-200 w-fit py-0.5"
              >
                Project Portfolio
              </Link>
              <Link
                href="/gallery"
                className="font-sans-body text-sm text-[#94a3b8] hover:text-[#dfc89f] hover:translate-x-1 transition-all duration-200 w-fit py-0.5"
              >
                Architectural Gallery
              </Link>
              <Link
                href="/contact"
                className="font-sans-body text-sm text-[#94a3b8] hover:text-[#dfc89f] hover:translate-x-1 transition-all duration-200 w-fit py-0.5"
              >
                Consultation &amp; Inquiries
              </Link>
            </nav>
          </Reveal>

          <Reveal delay={160} className="lg:col-span-4 flex flex-col gap-4">
            <span className="font-tech text-xs uppercase tracking-[0.2em] text-white font-semibold">
              CONTACT SPECIFICATION
            </span>
            <div className="flex flex-col gap-2.5 font-sans-body text-sm text-[#94a3b8]">
              <div className="flex items-start gap-2.5 py-0.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#dfc89f] shrink-0 mt-1" />
                <div className="flex flex-col">
                  <span>{SITE_META.hqAddress}</span>
                  <span>{SITE_META.hqDistrict}</span>
                </div>
              </div>
              <a
                href={SITE_META.phoneHref}
                className="group text-[#94a3b8] hover:text-[#dfc89f] hover:translate-x-1 transition-all duration-200 flex items-center gap-2.5 w-fit py-0.5"
              >
                <Phone className="w-4 h-4 text-[#dfc89f] shrink-0 transition-transform duration-200 group-hover:scale-110" />
                <span>{SITE_META.phoneDisplay}</span>
              </a>
              <a
                href={SITE_META.secondaryPhoneHref}
                className="group text-[#94a3b8] hover:text-[#dfc89f] hover:translate-x-1 transition-all duration-200 flex items-center gap-2.5 w-fit py-0.5"
              >
                <Phone className="w-4 h-4 text-[#dfc89f] shrink-0 transition-transform duration-200 group-hover:scale-110" />
                <span>{SITE_META.secondaryPhoneDisplay}</span>
              </a>
              <a
                href={`mailto:${SITE_META.email}`}
                className="group text-[#94a3b8] hover:text-[#dfc89f] hover:translate-x-1 transition-all duration-200 flex items-center gap-2.5 w-fit py-0.5 break-all"
              >
                <Mail className="w-4 h-4 text-[#dfc89f] shrink-0 transition-transform duration-200 group-hover:scale-110" />
                <span>{SITE_META.email}</span>
              </a>
              <a
                href={SITE_META.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group text-[#94a3b8] hover:text-[#dfc89f] hover:translate-x-1 transition-all duration-200 flex items-center gap-2.5 w-fit py-0.5"
              >
                <Globe className="w-4 h-4 text-[#dfc89f] shrink-0 transition-transform duration-200 group-hover:scale-110" />
                <span>{SITE_META.websiteDisplay}</span>
              </a>
              <a
                href={SITE_META.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group text-[#94a3b8] hover:text-[#dfc89f] hover:translate-x-1 transition-all duration-200 flex items-center gap-2.5 w-fit py-0.5"
              >
                <Camera className="w-4 h-4 text-[#dfc89f] shrink-0 transition-transform duration-200 group-hover:scale-110" />
                <span>Instagram: {SITE_META.instagramHandle}</span>
              </a>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 pt-8 border-t border-[#1f2a3e] flex flex-col md:flex-row items-center justify-between gap-4 text-[#94a3b8] font-tech text-[11px] tracking-wider text-center md:text-left">
          <p>
            © 2026 SAG Specialized Aluminium Glazing &amp; Steel Engineering. All
            rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link href="/portfolio" className="hover:text-white transition-colors">
              SPECIFICATION SHEETS
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              PRIVACY PROTOCOL
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              TERMS OF ENGAGEMENT
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
