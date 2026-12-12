"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Expand, MessageCircle, Phone, Star } from "lucide-react";
import { GALLERY_PHOTOS, SITE_META, TESTIMONIALS } from "@/data/sagData";
import { LightboxEntry, LightboxModal } from "./LightboxModal";
import { Reveal } from "./Reveal";

export function GalleryArchive() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxItems: LightboxEntry[] = useMemo(
    () =>
      GALLERY_PHOTOS.map((photo) => ({
        image: photo.image,
        title: photo.title,
        meta: photo.subtitle,
      })),
    []
  );

  return (
    <div className="flex flex-col w-full text-[#f0f6fc]">
      {/* 1. ARCHITECTURAL ARCHIVE BENTO GRID (LIGHT ZONE) */}
      <section
        id="gallery"
        className="relative w-full bg-[#f8fafc] border-b border-slate-200 py-24 sm:py-28 overflow-hidden"
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.045] animate-blueprint-drift"
          style={{
            backgroundImage: "radial-gradient(#0b1326 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute top-0 inset-x-0 h-20 sm:h-24 pointer-events-none z-10 bg-gradient-to-b from-[#0c0f17] via-[#0c0f17]/35 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-20 sm:h-24 pointer-events-none z-10 bg-gradient-to-b from-transparent via-[#080b12]/40 to-[#080b12]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-20">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <div className="flex items-center gap-3 mb-2.5">
                <span className="h-[1px] w-8 bg-[#8c7247] animate-draw-x" />
                <span className="font-tech text-[11px] text-[#8c7247] tracking-[0.22em] sm:tracking-[0.25em] uppercase font-semibold">
                  ARCHITECTURAL ARCHIVE &amp; ON-SITE MILESTONES
                </span>
              </div>
              <h1 className="font-architectural text-3xl sm:text-4xl lg:text-5xl uppercase text-[#0b1326] tracking-tight font-light">
                FIELD EXCELLENCE &amp; CLIENT TRUST.
              </h1>
            </div>
            <p className="font-sans-body text-sm text-[#475569] max-w-md leading-relaxed">
              Project handovers, client ceremonies, and on-site engineering
              consultations. Click any photograph to inspect full resolution.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {GALLERY_PHOTOS.map((photo, index) => (
              <Reveal
                key={photo.id}
                delay={(index % 2) * 90}
                direction="scale"
                className={`${photo.colSpan} flex`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className={`card-gold-sweep w-full min-h-[260px] sm:min-h-[320px] ${photo.heightClass} group relative overflow-hidden bg-white border border-slate-200 hover:border-[#8c7247]/70 transition-all duration-500 shadow-lg hover:shadow-2xl hover:-translate-y-1 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c7247]`}
                >
                  <Image
                    src={photo.image}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 700px"
                    className={`object-cover ${photo.imagePosition ?? "object-center"} group-hover:scale-105 transition-transform duration-700 ease-out brightness-95 group-hover:brightness-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-5">
                    <div className="flex items-end justify-between gap-3 lg:translate-y-2 lg:group-hover:translate-y-0 transition-transform duration-500">
                      <div className="min-w-0">
                        <p className="font-architectural text-lg sm:text-xl text-white uppercase tracking-wide leading-snug">
                          {photo.title}
                        </p>
                        <p className="font-tech text-[11px] text-[#f5e6c8] uppercase tracking-wider mt-1 line-clamp-2">
                          {photo.subtitle}
                        </p>
                      </div>
                      <span className="w-9 h-9 bg-[#0c0f17]/85 border border-[#dfc89f]/40 text-[#dfc89f] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2. VERIFIED CLIENT TESTIMONIALS */}
      <section className="relative w-full bg-[#080b12] border-b border-[#1f2a3e] py-20 sm:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <div className="flex items-center gap-3 mb-2.5">
                <span className="h-[1px] w-8 bg-[#dfc89f]" />
                <span className="font-tech text-[11px] text-[#dfc89f] tracking-[0.25em] uppercase font-semibold">
                  VERIFIED CLIENT TESTIMONIALS
                </span>
              </div>
              <h2 className="font-architectural text-3xl sm:text-4xl lg:text-5xl uppercase text-white tracking-tight font-light">
                CLIENT TESTIMONIALS.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {TESTIMONIALS.map((t, index) => (
              <Reveal key={t.author} delay={index * 100} direction="up" className="h-full">
                <div className="card-gold-sweep group h-full bg-[#0c0f17] border border-[#1f2a3e] hover:border-[#dfc89f] transition-all duration-500 hover:-translate-y-1.5 p-7 sm:p-8 flex flex-col justify-between shadow-xl hover:shadow-[0_18px_40px_rgba(0,0,0,0.65)] relative overflow-hidden">
                  <div className="mb-6">
                    <div
                      className="flex items-center text-[#dfc89f] gap-1 mb-4"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          style={{ transitionDelay: `${idx * 40}ms` }}
                          className="w-3.5 h-3.5 fill-current transition-transform duration-300 group-hover:scale-110"
                        />
                      ))}
                    </div>
                    <p className="font-sans-body text-sm text-[#cbd5e1] leading-relaxed font-light italic">
                      {t.quote}
                    </p>
                  </div>
                  <div className="border-t border-[#1f2a3e] pt-4 flex flex-col">
                    <span className="font-architectural text-lg text-white font-medium uppercase group-hover:text-[#f5e6c8] transition-colors">
                      {t.author}
                    </span>
                    <span className="font-tech text-xs text-[#ebd5ab] uppercase tracking-wider mt-0.5">
                      {t.role}
                    </span>
                    <span className="font-tech text-[11px] text-[#94a3b8] uppercase tracking-wider mt-1">
                      {t.project}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DIRECT ARCHITECTURAL CONSULTATION CTA */}
      <section className="relative w-full bg-[#0c0f17] py-16 sm:py-20 border-b border-[#1f2a3e] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <Reveal direction="scale">
            <div className="card-gold-sweep relative flex flex-col lg:flex-row lg:items-center justify-between gap-8 bg-[#111726]/90 border border-[#dfc89f]/30 p-6 sm:p-8 lg:p-12 shadow-[0_10px_30px_rgba(0,0,0,0.6)] overflow-hidden">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -right-20 -top-20 w-64 h-64 rounded-full bg-[#dfc89f]/[0.06] blur-3xl pointer-events-none animate-ambient-orbit"
              />
              <div className="max-w-xl relative z-10">
                <span className="font-tech text-[10px] uppercase tracking-[0.25em] text-[#dfc89f] font-semibold block mb-2">
                  DIRECT ARCHITECTURAL CONSULTATION
                </span>
                <h3 className="font-architectural text-2xl sm:text-3xl uppercase text-white font-light leading-snug">
                  Ready to build with uncompromising structural integrity?
                </h3>
                <p className="font-sans-body text-sm text-[#cbd5e1] mt-2.5 leading-relaxed">
                  Connect directly with our senior facade engineering desk for
                  wind load calculations, unitized drafting, and fabrication
                  quotes.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 shrink-0 w-full lg:w-auto relative z-10">
                <a
                  href={`${SITE_META.whatsappBase}?text=${encodeURIComponent(
                    "Hello SAG Engineering Desk, I would like to consult on a new facade glazing project."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sheen min-h-[48px] w-full sm:w-auto px-6 py-3.5 bg-[#dfc89f] hover:bg-[#ebd5ab] text-[#0c0f17] font-tech text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(223,200,159,0.3)] hover:scale-[1.02]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>DIRECT WHATSAPP INQUIRY</span>
                </a>
                <Link
                  href="/contact"
                  className="btn-sheen min-h-[48px] w-full sm:w-auto px-6 py-3.5 bg-[#141d2e] hover:bg-[#1a253a] text-white hover:text-[#f5e6c8] border border-[#1f2a3e] hover:border-[#dfc89f] font-tech text-xs uppercase tracking-[0.18em] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#dfc89f] shrink-0" />
                  <span>CONSULTATION DESK</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
