"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  Check,
  ExternalLink,
  Eye,
  Heart,
  Instagram,
  MessageSquare,
  Play,
  PlayCircle,
  Share2,
  X,
} from "lucide-react";
import { FIELD_DISPATCHES, FieldDispatch, SITE_META } from "@/data/sagData";
import { Reveal } from "@/components/Reveal";

export function LiveFieldDispatches() {
  const [activeReel, setActiveReel] = useState<FieldDispatch | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!activeReel) return;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveReel(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeReel]);

  const handleShare = (
    e: React.MouseEvent,
    dispatch: FieldDispatch
  ) => {
    e.stopPropagation();
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(dispatch.reelUrl ?? SITE_META.instagramUrl)
        .catch(() => {});
    }
    setCopiedId(dispatch.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section
      id="dispatches"
      className="relative w-full bg-[#0c0f17] border-b border-[#1f2a3e] py-20 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2.5 bg-[#111622]/90 border border-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full w-fit mb-3.5 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-[#dfc89f] animate-pulse" />
              <span className="font-tech text-[10px] tracking-[0.2em] text-[#f5e6c8] uppercase font-semibold">
                {SITE_META.instagramHandle}
              </span>
            </div>
            <h2 className="font-architectural text-3xl sm:text-4xl lg:text-5xl uppercase text-white tracking-tight font-light">
              Live Field Dispatches
            </h2>
            <p className="font-sans-body text-sm text-slate-300 max-w-2xl mt-2.5 leading-relaxed font-normal">
              Follow {SITE_META.instagramHandle} for real-time curtain wall
              hoisting, automated CNC milling, and live site milestones.
            </p>
          </div>
          <div className="shrink-0 w-full sm:w-auto">
            <a
              href={SITE_META.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen min-h-[46px] w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-slate-950/90 hover:bg-[#dfc89f] text-[#f5e6c8] hover:text-[#0c0f17] font-tech text-xs font-semibold uppercase tracking-[0.2em] border border-white/20 hover:border-[#f5e6c8] shadow-xl hover:shadow-[0_15px_40px_rgba(223,200,159,0.3)] transition-all duration-300 group/btn cursor-pointer"
            >
              <Instagram className="w-4 h-4 text-[#dfc89f] group-hover/btn:text-[#0c0f17] transition-colors" />
              <span>Follow on Instagram</span>
              <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {FIELD_DISPATCHES.map((item, index) => (
            <Reveal key={item.id} delay={index * 100} direction="scale">
              <article className="card-gold-sweep group relative bg-[#111622]/90 border border-white/10 hover:border-[#dfc89f]/50 transition-all duration-500 hover:-translate-y-1.5 rounded-xl overflow-hidden shadow-2xl flex flex-col">
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-slate-900">
                  <button
                    type="button"
                    onClick={() => setActiveReel(item)}
                    aria-label={`Open dispatch: ${item.title}`}
                    className="absolute inset-0 w-full h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#dfc89f]"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f17] via-[#0c0f17]/40 to-black/25" />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                      <span className="px-2.5 py-1 bg-black/65 backdrop-blur-md border border-white/10 text-white font-tech text-[10px] tracking-wider rounded-full flex items-center gap-1.5">
                        <PlayCircle className="w-3.5 h-3.5 text-[#dfc89f]" />
                        <span>{item.duration}</span>
                      </span>
                      <span className="px-2.5 py-1 bg-black/65 backdrop-blur-md border border-white/10 text-[#f5e6c8] font-tech text-[10px] tracking-wider rounded-full flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5" />
                        <span>{item.views}</span>
                      </span>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="relative flex items-center justify-center">
                        <span className="absolute inset-0 rounded-full border border-[#dfc89f]/40 scale-100 opacity-0 group-hover:scale-150 group-hover:opacity-100 transition-all duration-700" />
                        <div className="w-15 h-15 sm:w-16 sm:h-16 rounded-full bg-black/55 backdrop-blur-md border border-white/25 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-[#dfc89f] group-hover:text-[#0c0f17] transition-all duration-300 shadow-xl">
                          <Play className="w-7 h-7 fill-current ml-0.5" />
                        </div>
                      </div>
                    </div>
                  </button>

                  <div className="absolute bottom-0 inset-x-0 p-5 z-20 flex flex-col justify-end pointer-events-none">
                    <div className="flex items-center gap-4 text-slate-200 text-xs mb-2.5 font-tech pointer-events-auto">
                      {item.likes && (
                        <span className="flex items-center gap-1.5">
                          <Heart className="w-3.5 h-3.5 text-[#dfc89f]" />
                          {item.likes}
                        </span>
                      )}
                      <span className="flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-[#dfc89f]" />
                        {item.comments}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => handleShare(e, item)}
                        className="flex items-center gap-1.5 ml-auto px-2 py-1 -mr-2 rounded hover:text-[#f5e6c8] hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="w-3.5 h-3.5 text-[#dfc89f]" />
                            <span>Share</span>
                          </>
                        )}
                      </button>
                    </div>
                    <h3 className="font-architectural text-xl text-white font-semibold leading-snug mb-1 group-hover:text-[#f5e6c8] transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-tech text-[11px] text-[#ebd5ab] tracking-wide line-clamp-1">
                      {item.hashtags}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Dispatch Preview Modal */}
      {activeReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
          className="fixed inset-0 z-50 bg-[#0c0f17]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 animate-backdrop-in"
          onClick={() => setActiveReel(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#111622] border border-[#dfc89f]/40 rounded-xl shadow-2xl animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#1f2a3e]">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 rounded-full bg-[#dfc89f] animate-pulse shrink-0" />
                <span className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#dfc89f] font-semibold truncate">
                  FIELD DISPATCH • {activeReel.duration} • {activeReel.views}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close Field Dispatch"
                onClick={() => setActiveReel(null)}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#94a3b8] hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative h-72 sm:h-96 bg-black overflow-hidden">
              <Image
                src={activeReel.image}
                alt={activeReel.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111622] via-transparent to-transparent pointer-events-none" />
            </div>
            <div className="p-5 sm:p-6 space-y-4">
              <h4 className="font-architectural text-2xl text-white uppercase leading-snug">
                {activeReel.title}
              </h4>
              <p className="font-sans-body text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                {activeReel.description}
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#1f2a3e]">
                <span className="font-tech text-xs text-[#ebd5ab] break-words">
                  {activeReel.hashtags}
                </span>
                <a
                  href={activeReel.reelUrl ?? SITE_META.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#dfc89f] hover:bg-[#ebd5ab] text-[#0c0f17] font-tech text-xs uppercase tracking-widest font-semibold transition-colors shrink-0"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Watch on Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
