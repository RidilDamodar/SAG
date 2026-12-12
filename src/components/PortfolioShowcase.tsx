"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Expand, SlidersHorizontal } from "lucide-react";
import { PROJECTS, ProjectCategory, ProjectItem } from "@/data/sagData";
import { SpecDrawer } from "./SpecDrawer";
import { LightboxEntry, LightboxModal } from "./LightboxModal";
import { Reveal } from "./Reveal";

type FilterOption = "all" | ProjectCategory;

const FILTER_TABS: { label: string; value: FilterOption }[] = [
  { label: "ALL PROJECTS", value: "all" },
  { label: "COMMERCIAL", value: "commercial" },
  { label: "RESIDENTIAL", value: "residential" },
  { label: "LANDMARK", value: "landmark" },
  { label: "BESPOKE", value: "custom" },
];

export function PortfolioShowcase({
  initialProjectId,
}: {
  initialProjectId?: string;
}) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    () =>
      initialProjectId
        ? PROJECTS.find((p) => p.id === initialProjectId) ?? null
        : null
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showAllInfo, setShowAllInfo] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  const lightboxItems: LightboxEntry[] = useMemo(
    () =>
      filteredProjects.map((p) => ({
        image: p.image,
        title: p.title,
        meta: `${p.typology} • ${p.location}`,
      })),
    [filteredProjects]
  );

  return (
    <div className="flex flex-col w-full text-[#f0f6fc]">
      <section
        id="portfolio"
        className="relative w-full bg-[#0c0f17] border-b border-[#1f2a3e] py-14 sm:py-20 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-15 bg-[radial-gradient(#dfc89f_1px,transparent_1px)] [background-size:32px_32px] animate-blueprint-drift"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -top-24 right-[10%] w-80 h-80 rounded-full bg-[#dfc89f]/[0.06] blur-[100px] pointer-events-none animate-ambient-orbit"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-2.5">
                <span className="h-[1px] w-8 bg-[#dfc89f] animate-draw-x" />
                <span className="font-tech text-[11px] text-[#dfc89f] tracking-[0.25em] uppercase font-semibold">
                  Project Portfolio
                </span>
              </div>
              <h1 className="font-architectural text-3xl sm:text-4xl lg:text-5xl uppercase text-white tracking-tight font-light">
                Our Work. Our Signature.
              </h1>
              <p className="font-sans-body text-sm sm:text-base text-[#cbd5e1] max-w-xl mt-3 font-light leading-relaxed">
                Explore our portfolio of architectural excellence, showcasing premium aluminium 
                windows, doors, structural glazing, curtain wall façades and customised glazing solutions. 
                Every project reflects our commitment to precision engineering, innovative design, 
                superior craftsmanship and lasting performance. Discover 
                how we transform architectural visions into remarkable realities.
              </p>
            </div>
            <div className="font-tech text-xs uppercase tracking-[0.2em] text-[#ebd5ab] shrink-0">
              SHOWING {filteredProjects.length} OF {PROJECTS.length} CERTIFIED
              SYSTEMS
            </div>
          </Reveal>

          {/* Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-10"
            role="tablist"
            aria-label="Filter Projects by Category"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.value)}
                  className={`btn-sheen min-h-[44px] px-4 sm:px-6 py-2.5 font-tech text-[11px] sm:text-xs uppercase tracking-[0.18em] transition-all duration-300 active:scale-95 border cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc89f] ${
                    isActive
                      ? "border-[#dfc89f] bg-[#dfc89f] text-[#0c0f17] font-semibold shadow-[0_6px_20px_rgba(223,200,159,0.28)]"
                      : "border-[#1f2a3e] bg-[#111622]/90 text-[#cbd5e1] hover:text-white hover:border-[#dfc89f]/60 hover:-translate-y-0.5"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Exhibition Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={`${activeFilter}-${project.id}`}
                style={{ animationDelay: `${(index % 6) * 65}ms` }}
                className="h-full animate-hero-fade"
              >
                <article className="gallery-item card-gold-sweep group h-full bg-[#0e1422]/90 hover:bg-[#131b2e] border border-[#dfc89f]/25 hover:border-[#dfc89f] flex flex-col shadow-xl backdrop-blur-md overflow-hidden relative">
                  <div className="w-full aspect-[16/10] overflow-hidden bg-[#131a27] relative border-b border-[#1f2a3e]">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect technical specifications for ${project.title}`}
                      className="absolute inset-0 w-full h-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#dfc89f]"
                    >
                      <Image
                        src={project.image}
                        alt={project.projectName}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-95 group-hover:brightness-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0e1422] via-transparent to-black/40 pointer-events-none" />
                      <span className="absolute top-3 right-3 bg-[#dfc89f] text-[#0c0f17] font-tech text-[10px] px-3 py-1 font-bold border border-[#ebd5ab] tracking-widest uppercase shadow-md transition-transform duration-300 group-hover:-translate-y-0.5">
                        {project.badgeLabel}
                      </span>
                      <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 bg-black/65 backdrop-blur-md px-2.5 py-1 border border-white/10 text-[10px] font-tech text-[#ebd5ab] uppercase tracking-wider w-fit max-w-[calc(100%-1.5rem)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#dfc89f] animate-pulse shrink-0" />
                        <span className="truncate">{project.elevationBadge}</span>
                      </div>
                    </button>

                    <button
                      type="button"
                      aria-label={`Zoom ${project.title}`}
                      onClick={() => setLightboxIndex(index)}
                      className="absolute top-3 left-3 z-10 min-w-[38px] min-h-[38px] flex items-center justify-center bg-black/65 hover:bg-[#dfc89f] text-white hover:text-[#0c0f17] border border-white/15 backdrop-blur-md transition-all duration-300 opacity-100 lg:opacity-0 lg:scale-90 lg:group-hover:opacity-100 lg:group-hover:scale-100 lg:group-focus-within:opacity-100 cursor-pointer"
                      title="Fullscreen Inspection"
                    >
                      <Expand className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 gap-4">
                    <div className="flex items-start justify-between gap-3 py-0.5">
                      <div className="min-w-0">
                        <h2 className="font-architectural text-xl sm:text-2xl uppercase text-white font-medium group-hover:text-[#f5e6c8] transition-colors tracking-wide truncate">
                          {project.title}
                        </h2>
                        <span className="block font-tech text-xs text-[#94a3b8] uppercase tracking-wider mt-1 truncate">
                          {project.typology}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        title="Inspect Project Blueprint Specs"
                        className="btn-sheen shrink-0 min-h-[38px] flex items-center gap-1.5 px-3 py-1.5 border border-[#dfc89f]/35 hover:border-[#dfc89f] bg-[#111726]/90 hover:bg-[#dfc89f] text-[#ebd5ab] hover:text-[#0c0f17] font-tech text-[10px] tracking-widest uppercase transition-all duration-300 cursor-pointer"
                      >
                        <SlidersHorizontal className="w-3.5 h-3.5" />
                        <span>SPECS</span>
                      </button>
                    </div>
                    <div className="pt-3.5 border-t border-[#1f2a3e]/80 flex items-center justify-between gap-3 text-[11px] font-tech text-[#cbd5e1]">
                      <span className="truncate">{project.client}</span>
                      <span className="text-[#dfc89f] shrink-0">
                        {project.area}
                      </span>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>

          {/* Bottom Archive CTA */}
          <Reveal className="flex flex-col items-center gap-5 mt-14">
            {showAllInfo && (
              <p className="animate-hero-fade font-tech text-xs uppercase tracking-[0.2em] text-[#ebd5ab] text-center max-w-2xl leading-relaxed">
                All {PROJECTS.length} active flagship specifications are
                displayed above. Explore field ceremonies &amp; handovers in our
                gallery.
              </p>
            )}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setShowAllInfo((prev) => !prev)}
                className="btn-sheen w-full sm:w-auto min-h-[48px] group px-8 py-3.5 bg-[#111622]/90 hover:bg-[#dfc89f] text-[#f5e6c8] hover:text-[#0c0f17] font-tech text-xs uppercase tracking-[0.2em] border border-[#dfc89f]/40 hover:border-[#f5e6c8] shadow-[0_10px_30px_rgba(0,0,0,0.6)] hover:shadow-[0_15px_40px_rgba(223,200,159,0.3)] backdrop-blur-xl transition-all duration-300 flex items-center justify-center gap-3 font-semibold cursor-pointer"
              >
                <span>Complete Portfolio Verified</span>
              </button>
              <Link
                href="/gallery"
                className="btn-sheen w-full sm:w-auto min-h-[48px] px-8 py-3.5 bg-transparent hover:bg-white/5 text-white border border-[#1f2a3e] hover:border-[#dfc89f] font-tech text-xs uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <span>Field Gallery &amp; Reviews</span>
                <ArrowRight className="w-4 h-4 text-[#dfc89f] group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <SpecDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
