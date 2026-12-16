"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  DoorOpen,
  Grid,
  Layers,
  Maximize2,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { CAPABILITIES, Capability } from "@/data/sagData";

function CapabilityIcon({
  icon,
  className = "w-4 h-4",
}: {
  icon: Capability["icon"];
  className?: string;
}) {
  switch (icon) {
    case "grid":
      return <Grid className={className} />;
    case "spider":
      return <Maximize2 className={className} />;
    case "apartment":
      return <Building2 className={className} />;
    case "window":
      return <Layers className={className} />;
    case "door":
      return <DoorOpen className={className} />;
    case "shield":
      return <ShieldCheck className={className} />;
    case "automatic":
      return <SlidersHorizontal className={className} />;
    case "frameless":
      return <Sparkles className={className} />;
    case "architecture":
      return <Compass className={className} />;
    case "railing":
      return <Shield className={className} />;
  }
}

/** Observes when an element enters the viewport once, respecting reduced-motion preferences. */
function useInViewOnce(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.92) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function ExpertiseCard({ cap, index }: { cap: Capability; index: number }) {
  const { ref, visible } = useInViewOnce(0.1);
  const staggerMs = (index % 2) * 120;
  const horizontalBias =
    index % 2 === 0 ? "lg:-translate-x-3" : "lg:translate-x-3";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${staggerMs}ms` }}
      className={`h-full transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:scale-100 ${
        visible
          ? "opacity-100 translate-y-0 translate-x-0 scale-100"
          : `opacity-0 translate-y-8 scale-[0.97] ${horizontalBias}`
      }`}
    >
      <Link
        href="/portfolio"
        data-visible={visible}
        className="card-gold-sweep expertise-card-sheen group h-full bg-[#111622]/90 hover:bg-[#131a27] border border-[#dfc89f]/25 hover:border-[#dfc89f]/80 rounded-xl transition-all duration-400 flex flex-col sm:flex-row relative backdrop-blur-xl shadow-lg hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(0,0,0,0.7),0_0_22px_rgba(223,200,159,0.14)] overflow-hidden"
      >
        <div className="relative h-40 sm:h-auto sm:w-44 lg:w-48 shrink-0 overflow-hidden bg-[#080b12] border-b sm:border-b-0 sm:border-r border-[#dfc89f]/20">
          <Image
            src={cap.image}
            alt={cap.title}
            fill
            sizes="(max-width: 640px) 100vw, 192px"
            style={{ transitionDelay: visible ? `${staggerMs}ms` : "0ms" }}
            className={`object-cover transition-transform duration-1000 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:scale-100 ${
              visible ? "scale-100" : "scale-110"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f17]/85 via-transparent to-black/25 sm:bg-gradient-to-r sm:from-transparent sm:via-transparent sm:to-[#111622]/40" />
          <span
            style={{ transitionDelay: visible ? `${staggerMs + 160}ms` : "0ms" }}
            className={`absolute top-3 left-3 z-10 px-2.5 py-0.5 bg-[#0c0f17]/85 backdrop-blur-md border border-[#dfc89f]/40 text-[#dfc89f] group-hover:text-[#f5e6c8] font-tech text-[11px] font-bold tracking-[0.2em] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:scale-100 ${
              visible
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 -translate-y-2 scale-90"
            }`}
          >
            {cap.number}
          </span>
        </div>

        <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 min-w-0 relative">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#dfc89f] font-semibold truncate">
                {cap.tag}
              </span>
              <div className="w-8 h-8 shrink-0 flex items-center justify-center bg-[#0c0f17]/80 border border-[#dfc89f]/30 group-hover:border-[#dfc89f] group-hover:bg-[#dfc89f] group-hover:text-[#0c0f17] text-[#ebd5ab] transition-all duration-300 rounded-md">
                <CapabilityIcon icon={cap.icon} className="w-4 h-4" />
              </div>
            </div>
            <h3 className="font-architectural text-xl uppercase text-white group-hover:text-[#f5e6c8] transition-colors mb-1.5 font-medium tracking-wide leading-snug">
              {cap.title}
            </h3>
            <p className="font-sans-body text-xs sm:text-[13px] text-slate-300 leading-relaxed font-normal">
              {cap.description}
            </p>
          </div>
          <div className="mt-3 pt-2.5 flex items-center justify-between text-[#dfc89f]/85 group-hover:text-[#f5e6c8] font-tech text-[10px] font-bold uppercase tracking-[0.2em] border-t border-[#dfc89f]/15">
            <span>Explore Portfolio</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
          </div>
        </div>
      </Link>
    </div>
  );
}

export function ExpertiseSection() {
  const { ref: headerRef, visible: headerVisible } = useInViewOnce(0.15);

  return (
    <section
      id="expertise"
      className="relative w-full bg-[#0c0f17] border-b border-[#1f2a3e] py-20 sm:py-24 overflow-hidden scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.06] bg-[radial-gradient(#dfc89f_1px,transparent_1px)] [background-size:32px_32px] animate-blueprint-drift"
      />
      <div
        aria-hidden="true"
        className="absolute -left-24 top-24 w-72 h-72 rounded-full bg-[#dfc89f]/[0.05] blur-[100px] pointer-events-none animate-ambient-orbit"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 bottom-32 w-80 h-80 rounded-full bg-[#dfc89f]/[0.04] blur-[110px] pointer-events-none animate-ambient-orbit"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div
          ref={headerRef}
          className="relative flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 sm:mb-12"
        >
          <div>
            <div className="flex items-center gap-3 mb-2.5">
              <span
                className={`h-[1px] w-8 bg-[#dfc89f] origin-left transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:scale-x-100 ${
                  headerVisible ? "scale-x-100" : "scale-x-0"
                }`}
              />
              <span
                style={{ transitionDelay: "80ms" }}
                className={`font-tech text-[11px] text-[#dfc89f] tracking-[0.25em] uppercase font-semibold transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                  headerVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-3"
                }`}
              >
                Our Expertise
              </span>
            </div>
            <h2
              style={{ transitionDelay: "150ms" }}
              className={`font-architectural text-3xl sm:text-4xl lg:text-5xl uppercase text-white tracking-tight font-light transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                headerVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              Engineered For Excellence.
            </h2>
          </div>
          <p
            style={{ transitionDelay: "220ms" }}
            className={`font-sans-body text-sm text-[#cbd5e1] max-w-md font-light leading-relaxed transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
              headerVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
          >
            Precision industrial engineering and structural facade envelopes
            built to monumental scale.
          </p>
          <span
            aria-hidden="true"
            style={{ transitionDelay: "240ms" }}
            className={`absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-[#dfc89f]/60 via-[#1f2a3e] to-transparent origin-left transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:scale-x-100 ${
              headerVisible ? "scale-x-100" : "scale-x-0"
            }`}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {CAPABILITIES.map((cap, index) => (
            <ExpertiseCard key={cap.number} cap={cap} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
