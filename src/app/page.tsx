import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  ChevronDown,
  Compass,
  Factory,
  Grid,
  Hammer,
  Layers,
  Leaf,
  Mountain,
  Quote,
  Shield,
  Sun,
  Wrench,
} from "lucide-react";
import { CAPABILITIES, FOUNDERS, PROJECTS } from "@/data/sagData";
import { LiveFieldDispatches } from "@/components/HomeSections";
import { Reveal } from "@/components/Reveal";

function CapabilityIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "window":
      return <Layers className="w-6 h-6" />;
    case "grid":
      return <Grid className="w-6 h-6" />;
    case "apartment":
      return <Building2 className="w-6 h-6" />;
    case "architecture":
      return <Compass className="w-6 h-6" />;
    case "sun":
      return <Sun className="w-6 h-6" />;
    default:
      return <Hammer className="w-6 h-6" />;
  }
}

export default function HomePage() {
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <div className="flex flex-col w-full text-[#f0f6fc]">
      {/* 1. CINEMATIC HERO */}
      <section
        id="home"
        className="relative w-full min-h-[calc(100svh)] -mt-20 flex flex-col justify-between overflow-hidden border-b border-[#1f2a3e] bg-[#0c0f17] pt-20"
      >
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/images/hero.png"
            alt="Structural aluminium glazing spider node and modern architectural horizon"
            fill
            preload
            sizes="100vw"
            className="object-cover object-center brightness-[0.86] contrast-[1.05] scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c0f17]/95 via-[#0c0f17]/75 to-[#0c0f17]/25 lg:w-[74%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f17] via-transparent to-[#0c0f17]/65" />
          <div className="absolute inset-0 pointer-events-none opacity-15 bg-[radial-gradient(#dfc89f_1px,transparent_1px)] [background-size:32px_32px]" />
        </div>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-20 flex-1 flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-9 xl:col-span-8 flex flex-col justify-center max-w-2xl">
              <div
                style={{ animationDelay: "40ms" }}
                className="animate-hero-fade inline-flex items-center gap-2.5 bg-[#0c0f17]/80 hover:bg-[#0c0f17]/95 border border-white/20 backdrop-blur-xl px-3.5 py-1.5 rounded-full w-fit mb-6 shadow-lg transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                <span className="font-tech text-[10px] tracking-[0.2em] sm:tracking-[0.25em] text-white uppercase font-bold leading-tight">
                  SPECIALIZED ALUMINIUM GLAZING &amp; STEEL ENGINEERING
                </span>
              </div>

              <div
                style={{ animationDelay: "120ms" }}
                className="animate-hero-fade relative mb-6"
              >
                <h1 className="font-architectural text-[32px] sm:text-5xl md:text-6xl lg:text-[68px] uppercase tracking-tight text-white leading-[1.08] font-bold drop-shadow-md">
                  <span className="block tracking-[0.025em] text-white">
                    ENGINEERING THE FUTURE
                  </span>
                  <span className="block tracking-[0.02em] font-light text-slate-100 mt-1">
                    <span className="mr-3">OF</span>
                    <span className="italic font-serif lowercase text-[#ebd5ab] font-normal">
                      architecture.
                    </span>
                  </span>
                </h1>
              </div>

              <p
                style={{ animationDelay: "200ms" }}
                className="animate-hero-fade font-sans-body text-sm sm:text-base text-slate-200 max-w-xl mb-8 leading-relaxed font-normal border-l-2 border-[#dfc89f] pl-4 drop-shadow"
              >
                Precision-engineered aluminium glazing and monumental structural
                steel envelopes designed to transform bold architectural visions
                into enduring civic landmarks.
              </p>

              <div
                style={{ animationDelay: "280ms" }}
                className="animate-hero-fade flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-5 mb-10"
              >
                <Link
                  href="/portfolio"
                  className="min-h-[48px] px-6 sm:px-7 py-3.5 bg-slate-950/90 hover:bg-black text-[#f5e6c8] hover:text-white font-tech text-xs font-semibold uppercase tracking-[0.18em] rounded-full border border-white/20 hover:border-[#dfc89f] shadow-xl transition-all duration-300 flex items-center justify-center gap-3 group backdrop-blur-md"
                >
                  <span>Explore Portfolio</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/contact"
                  className="min-h-[48px] inline-flex items-center justify-center gap-3 group cursor-pointer text-[#f5e6c8] hover:text-white px-6 sm:px-7 py-3.5 bg-white/10 hover:bg-white/20 font-tech text-xs font-semibold uppercase tracking-[0.18em] rounded-full border border-white/20 hover:border-[#dfc89f] shadow-xl transition-all duration-300 backdrop-blur-md"
                >
                  <Wrench className="w-4 h-4 text-[#ebd5ab] group-hover:scale-110 transition-transform" />
                  <span>TECHNICAL INQUIRIES</span>
                </Link>
              </div>

              <div
                style={{ animationDelay: "360ms" }}
                className="animate-hero-fade grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 max-w-xl pt-5 border-t border-white/15"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center shrink-0 shadow-sm">
                    <Shield className="w-4 h-4 text-[#ebd5ab]" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-tech text-xs font-bold text-white tracking-wide">
                      Ultra Durable
                    </span>
                    <span className="font-sans-body text-[11px] text-slate-300 font-medium">
                      Built to last
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center shrink-0 shadow-sm">
                    <Leaf className="w-4 h-4 text-[#ebd5ab]" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-tech text-xs font-bold text-white tracking-wide">
                      Lightweight
                    </span>
                    <span className="font-sans-body text-[11px] text-slate-300 font-medium">
                      6063-T6 Alloy
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center shrink-0 shadow-sm">
                    <Mountain className="w-4 h-4 text-[#ebd5ab]" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-tech text-xs font-bold text-white tracking-wide">
                      All-Terrain
                    </span>
                    <span className="font-sans-body text-[11px] text-slate-300 font-medium">
                      Seismic rated
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 w-full border-t border-white/10 bg-[#0c0f17]/90 backdrop-blur-md py-3.5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left">
            <a
              href="#about"
              className="inline-flex items-center gap-2 text-[#cbd5e1] hover:text-[#ebd5ab] transition-colors font-tech text-[10px] uppercase tracking-[0.22em] py-1"
            >
              <ChevronDown className="w-4 h-4 text-[#dfc89f] animate-bounce" />
              <span>Scroll To Explore</span>
            </a>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[#94a3b8] font-tech text-[10px] tracking-[0.18em]">
              <span>TOLERANCE: &lt; 0.5MM</span>
              <span className="text-[#dfc89f]">•</span>
              <span>EN 1090-2 EXC3 CERTIFIED</span>
              <span className="text-[#dfc89f] hidden md:inline">•</span>
              <span className="hidden md:inline">MONUMENTAL SCALE</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND STATEMENT */}
      <section className="relative w-full bg-[#f8fafc] overflow-hidden py-24 sm:py-28 lg:py-32">
        <div className="absolute top-0 inset-x-0 h-20 sm:h-24 pointer-events-none z-10 bg-gradient-to-b from-[#0c0f17] via-[#0c0f17]/35 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
            <Reveal className="lg:col-span-5 flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#8c7247]" />
                <span className="font-tech text-[11px] text-[#8c7247] tracking-[0.25em] uppercase font-semibold">
                  Built With Precision
                </span>
              </div>
              <h2 className="font-architectural text-3xl sm:text-4xl lg:text-5xl uppercase text-[#0f172a] tracking-tight leading-[1.1] font-normal">
                Where Engineering Meets Art.
              </h2>
              <p className="font-sans-body text-base text-[#334155] leading-relaxed font-normal">
                At SAG, we combine deep metallurgical expertise, precision
                industrial engineering, and bold architectural vision to
                fabricate aluminium glazing and structural steel envelopes that
                elevate modern civic and commercial structures.
              </p>
              <p className="font-sans-body text-sm text-[#475569] leading-relaxed font-normal">
                From seismic-resilient unitized curtain walls to bespoke
                spider-fitting assemblies, our turnkey manufacturing protocols
                ensure complete thermal optimization, wind load mitigation, and
                uncompromising architectural elegance.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-3">
                <div className="bg-white border border-slate-200/90 shadow-sm p-5 relative overflow-hidden group hover:border-[#8c7247] transition-all duration-300">
                  <div className="absolute top-0 right-0 w-12 h-12 bg-amber-500/5" />
                  <span className="font-architectural text-3xl sm:text-4xl font-semibold text-[#0f172a] block">
                    35+
                  </span>
                  <span className="font-tech text-[11px] uppercase tracking-wider text-[#475569] mt-1.5 block font-medium leading-snug">
                    Years Metallurgy &amp; Glazing
                  </span>
                </div>
                <div className="bg-white border border-slate-200/90 shadow-sm p-5 relative overflow-hidden group hover:border-[#8c7247] transition-all duration-300">
                  <div className="absolute top-0 right-0 w-12 h-12 bg-amber-500/5" />
                  <span className="font-architectural text-3xl sm:text-4xl font-semibold text-[#8c7247] block">
                    500+
                  </span>
                  <span className="font-tech text-[11px] uppercase tracking-wider text-[#475569] mt-1.5 block font-medium leading-snug">
                    Landmark Facades Delivered
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-7 relative lg:pb-8">
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:h-[520px] overflow-hidden border border-slate-200/90 shadow-2xl bg-slate-900 group">
                <Image
                  src="/images/house pic.jpeg"
                  alt="Primary Terminal Modern Architectural Complex Facade"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent pointer-events-none" />
                <div className="absolute top-4 left-4 px-3 py-1 bg-[#0c0f17]/90 backdrop-blur-md border border-[#dfc89f]/40 text-[#f5e6c8] font-tech text-[10px] tracking-[0.2em] uppercase font-semibold">
                  Primary Terminal Concourse
                </div>
              </div>

              <div className="lg:absolute lg:bottom-0 lg:-left-6 w-full sm:max-w-md lg:w-[340px] bg-white/95 backdrop-blur-xl p-5 border border-slate-200 shadow-2xl mt-5 lg:mt-0">
                <div className="relative w-full aspect-[16/9] overflow-hidden mb-3.5 border border-slate-200 bg-slate-900">
                  <Image
                    src="/images/spider-fitting-joint.png"
                    alt="Precision Architectural Interior & Engineering Details"
                    fill
                    sizes="(max-width: 1024px) 100vw, 340px"
                    className="object-cover"
                  />
                  <span className="absolute top-2 right-2 bg-[#0f172a] text-[#f5e6c8] font-tech text-[10px] px-2 py-0.5 border border-[#8c7247]/50 font-semibold tracking-wider">
                    ISO 9001
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-1.5">
                  <BadgeCheck className="w-4 h-4 text-[#8c7247] shrink-0" />
                  <span className="font-tech text-xs uppercase tracking-wider text-[#0f172a] font-semibold">
                    Spider-Fitting Joint
                  </span>
                </div>
                <p className="font-tech text-[11px] text-[#475569] leading-relaxed font-normal">
                  Precision tolerances under 0.5mm / Structural integrity
                  certified to withstand extreme cyclic wind loads.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-20 sm:h-24 pointer-events-none z-10 bg-gradient-to-b from-transparent via-[#0c0f17]/40 to-[#0c0f17]" />
      </section>

      {/* 3. OUR CAPABILITIES */}
      <section className="relative w-full bg-[#0c0f17] border-b border-[#1f2a3e] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#1f2a3e] mb-10 sm:mb-12">
            <div>
              <div className="flex items-center gap-3 mb-2.5">
                <span className="h-[1px] w-8 bg-[#dfc89f]" />
                <span className="font-tech text-[11px] text-[#dfc89f] tracking-[0.25em] uppercase font-semibold">
                  Our Capabilities
                </span>
              </div>
              <h2 className="font-architectural text-3xl sm:text-4xl lg:text-5xl uppercase text-white tracking-tight font-light">
                Engineered For Excellence.
              </h2>
            </div>
            <p className="font-sans-body text-sm text-[#cbd5e1] max-w-md font-light leading-relaxed">
              Precision industrial engineering and structural facade envelopes
              built to monumental scale.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap, index) => (
              <Reveal key={cap.number} delay={index * 70} className="h-full">
                <div className="group h-full bg-[#111622]/90 hover:bg-[#131a27] border border-[#dfc89f]/25 hover:border-[#dfc89f] p-7 sm:p-8 transition-all duration-500 flex flex-col justify-between min-h-[300px] sm:min-h-[320px] relative backdrop-blur-xl shadow-xl hover:shadow-[0_15px_35px_rgba(0,0,0,0.7),0_0_25px_rgba(223,200,159,0.15)] overflow-hidden">
                  <div>
                    <div className="flex items-center justify-between mb-7">
                      <span className="font-architectural text-4xl font-semibold text-[#dfc89f] group-hover:text-[#f5e6c8] transition-colors drop-shadow">
                        {cap.number}
                      </span>
                      <div className="w-12 h-12 flex items-center justify-center bg-[#2d2416]/55 border border-[#dfc89f]/30 group-hover:border-[#dfc89f] group-hover:bg-[#dfc89f] group-hover:text-[#0c0f17] text-[#ebd5ab] transition-all duration-500 shadow-inner">
                        <CapabilityIcon icon={cap.icon} />
                      </div>
                    </div>
                    <h3 className="font-architectural text-2xl uppercase text-white group-hover:text-[#f5e6c8] transition-colors mb-3 font-medium tracking-wide">
                      {cap.title}
                    </h3>
                    <p className="font-sans-body text-sm text-slate-300 leading-relaxed font-normal">
                      {cap.description}
                    </p>
                  </div>
                  <Link
                    href="/portfolio"
                    className="mt-6 pt-5 min-h-[44px] flex items-center justify-between text-[#dfc89f] group-hover:text-[#f5e6c8] font-tech text-xs font-bold uppercase tracking-[0.2em] border-t border-[#dfc89f]/15"
                  >
                    <span>{cap.tag}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED SIGNATURE PROJECTS BRIDGE */}
      <section className="relative w-full bg-[#080b12] border-b border-[#1f2a3e] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <div className="flex items-center gap-3 mb-2.5">
                <span className="h-[1px] w-8 bg-[#dfc89f]" />
                <span className="font-tech text-[11px] text-[#dfc89f] tracking-[0.25em] uppercase font-semibold">
                  Selected Commissions
                </span>
              </div>
              <h2 className="font-architectural text-3xl sm:text-4xl lg:text-5xl uppercase text-white tracking-tight font-light">
                Our Work. Our Signature.
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="min-h-[46px] inline-flex items-center justify-center gap-3 px-6 py-3 bg-[#111622] hover:bg-[#dfc89f] text-[#f5e6c8] hover:text-[#0c0f17] font-tech text-xs uppercase tracking-[0.2em] font-semibold border border-[#dfc89f]/40 transition-all duration-300 w-full sm:w-fit"
            >
              <span>View All Projects &amp; Specs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 90} className="h-full">
                <Link
                  href={`/portfolio?project=${project.id}`}
                  className="gallery-item group h-full bg-[#0e1422]/90 border border-[#dfc89f]/25 transition-all duration-500 flex flex-col overflow-hidden shadow-xl"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#131a27] border-b border-[#1f2a3e]">
                    <Image
                      src={project.image}
                      alt={project.projectName}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e1422] via-transparent to-black/30" />
                    <span className="absolute top-3 right-3 bg-[#dfc89f] text-[#0c0f17] font-tech text-[10px] px-2.5 py-1 font-bold tracking-widest uppercase">
                      {project.badgeLabel}
                    </span>
                    <span className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md px-2.5 py-1 border border-white/10 font-tech text-[10px] text-[#ebd5ab] uppercase tracking-wider">
                      {project.elevationBadge}
                    </span>
                  </div>
                  <div className="p-5 flex items-center justify-between gap-4 flex-1">
                    <div className="min-w-0">
                      <h3 className="font-architectural text-xl uppercase text-white group-hover:text-[#f5e6c8] transition-colors truncate">
                        {project.title}
                      </h3>
                      <span className="font-tech text-[11px] text-[#94a3b8] uppercase tracking-wider block mt-1 truncate">
                        {project.typology}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#dfc89f] shrink-0 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ABOUT SECTION (FOUNDERS & EXECUTIVE LEADERSHIP) */}
      <section
        id="about"
        className="relative w-full bg-[#f1f5f9] overflow-hidden py-24 sm:py-28 lg:py-32 scroll-mt-20"
      >
        <div className="absolute top-0 inset-x-0 h-20 sm:h-24 pointer-events-none z-10 bg-gradient-to-b from-[#080b12] via-[#080b12]/35 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-20">
          <Reveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center justify-center gap-3 mb-3">
              <span className="h-[1px] w-8 sm:w-10 bg-[#8c7247]" />
              <span className="font-tech text-[11px] sm:text-xs text-[#8c7247] tracking-[0.22em] sm:tracking-[0.25em] uppercase font-bold">
                Founders &amp; Executive Leadership
              </span>
              <span className="h-[1px] w-8 sm:w-10 bg-[#8c7247]" />
            </div>
            <h2 className="font-architectural text-3xl sm:text-5xl uppercase text-[#0f172a] tracking-tight leading-[1.15] font-normal">
              OUR JOURNEY, OUR VISION
            </h2>
          </Reveal>

          <div className="max-w-6xl mx-auto flex flex-col gap-10 lg:gap-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 w-full max-w-5xl mx-auto">
              {FOUNDERS.map((founder, index) => (
                <Reveal key={founder.name} delay={index * 100}>
                  <div className="bg-white border border-slate-200/90 shadow-xl rounded-2xl p-6 sm:p-7 flex flex-col items-center text-center transition-all duration-300 hover:border-[#8c7247] group h-full">
                    <div className="relative w-full aspect-[4/5] max-h-[440px] mb-6 flex items-center justify-center p-2">
                      <div className="absolute inset-3 rounded-2xl bg-gradient-to-tr from-[#c86d3b] via-[#e28d4d] to-[#f4b266] shadow-xl transform rotate-2 z-0 opacity-90 transition-transform duration-700 group-hover:rotate-1 group-hover:scale-[1.02]" />
                      <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/80 shadow-2xl bg-slate-100 z-10">
                        <Image
                          src={founder.image}
                          alt={`${founder.name} - ${founder.role}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 450px"
                          className="object-cover object-[center_15%] group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="absolute bottom-0 right-0 z-20 w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#0e6268] border-2 border-white shadow-xl flex flex-col items-center justify-center text-white transition-transform duration-300 group-hover:scale-105">
                        {founder.icon === "architecture" ? (
                          <Compass className="w-5 h-5 text-[#7dd3fc]" />
                        ) : (
                          <Factory className="w-5 h-5 text-[#7dd3fc]" />
                        )}
                        <span className="font-tech text-[8px] uppercase tracking-widest text-[#dae2fd] font-bold mt-0.5">
                          SAG
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mb-2.5">
                      <span className="bg-[#8c7247] text-white font-tech text-[10px] tracking-[0.2em] font-bold px-3 py-1 uppercase rounded">
                        {founder.role}
                      </span>
                    </div>
                    <h3 className="font-architectural text-2xl sm:text-3xl font-bold uppercase text-[#0f172a] tracking-wide">
                      {founder.name}
                    </h3>
                    <p className="font-tech text-xs uppercase tracking-wider text-[#475569] font-medium mt-1.5">
                      {founder.qualification}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120}>
              <div className="w-full bg-white/95 backdrop-blur-md rounded-2xl p-6 sm:p-10 lg:p-12 border border-slate-200/90 shadow-2xl relative">
                <div className="flex items-center gap-3 mb-5">
                  <Quote className="w-6 h-6 text-[#8c7247] shrink-0" />
                  <span className="font-tech text-xs uppercase tracking-[0.22em] text-[#8c7247] font-bold">
                    A Message from the Leadership
                  </span>
                </div>
                <p className="font-sans-body text-base md:text-[18px] text-[#334155] leading-relaxed mb-4 font-normal">
                  Our journey began in 2010 working together in Qatar,
                  developing a shared passion for engineering, innovation, and
                  precision craftsmanship. In 2014, with our foundation in
                  Mechanical Engineering, we established SAG to unite deep
                  technical discipline with architectural elegance.
                </p>
                <p className="font-sans-body text-base md:text-[18px] text-[#334155] leading-relaxed mb-8 font-normal">
                  We believe aluminium represents strength, precision, and
                  boundless structural possibilities, while wood and glass
                  reflect natural warmth and clarity. Every project is an
                  opportunity to transform ideas into enduring, high-performance
                  landmarks where engineering truly meets art.
                </p>
                <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <span className="font-tech text-xs uppercase tracking-wider text-[#0f172a] font-bold">
                    Stefin Mohan Jacob &amp; Bineesh Johnson — Leadership Team
                  </span>
                  <span className="font-tech text-[11px] uppercase tracking-widest text-[#8c7247] font-semibold">
                    Established 2014 · Where Engineering Meets Art
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-20 sm:h-24 pointer-events-none z-10 bg-gradient-to-b from-transparent via-[#0c0f17]/40 to-[#0c0f17]" />
      </section>

      {/* 6. LIVE FIELD DISPATCHES */}
      <LiveFieldDispatches />
    </div>
  );
}
