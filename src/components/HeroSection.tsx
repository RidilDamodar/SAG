"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Wrench } from "lucide-react";

/**
 * Interactive architectural hero section with Ken Burns backdrop motion,
 * pointer-reactive glazing specular reflection, staggered headline reveal,
 * and CAD drafting grid overlays.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [pointer, setPointer] = useState({ x: 65, y: 40, offsetX: 0, offsetY: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(mq.matches);
    updateMotion();
    mq.addEventListener("change", updateMotion);
    return () => mq.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const y = Math.min(window.scrollY, window.innerHeight * 1.2);
        setScrollY(y);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [reducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    const offsetX = (xPct - 50) / 50;
    const offsetY = (yPct - 50) / 50;
    setPointer({ x: xPct, y: yPct, offsetX, offsetY });
  };

  const parallaxY = reducedMotion ? 0 : scrollY * 0.22;
  const contentParallaxY = reducedMotion ? 0 : scrollY * 0.08;
  const contentOpacity = reducedMotion
    ? 1
    : Math.max(0.2, 1 - scrollY / 720);

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-[100svh] -mt-14 flex flex-col justify-between overflow-hidden border-b border-[#1f2a3e] bg-[#0c0f17] pt-14"
    >
      {/* Animated Architectural Backdrop */}
      <div
        className="absolute inset-0 z-0 overflow-hidden"
        style={
          reducedMotion
            ? undefined
            : {
                transform: `translate3d(${pointer.offsetX * -8}px, ${
                  parallaxY + pointer.offsetY * -6
                }px, 0)`,
                transition: "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
              }
        }
      >
        <div className="relative w-full h-full animate-hero-kenburns">
          <Image
            src="/images/hero.png"
            alt="Structural aluminium glazing spider node and modern architectural horizon"
            fill
            preload
            sizes="100vw"
            className="object-cover object-[24%_center] sm:object-center brightness-[0.96] sm:brightness-[0.88] contrast-[1.06] sm:scale-[1.03]"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0f17]/25 via-[#0c0f17]/50 to-[#0c0f17]/90 lg:bg-none" />
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#0c0f17]/95 via-[#0c0f17]/75 to-[#0c0f17]/25 lg:w-[74%]" />
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#0c0f17] via-transparent to-[#0c0f17]/55" />

        {/* Animated Blueprint Dot Grid */}
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#dfc89f_1px,transparent_1px)] [background-size:32px_32px] animate-blueprint-drift" />

        {/* Pointer-Reactive Architectural Glass Specular Light */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 pointer-events-none transition-opacity duration-500"
            style={{
              background: `radial-gradient(620px circle at ${pointer.x}% ${pointer.y}%, rgba(223, 200, 159, 0.14), rgba(125, 211, 252, 0.04) 40%, transparent 70%)`,
            }}
          />
        )}

        {/* Ambient Champagne Glow Orb */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -top-24 right-[12%] w-96 h-96 rounded-full bg-[#dfc89f]/10 blur-[110px] pointer-events-none animate-ambient-orbit"
        />

        {/* Subtle Architectural Laser Calibration Scan */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 pointer-events-none bg-gradient-to-b from-transparent via-[#dfc89f]/[0.07] to-transparent border-b border-[#dfc89f]/20 animate-laser-scan"
        />
      </div>

      {/* Subtle Structural CAD Mullion Framing Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 sm:inset-x-8 lg:inset-x-12 top-20 bottom-16 z-[5] hidden sm:block"
      >
        <span
          style={{ animationDelay: "350ms" }}
          className="animate-draw-x absolute top-0 left-0 w-16 h-px bg-gradient-to-r from-[#dfc89f]/60 to-transparent"
        />
        <span
          style={{ animationDelay: "350ms" }}
          className="animate-draw-y absolute top-0 left-0 w-px h-16 bg-gradient-to-b from-[#dfc89f]/60 to-transparent"
        />
        <span
          style={{ animationDelay: "450ms" }}
          className="animate-draw-x absolute top-0 right-0 w-16 h-px bg-gradient-to-l from-[#dfc89f]/50 to-transparent origin-right"
        />
        <span
          style={{ animationDelay: "450ms" }}
          className="animate-draw-y absolute top-0 right-0 w-px h-16 bg-gradient-to-b from-[#dfc89f]/50 to-transparent"
        />
      </div>

      {/* Main Hero Foreground Content */}
      <div
        className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-16 lg:py-20 flex-1 flex flex-col justify-center"
        style={
          reducedMotion
            ? undefined
            : {
                transform: `translate3d(0, ${contentParallaxY}px, 0)`,
                opacity: contentOpacity,
              }
        }
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-9 xl:col-span-8 flex flex-col justify-center max-w-2xl">
            <div
              style={{ animationDelay: "60ms" }}
              className="animate-hero-fade inline-flex items-center gap-2 sm:gap-2.5 bg-[#0c0f17]/75 hover:bg-[#0c0f17]/95 border border-white/20 hover:border-[#dfc89f]/60 backdrop-blur-xl px-3 sm:px-3.5 py-1.5 rounded-xl sm:rounded-full w-fit mb-5 sm:mb-6 shadow-lg transition-all duration-300 group"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              </span>
              <span className="font-tech text-[9px] sm:text-[10px] tracking-[0.13em] sm:tracking-[0.25em] text-white uppercase font-bold leading-snug">
                SPECIALIZED ALUMINIUM GLAZING &amp; STEEL ENGINEERING
              </span>
            </div>

            <div className="relative mb-5 sm:mb-6">
              <h1 className="font-architectural text-[30px] sm:text-5xl md:text-6xl lg:text-[68px] uppercase tracking-tight text-white leading-[1.08] font-bold drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
                <span className="block overflow-hidden pb-1">
                  <span
                    style={{ animationDelay: "140ms" }}
                    className="block tracking-[0.025em] text-white animate-hero-line"
                  >
                    ENGINEERING THE FUTURE
                  </span>
                </span>
                <span className="block overflow-hidden pb-1.5 mt-0.5">
                  <span
                    style={{ animationDelay: "260ms" }}
                    className="block tracking-[0.02em] font-light text-slate-100 animate-hero-line"
                  >
                    <span className="mr-2.5 sm:mr-3">OF</span>
                    <span className="relative inline-block italic font-serif lowercase font-normal bg-gradient-to-r from-[#dfc89f] via-[#fff2d6] to-[#dfc89f] bg-clip-text text-transparent animate-gold-shimmer">
                      architecture.
                      <span
                        style={{ animationDelay: "580ms" }}
                        className="animate-draw-x absolute -bottom-1 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#dfc89f] via-[#f5e6c8] to-transparent"
                      />
                    </span>
                  </span>
                </span>
              </h1>
              <div
                style={{ animationDelay: "320ms" }}
                className="animate-hero-fade mt-3 sm:mt-4 flex items-center gap-3"
              >
                <span
                  aria-hidden="true"
                  style={{ animationDelay: "420ms" }}
                  className="animate-draw-x h-[1px] w-7 sm:w-9 bg-[#dfc89f]/85 shrink-0"
                />
                <p className="font-tech text-xs sm:text-sm uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#f5e6c8] font-semibold drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                  Where Engineering Meets Art.
                </p>
              </div>
            </div>

            <div
              style={{ animationDelay: "360ms" }}
              className="animate-hero-fade relative pl-3.5 sm:pl-4 mb-6 sm:mb-8 max-w-xl"
            >
              <span
                aria-hidden="true"
                style={{ animationDelay: "440ms" }}
                className="animate-draw-y absolute left-0 top-0.5 bottom-0.5 w-[2px] bg-gradient-to-b from-[#dfc89f] via-[#ebd5ab] to-[#dfc89f]/30"
              />
              <p className="font-sans-body text-sm sm:text-base text-slate-100 sm:text-slate-200 leading-relaxed font-normal drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                Transforming architectural visions into timeless realities through precision-engineered
                aluminium systems, innovative design and exceptional craftsmanship.
              </p>
            </div>

            <div
              style={{ animationDelay: "460ms" }}
              className="animate-hero-fade flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-5"
            >
              <Link
                href="/portfolio"
                className="btn-sheen min-h-[46px] sm:min-h-[48px] px-6 sm:px-7 py-3 sm:py-3.5 bg-slate-950/90 hover:bg-black text-[#f5e6c8] hover:text-white font-tech text-xs font-semibold uppercase tracking-[0.18em] rounded-full border border-white/25 hover:border-[#dfc89f] shadow-xl hover:shadow-[0_12px_30px_rgba(223,200,159,0.22)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-3 group backdrop-blur-md"
              >
                <span>Explore Portfolio</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
              </Link>
              <Link
                href="/contact"
                className="btn-sheen min-h-[46px] sm:min-h-[48px] inline-flex items-center justify-center gap-3 group cursor-pointer text-[#f5e6c8] hover:text-white px-6 sm:px-7 py-3 sm:py-3.5 bg-[#0c0f17]/50 sm:bg-white/10 hover:bg-white/20 font-tech text-xs font-semibold uppercase tracking-[0.18em] rounded-full border border-white/25 hover:border-[#dfc89f] shadow-xl hover:shadow-[0_12px_30px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 backdrop-blur-md"
              >
                <Wrench className="w-4 h-4 text-[#ebd5ab] group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300" />
                <span>TECHNICAL INQUIRIES</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Bottom Calibration & Scroll Cue Bar */}
      <div
        style={{ animationDelay: "520ms" }}
        className="animate-hero-fade relative z-10 w-full border-t border-white/10 bg-[#0c0f17]/85 backdrop-blur-md py-3 sm:py-3.5"
      >
        <div className="max-w-7xl mx-auto px-4 pr-20 sm:px-6 lg:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5 sm:gap-2.5 text-left">
          <a
            href="#about"
            className="inline-flex items-center gap-2.5 text-[#cbd5e1] hover:text-[#ebd5ab] transition-colors font-tech text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.22em] py-0.5 sm:py-1 group"
          >
            <span className="relative w-3.5 h-5 rounded-full border border-[#dfc89f]/60 flex items-start justify-center p-0.5 overflow-hidden">
              <span className="w-1 h-1.5 rounded-full bg-[#dfc89f] animate-scroll-track" />
            </span>
            <ChevronDown className="w-4 h-4 text-[#dfc89f] animate-bounce" />
            <span>Scroll To Explore</span>
          </a>
          <div className="flex flex-wrap items-center justify-start sm:justify-center gap-x-2.5 sm:gap-x-3 gap-y-1 text-[#94a3b8] font-tech text-[9.5px] sm:text-[10px] tracking-[0.14em] sm:tracking-[0.18em]">
            <span>TOLERANCE: &lt; 0.5MM</span>
            <span className="text-[#dfc89f] animate-pulse">•</span>
            <span>EN 1090-2 EXC3 CERTIFIED</span>
            <span className="text-[#dfc89f] animate-pulse hidden md:inline">•</span>
            <span className="hidden md:inline">MONUMENTAL SCALE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
