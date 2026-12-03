import React from "react";
import { MessageCircle } from "lucide-react";
import { SITE_META } from "@/data/sagData";

export function WhatsAppFloat() {
  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex items-center group animate-float-whatsapp">
      <div className="hidden md:flex items-center mr-3 px-3.5 py-1.5 bg-[#0c0f17]/95 border border-[#25D366]/40 backdrop-blur-md rounded-full text-white font-tech text-xs tracking-wider shadow-[0_4px_20px_rgba(0,0,0,0.4)] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 pointer-events-none">
        <span className="w-2 h-2 rounded-full bg-[#25D366] mr-2 animate-ping" />
        <span className="font-medium text-white/95">Consult via WhatsApp</span>
      </div>
      <a
        href={SITE_META.whatsappBase}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Consult via WhatsApp with Engineering Team"
        className="relative flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white transition-all duration-300 hover:scale-110 active:scale-95 animate-pulse-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/40 animate-ping pointer-events-none opacity-40" />
        <span className="absolute inset-0 rounded-full border border-white/30 pointer-events-none" />
        <MessageCircle className="w-6 h-6 relative z-10 fill-current" />
      </a>
    </div>
  );
}
