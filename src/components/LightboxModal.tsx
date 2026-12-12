"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxEntry {
  image: string;
  title: string;
  meta: string;
}

interface LightboxModalProps {
  items: LightboxEntry[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const total = items.length;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft")
        onNavigate((activeIndex - 1 + total) % total);
      if (e.key === "ArrowRight") onNavigate((activeIndex + 1) % total);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, activeIndex, total, onClose, onNavigate]);

  if (!isOpen || activeIndex === null) return null;

  const current = items[activeIndex];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 bg-[#0c0f17]/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-8 lg:p-12 animate-modal-in"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between gap-4 w-full max-w-6xl mx-auto border-b border-[#1f2a3e] pb-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col min-w-0">
          <span className="font-tech text-[10px] text-[#dfc89f] uppercase tracking-[0.25em] font-semibold">
            {pad(activeIndex + 1)} / {pad(total)}
          </span>
          <h4 className="font-architectural text-xl sm:text-2xl uppercase text-white font-normal truncate">
            {current.title}
          </h4>
        </div>
        <button
          type="button"
          aria-label="Close Project Lightbox"
          onClick={onClose}
          className="min-w-[44px] min-h-[44px] bg-[#0b1326] hover:bg-[#171f33] border border-[#1f2a3e] hover:border-[#dfc89f] text-[#cbd5e1] hover:text-white transition-colors flex items-center justify-center cursor-pointer shrink-0"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div
        className="relative flex items-center justify-center w-full max-w-6xl mx-auto my-auto h-[58vh] sm:h-[68vh] lg:h-[72vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {total > 1 && (
          <button
            type="button"
            aria-label="Previous Project"
            onClick={() => onNavigate((activeIndex - 1 + total) % total)}
            className="absolute left-2 sm:left-4 z-20 min-w-[44px] min-h-[44px] bg-[#0b1326]/90 hover:bg-[#171f33] text-white border border-[#1f2a3e] hover:border-[#dfc89f] backdrop-blur-md transition-colors flex items-center justify-center shadow-2xl cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        <div
          key={activeIndex}
          className="relative w-full h-full overflow-hidden bg-black/60 border border-[#1f2a3e] shadow-2xl animate-lightbox-image"
        >
          <Image
            src={current.image}
            alt={current.title}
            fill
            sizes="(max-width: 1280px) 100vw, 1152px"
            className="object-contain"
          />
        </div>

        {total > 1 && (
          <button
            type="button"
            aria-label="Next Project"
            onClick={() => onNavigate((activeIndex + 1) % total)}
            className="absolute right-2 sm:right-4 z-20 min-w-[44px] min-h-[44px] bg-[#0b1326]/90 hover:bg-[#171f33] text-white border border-[#1f2a3e] hover:border-[#dfc89f] backdrop-blur-md transition-colors flex items-center justify-center shadow-2xl cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      <div
        className="w-full max-w-6xl mx-auto text-center border-t border-[#1f2a3e] pt-4"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="font-tech text-xs text-[#ebd5ab] uppercase tracking-[0.18em] font-semibold">
          {current.meta}
        </p>
      </div>
    </div>
  );
}
