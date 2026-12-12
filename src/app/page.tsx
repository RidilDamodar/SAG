import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  DoorOpen,
  Factory,
  Grid,
  Layers,
  Maximize2,
  Quote,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { CAPABILITIES, Capability, FOUNDERS, PROJECTS } from "@/data/sagData";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { HeroSection } from "@/components/HeroSection";
import { LiveFieldDispatches } from "@/components/HomeSections";
import { Reveal } from "@/components/Reveal";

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

export default function HomePage() {
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <div className="flex flex-col w-full text-[#f0f6fc]">
      {/* 1. CINEMATIC HERO */}
      <HeroSection />

      {/* 2. BRAND STATEMENT */}
      <section className="relative w-full bg-[#f8fafc] overflow-hidden py-24 sm:py-28 lg:py-32">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-[0.035] animate-blueprint-drift"
          style={{
            backgroundImage: "radial-gradient(#0f172a 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute top-0 inset-x-0 h-20 sm:h-24 pointer-events-none z-10 bg-gradient-to-b from-[#0c0f17] via-[#0c0f17]/35 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
            <Reveal direction="right" className="lg:col-span-5 flex flex-col gap-5">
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
                At SAG (Specialized Aluminium Glazing & Steel Engineering ), we take pride in being a leading 
                aluminium fabrication and glazing company, driven by innovation, precision and excellence.
                 Since our inception, we have continuously evolved to meet the changing demands of
                the industry through advanced engineering, scientific design and modern glazing technologies.
              </p>
              <p className="font-sans-body text-sm text-[#475569] leading-relaxed font-normal">
                Our commitment lies in developing and delivering innovative aluminium glazing solutions
                using state-of-the-art systems and premium materials, transforming architectural concepts into
                remarkable structures that define a new era of design, performance and aesthetics.
                remarkable structures that define a new era of design, performance and aesthetics.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-3">
                <div className="bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 p-5 relative overflow-hidden group hover:border-[#8c7247] transition-all duration-300">
                  <div className="absolute top-0 right-0 w-12 h-12 bg-amber-500/5 group-hover:bg-amber-500/15 transition-colors duration-300" />
                  <AnimatedCounter
                    target={35}
                    suffix="+"
                    className="font-architectural text-3xl sm:text-4xl font-semibold text-[#0f172a] block"
                  />
                  <span className="font-tech text-[11px] uppercase tracking-wider text-[#475569] mt-1.5 block font-medium leading-snug">
                    Years Metallurgy &amp; Glazing
                  </span>
                </div>
                <div className="bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 p-5 relative overflow-hidden group hover:border-[#8c7247] transition-all duration-300">
                  <div className="absolute top-0 right-0 w-12 h-12 bg-amber-500/5 group-hover:bg-amber-500/15 transition-colors duration-300" />
                  <AnimatedCounter
                    target={500}
                    suffix="+"
                    className="font-architectural text-3xl sm:text-4xl font-semibold text-[#8c7247] block"
                  />
                  <span className="font-tech text-[11px] uppercase tracking-wider text-[#475569] mt-1.5 block font-medium leading-snug">
                    Landmark Facades Delivered
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" delay={140} className="lg:col-span-7 relative">
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:h-[520px] overflow-hidden border border-slate-200/90 shadow-2xl bg-slate-900 group">
                <Image
                  src="/images/house pic.jpeg"
                  alt="Primary Terminal Modern Architectural Complex Facade"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent pointer-events-none" />
                <div className="absolute top-4 left-4 px-3 py-1 bg-[#0c0f17]/90 backdrop-blur-md border border-[#dfc89f]/40 text-[#f5e6c8] font-tech text-[10px] tracking-[0.2em] uppercase font-semibold transition-transform duration-500 group-hover:translate-x-1">
                  Primary Terminal Concourse
                </div>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-20 sm:h-24 pointer-events-none z-10 bg-gradient-to-b from-transparent via-[#0c0f17]/40 to-[#0c0f17]" />
      </section>

      {/* 3. OUR EXPERTISE */}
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
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#1f2a3e] mb-10 sm:mb-12">
            <div>
              <div className="flex items-center gap-3 mb-2.5">
                <span className="h-[1px] w-8 bg-[#dfc89f]" />
                <span className="font-tech text-[11px] text-[#dfc89f] tracking-[0.25em] uppercase font-semibold">
                  Our Expertise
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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
            {CAPABILITIES.map((cap, index) => (
              <Reveal key={cap.number} delay={(index % 2) * 80} direction="up" className="h-full">
                <Link
                  href="/portfolio"
                  className="card-gold-sweep group h-full bg-[#111622]/90 hover:bg-[#131a27] border border-[#dfc89f]/25 hover:border-[#dfc89f]/80 rounded-xl transition-all duration-400 flex flex-col sm:flex-row relative backdrop-blur-xl shadow-lg hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(0,0,0,0.7),0_0_22px_rgba(223,200,159,0.14)] overflow-hidden"
                >
                  <div className="relative h-40 sm:h-auto sm:w-44 lg:w-48 shrink-0 overflow-hidden bg-[#080b12] border-b sm:border-b-0 sm:border-r border-[#dfc89f]/20">
                    <Image
                      src={cap.image}
                      alt={cap.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 192px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f17]/85 via-transparent to-black/25 sm:bg-gradient-to-r sm:from-transparent sm:via-transparent sm:to-[#111622]/40" />
                    <span className="absolute top-3 left-3 z-10 px-2.5 py-0.5 bg-[#0c0f17]/85 backdrop-blur-md border border-[#dfc89f]/40 text-[#dfc89f] group-hover:text-[#f5e6c8] font-tech text-[11px] font-bold tracking-[0.2em]">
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
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED SIGNATURE PROJECTS BRIDGE */}
      <section className="relative w-full bg-[#080b12] border-b border-[#1f2a3e] py-20 sm:py-24 overflow-hidden">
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
              className="btn-sheen min-h-[46px] inline-flex items-center justify-center gap-3 px-6 py-3 bg-[#111622] hover:bg-[#dfc89f] text-[#f5e6c8] hover:text-[#0c0f17] font-tech text-xs uppercase tracking-[0.2em] font-semibold border border-[#dfc89f]/40 transition-all duration-300 w-full sm:w-fit group"
            >
              <span>View All Projects &amp; Specs</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 100} direction="scale" className="h-full">
                <Link
                  href={`/portfolio?project=${project.id}`}
                  className="gallery-item card-gold-sweep group h-full bg-[#0e1422]/90 border border-[#dfc89f]/25 flex flex-col overflow-hidden shadow-xl"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#131a27] border-b border-[#1f2a3e]">
                    <Image
                      src={project.image}
                      alt={project.projectName}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e1422] via-transparent to-black/30" />
                    <span className="absolute top-3 right-3 bg-[#dfc89f] text-[#0c0f17] font-tech text-[10px] px-2.5 py-1 font-bold tracking-widest uppercase transition-transform duration-300 group-hover:-translate-y-0.5">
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
                    <ArrowRight className="w-4 h-4 text-[#dfc89f] shrink-0 group-hover:translate-x-1.5 transition-transform duration-300" />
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
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-[0.035] animate-blueprint-drift"
          style={{
            backgroundImage: "radial-gradient(#0f172a 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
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
                <Reveal key={founder.name} delay={index * 120} direction="scale">
                  <div className="bg-white border border-slate-200/90 shadow-xl hover:shadow-2xl hover:-translate-y-1.5 rounded-2xl p-6 sm:p-7 flex flex-col items-center text-center transition-all duration-500 hover:border-[#8c7247] group h-full">
                    <div className="relative w-full aspect-[4/5] max-h-[440px] mb-6 flex items-center justify-center p-2">
                      <div className="absolute inset-3 rounded-2xl bg-gradient-to-tr from-[#c86d3b] via-[#e28d4d] to-[#f4b266] shadow-xl transform rotate-2 z-0 opacity-90 transition-transform duration-700 group-hover:-rotate-1 group-hover:scale-[1.03]" />
                      <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/80 shadow-2xl bg-slate-100 z-10">
                        <Image
                          src={founder.image}
                          alt={`${founder.name} - ${founder.role}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 450px"
                          className="object-cover object-[center_15%] group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                      </div>
                      <div className="absolute bottom-0 right-0 z-20 w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#0e6268] border-2 border-white shadow-xl flex flex-col items-center justify-center text-white transition-all duration-500 group-hover:scale-110 group-hover:-translate-y-1">
                        {founder.icon === "architecture" ? (
                          <Compass className="w-5 h-5 text-[#7dd3fc] group-hover:rotate-45 transition-transform duration-500" />
                        ) : (
                          <Factory className="w-5 h-5 text-[#7dd3fc] group-hover:scale-110 transition-transform duration-500" />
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

            <Reveal delay={140} direction="up">
              <div className="w-full bg-white/95 backdrop-blur-md rounded-2xl p-6 sm:p-10 lg:p-12 border border-slate-200/90 hover:border-[#8c7247]/50 shadow-2xl relative transition-all duration-500 group">
                <div className="flex items-center gap-3 mb-3">
                  <Quote className="w-6 h-6 text-[#8c7247] shrink-0 group-hover:scale-110 transition-transform duration-300" />
                  <span className="font-tech text-xs uppercase tracking-[0.22em] text-[#8c7247] font-bold">
                    A Message from the Leadership
                  </span>
                </div>
                <h3 className="font-architectural text-2xl sm:text-3xl lg:text-[20px] uppercase text-[#0f172a] tracking-tight leading-[1.15] font-semibold mb-5">
                  Two Engineering Minds. One Vision. A Legacy of Excellence.
                </h3>
                <p className="font-sans-body text-base md:text-[18px] text-[#334155] leading-relaxed mb-4 font-normal">
                  Our journey began in 2010 in Qatar, where two engineering professionals 
                  united through a shared passion for innovation, precision and quality craftsmanship.With B.Tech degrees in Mechanical Engineering 
                  and valuable industry experience, we established SAG in 2014, turning our shared vision into an entrepreneurial journey.
                </p>
                <p className="font-sans-body text-base md:text-[18px] text-[#334155] leading-relaxed mb-8 font-normal">
                  We believe aluminium represents strength, precision and limitless possibilities, while wood reflects the timeless beauty of nature. Our philosophy is to 
                  bring engineering precision and natural aesthetics together, creating architectural solutions that are functional, elegant and enduring.
                  At SAG, we transform architectural aspirations into reality through intelligent engineering, innovative design and exceptional craftsmanship.
                  We don’t just build aluminium systems. We engineer possibilities and shape architectural experiences.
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
