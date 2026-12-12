"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  BadgeCheck,
  CheckCircle2,
  Compass,
  Download,
  Loader2,
  MessageCircle,
  X,
} from "lucide-react";
import { ProjectItem, SITE_META } from "@/data/sagData";

interface SpecDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function SpecDrawer({ project, onClose }: SpecDrawerProps) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <SpecDrawerContent key={project.id} project={project} onClose={onClose} />
  );
}

function SpecDrawerContent({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  const [downloadState, setDownloadState] = useState<
    "idle" | "preparing" | "ready"
  >("idle");

  const glassDisplay = project.glassSpec.includes("Saint Gobain")
    ? project.glassSpec
    : `${project.glassSpec} (Saint Gobain Spec)`;

  const totalElevation = project.elevation.includes("•")
    ? project.elevation.split("•")[1].trim()
    : project.elevation;

  const whatsappUrl = `${SITE_META.whatsappBase}?text=${encodeURIComponent(
    `Hello SAG Engineering Team, I would like to consult on the technical specifications and structural blueprint for "${project.projectName}" (${project.client} - ${project.location}). Scope: ${project.scope}.`
  )}`;

  const handleDownloadSpecSheet = () => {
    setDownloadState("preparing");
    setTimeout(() => {
      const specText = [
        "SAG — SPECIALIZED ALUMINIUM GLAZING & STEEL ENGINEERING",
        "ARCHITECTURAL PROJECT SPECIFICATION SHEET",
        `REFERENCE: ${project.specCode}`,
        "================================================================",
        `PROJECT TITLE:           ${project.title}`,
        `CLIENT:                  ${project.client}`,
        `LOCATION:                ${project.location}`,
        `ELEVATION:               ${project.elevation}`,
        `ENVELOPE AREA:           ${project.area}`,
        `SCOPE OF WORK:           ${project.scope}`,
        `ALUMINIUM SPECIFICATION: ${project.alloy}`,
        `DUCT DOORS:              ${project.ductDoors}`,
        `ACP CLADDING:            ${project.acp}`,
        `GLASS SPECIFICATION:     ${glassDisplay}`,
        `METALLURGY & ANCHORS:    ${project.metallurgy}`,
        `STRUCTURAL FEA:          ${project.feAnalysis}`,
        "----------------------------------------------------------------",
        "CERTIFIED PERFORMANCE METRICS",
        `  DESIGN WIND LOAD:      ${project.wind}`,
        `  THERMAL TRANSMITTANCE: ${project.thermal}`,
        `  ACOUSTIC STC RATING:   ${project.stc}`,
        `  MAX DEFLECTION:        ${project.deflection}`,
        `  FACADE SYSTEM:         ${project.facadeType}`,
        "----------------------------------------------------------------",
        "STRUCTURAL SUMMARY",
        project.narrative,
        "================================================================",
        `Contact: ${SITE_META.email} | ${SITE_META.phoneDisplay}`,
      ].join("\n");

      const blob = new Blob([specText], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `SAG-Spec-${project.id}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setDownloadState("ready");
      setTimeout(() => setDownloadState("idle"), 2500);
    }, 600);
  };

  const specRows = [
    { label: "CLIENT", value: project.client, tone: "text-white font-semibold" },
    {
      label: "PROJECT NAME",
      value: project.projectName,
      tone: "text-white font-medium",
    },
    { label: "LOCATION", value: project.location, tone: "text-[#ebd5ab]" },
    {
      label: "SCOPE OF WORK",
      value: project.scope,
      tone: "text-white font-medium",
    },
    {
      label: "ALUMINIUM SPECIFICATION",
      value: project.alloy,
      tone: "text-white font-normal leading-snug",
    },
    {
      label: "DUCT DOORS",
      value: project.ductDoors,
      tone: "text-[#f5e6c8] font-medium",
    },
    { label: "ACP CLADDING", value: project.acp, tone: "text-white font-normal" },
    {
      label: "GLASS SPECIFICATION",
      value: glassDisplay,
      tone: "text-[#dfc89f] font-semibold",
    },
  ];

  const metrics = [
    { label: "DESIGN WIND LOAD", value: project.wind, accent: "text-white" },
    {
      label: "THERMAL TRANSMITTANCE",
      value: project.thermal,
      accent: "text-[#ebd5ab]",
    },
    { label: "ACOUSTIC STC RATING", value: project.stc, accent: "text-white" },
    {
      label: "MAX DEFLECTION",
      value: project.deflection,
      accent: "text-white",
    },
    {
      label: "FACADE SYSTEM",
      value: project.facadeType,
      accent: "text-[#f5e6c8]",
    },
    {
      label: "PROJECT ELEVATION",
      value: totalElevation,
      accent: "text-white",
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      className="fixed inset-0 z-50 overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-backdrop-in"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 w-full sm:w-auto max-w-full flex sm:pl-10">
        <div className="w-full sm:w-screen max-w-2xl bg-[#090d16] border-l border-[#dfc89f]/30 text-[#f0f6fc] shadow-[0_0_60px_rgba(0,0,0,0.95)] flex flex-col justify-between overflow-hidden animate-panel-in">
          {/* Header */}
          <div className="p-5 sm:p-6 md:p-8 border-b border-[#1f2a3e]/80 bg-[#0d1322] flex items-center justify-between gap-4 shrink-0">
            <div className="flex flex-col min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#dfc89f] animate-pulse shrink-0" />
                <span className="font-tech text-[10px] tracking-[0.22em] uppercase text-[#dfc89f] font-semibold">
                  {project.badgeLabel}
                </span>
                <span className="text-[#94a3b8] font-tech text-[10px]">•</span>
                <span className="font-tech text-[10px] tracking-widest uppercase text-[#94a3b8]">
                  {project.specCode}
                </span>
              </div>
              <h3
                id="drawer-project-title"
                className="font-architectural text-2xl md:text-3xl uppercase text-white font-normal tracking-wide truncate"
              >
                {project.title}
              </h3>
              <p className="font-tech text-xs text-[#ebd5ab] uppercase tracking-widest mt-0.5 truncate">
                {project.typology}
              </p>
            </div>
            <button
              type="button"
              aria-label="Close Specification Drawer"
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] bg-[#141c2c] hover:bg-[#1f2a3e] border border-[#1f2a3e] hover:border-[#dfc89f] text-[#cbd5e1] hover:text-white transition-all duration-300 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="p-5 sm:p-6 md:p-8 overflow-y-auto space-y-6 sm:space-y-7 flex-1">
            {/* Preview Image */}
            <div className="relative w-full aspect-[16/9] overflow-hidden border border-[#1f2a3e] bg-[#05080e] group shadow-inner">
              <Image
                src={project.image}
                alt={`${project.title} Elevation Detail`}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover transition-all duration-700 group-hover:scale-105 brightness-95 group-hover:brightness-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-transparent to-black/30 pointer-events-none" />
              <div className="absolute bottom-3 left-3 bg-[#0c0f17]/85 backdrop-blur-md border border-[#dfc89f]/30 px-3 py-1 font-tech text-[10px] sm:text-[11px] text-[#f5e6c8] uppercase tracking-wider flex items-center gap-2 max-w-[calc(100%-1.5rem)]">
                <BadgeCheck className="w-3.5 h-3.5 text-[#dfc89f] shrink-0" />
                <span className="truncate">
                  {project.elevation.toUpperCase()}
                </span>
              </div>
              <div className="absolute top-3 right-3 bg-black/75 backdrop-blur-md px-3 py-1 border border-white/10 font-tech text-[10px] text-[#ebd5ab] uppercase tracking-widest">
                {project.area.toUpperCase()}
              </div>
            </div>

            {/* Specification Blueprint Table */}
            <div className="border border-[#dfc89f]/40 bg-[#0e1422] p-4 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.4)] relative">
              <div className="flex flex-wrap items-center justify-between border-b border-[#1f2a3e]/80 pb-3 mb-4 gap-2">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#dfc89f] shrink-0" />
                  <span className="font-tech text-xs uppercase tracking-[0.18em] text-white font-semibold">
                    ARCHITECTURAL PROJECT SPECIFICATION
                  </span>
                </div>
                <span className="font-tech text-[9px] uppercase tracking-widest text-[#dfc89f] bg-[#dfc89f]/10 border border-[#dfc89f]/30 px-2 py-0.5 shrink-0">
                  VERIFIED BLUEPRINT
                </span>
              </div>

              <div className="divide-y divide-[#1f2a3e]/50 font-tech text-xs">
                {specRows.map((row, idx) => (
                  <div
                    key={row.label}
                    style={{ animationDelay: `${idx * 40}ms` }}
                    className="animate-hero-fade grid grid-cols-1 sm:grid-cols-12 py-2.5 gap-1 sm:gap-4 items-baseline"
                  >
                    <div className="sm:col-span-5 text-[#dfc89f] uppercase text-[11px] tracking-wider font-medium flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#dfc89f]/80 shrink-0" />
                      <span>{row.label}</span>
                    </div>
                    <div
                      className={`sm:col-span-7 tracking-wide text-left sm:text-right break-words ${row.tone}`}
                    >
                      {row.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Executive Technical Narrative */}
            <div>
              <span className="font-tech text-[10px] uppercase tracking-[0.25em] text-[#dfc89f] font-semibold block mb-2">
                STRUCTURAL SUMMARY &amp; SCOPE
              </span>
              <p className="font-sans-body text-sm text-[#cbd5e1] leading-relaxed font-light">
                {project.narrative}
              </p>
            </div>

            {/* Certified Performance Metrics */}
            <div>
              <span className="font-tech text-[10px] uppercase tracking-[0.25em] text-[#dfc89f] font-semibold block mb-3">
                CERTIFIED PERFORMANCE METRICS
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {metrics.map((m) => (
                  <div
                    key={m.label}
                    className="bg-[#111726]/80 border border-[#1f2a3e]/80 p-3.5 flex flex-col gap-1 transition-all duration-300 hover:border-[#dfc89f]/50 hover:bg-[#141d30]"
                  >
                    <span className="font-tech text-[10px] text-[#94a3b8] uppercase tracking-wider">
                      {m.label}
                    </span>
                    <span
                      className={`font-tech text-xs font-medium tracking-wide ${m.accent}`}
                    >
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-4 sm:p-6 md:p-8 border-t border-[#1f2a3e]/80 bg-[#0d1322] flex flex-col sm:flex-row items-center gap-3 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={handleDownloadSpecSheet}
              className="btn-sheen w-full sm:w-1/2 min-h-[48px] px-5 py-3.5 bg-[#141d2e] hover:bg-[#1a253a] text-white hover:text-[#f5e6c8] border border-[#1f2a3e] hover:border-[#dfc89f] font-tech text-xs uppercase tracking-[0.18em] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              {downloadState === "preparing" && (
                <>
                  <Loader2 className="w-4 h-4 text-[#dfc89f] animate-spin" />
                  <span>PREPARING BLUEPRINT...</span>
                </>
              )}
              {downloadState === "ready" && (
                <>
                  <CheckCircle2 className="w-4 h-4 text-[#dfc89f]" />
                  <span>SPEC SHEET READY</span>
                </>
              )}
              {downloadState === "idle" && (
                <>
                  <Download className="w-4 h-4 text-[#dfc89f]" />
                  <span>DOWNLOAD SPECS SHEET</span>
                </>
              )}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen w-full sm:w-1/2 min-h-[48px] px-5 py-3.5 bg-[#dfc89f] hover:bg-[#ebd5ab] text-[#0c0f17] font-tech text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(223,200,159,0.3)] hover:scale-[1.01]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>CONSULT ON WHATSAPP</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
