"use client";

import React, { useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Factory,
  Layers,
  Loader2,
  Mail,
  MessageCircle,
  Paperclip,
  Phone,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { SITE_META } from "@/data/sagData";
import { Reveal } from "./Reveal";

interface FormState {
  name: string;
  email: string;
  phone: string;
  engineeringType: string;
  scope: string;
}

const ENGINEERING_TYPES = [
  "Unitized Curtain Wall Systems",
  "Structural Glazing & Spider Glass",
  "Skylights, Domes & Atriums",
  "Bespoke Tensile Steel Engineering",
  "High-End Residential Architectural Envelopes",
];

export function ContactConsultation() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    engineeringType: ENGINEERING_TYPES[0],
    scope: "",
  });
  const [attachedFile, setAttachedFile] = useState<{
    name: string;
    sizeKb: number;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    submittedAt: string;
    whatsappUrl: string;
  } | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAttachedFile({
      name: file.name,
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          attachmentName: attachedFile?.name ?? null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit enquiry. Please verify fields.");
      } else {
        const messageLines = [
          `Hello SAG Engineering Team,`,
          `• Architect / Client: ${form.name}`,
          `• Email: ${form.email}`,
          `• Phone / WhatsApp: ${form.phone}`,
          `• Engineering Type: ${form.engineeringType}`,
          form.scope ? `• Project Scope: ${form.scope}` : null,
          attachedFile ? `• Attachment: ${attachedFile.name}` : null,
        ]
          .filter(Boolean)
          .join("\n");

        const whatsappUrl = `${SITE_META.whatsappBase}?text=${encodeURIComponent(
          messageLines
        )}`;

        setReceipt({
          referenceId: data.referenceId,
          submittedAt: data.submittedAt,
          whatsappUrl,
        });
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
        setForm({
          name: "",
          email: "",
          phone: "",
          engineeringType: ENGINEERING_TYPES[0],
          scope: "",
        });
        setAttachedFile(null);
      }
    } catch {
      setError("Network error while transmitting specification enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full bg-[#f8fafc]">
      <section
        id="contact"
        className="w-full bg-[#f8fafc] text-[#0b1326] relative overflow-hidden"
      >
        {/* Blueprint Dot Grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.045] animate-blueprint-drift"
          style={{
            backgroundImage: "radial-gradient(#0b1326 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute top-0 inset-x-0 h-20 sm:h-24 pointer-events-none z-10 bg-gradient-to-b from-[#0c0f17] via-[#0c0f17]/35 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-20 sm:h-24 pointer-events-none z-10 bg-gradient-to-b from-transparent via-[#080b12]/40 to-[#080b12]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-24 sm:py-28 relative z-20">
          {/* Header */}
          <Reveal className="max-w-4xl mx-auto text-center flex flex-col items-center">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-[1px] w-8 bg-[#8c7247] animate-draw-x" />
              <span className="font-tech text-[11px] text-[#8c7247] tracking-[0.22em] sm:tracking-[0.25em] uppercase font-semibold">
                Engineering Inquiries &amp; Consultations
              </span>
              <span className="h-[1px] w-8 bg-[#8c7247] animate-draw-x" />
            </div>
            <h1 className="font-architectural text-3xl sm:text-5xl lg:text-6xl uppercase tracking-wide text-[#0f172a] font-semibold leading-[1.15]">
              Get In Touch With SAG
            </h1>
            <p className="mt-4 font-sans-body text-sm sm:text-base text-[#334155] max-w-2xl mx-auto leading-relaxed font-normal">
              Connect with our team for project consultations, design solutions, 
              technical specifications, and customised aluminium window, door and façade systems.
            </p>
          </Reveal>

          {/* Two-Column Consultation & Facility Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 mt-12 lg:mt-14 items-stretch">
            {/* Left Column: Submit Enquiry */}
            <Reveal direction="right" className="flex">
              <div className="w-full bg-white/95 backdrop-blur-xl rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_20px_45px_-10px_rgba(15,23,42,0.08)] hover:shadow-[0_24px_55px_-12px_rgba(15,23,42,0.14)] border border-[#e2e8f0] hover:border-[#c8a86b]/50 flex flex-col justify-between relative transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#0f172a] via-[#c8a86b] to-[#0f172a] animate-gold-shimmer" />

                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f8fafc] border border-[#e2e8f0]">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16a34a] opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16a34a]" />
                      </span>
                      <span className="font-label text-[10px] uppercase tracking-[0.2em] text-[#0f172a] font-bold">
                        DIRECT SPECIFICATION DESK
                      </span>
                    </div>
                  </div>

                  <h2 className="font-architectural text-2xl sm:text-3xl lg:text-4xl uppercase tracking-[0.04em] text-[#0f172a] font-medium leading-tight">
                    SUBMIT ENQUIRY
                  </h2>
                  <p className="mt-3 font-body text-sm sm:text-[15px] leading-relaxed text-[#475569]">
                    Share architectural blueprints, facade engineering schedules,
                    or custom structural envelope briefs with our senior facade
                    engineering desk.
                  </p>

                  {receipt ? (
                    <div className="mt-8 p-6 rounded-xl bg-[#f8fafc] border border-[#16a34a]/40 space-y-4 animate-modal-in">
                      <div className="flex items-center gap-3 text-[#16a34a]">
                        <CheckCircle2 className="w-6 h-6 shrink-0" />
                        <div>
                          <p className="font-headline font-semibold text-base text-[#0f172a]">
                            Specification Enquiry Transmitted
                          </p>
                          <p className="font-label text-xs text-[#475569]">
                            REFERENCE: {receipt.referenceId}
                          </p>
                        </div>
                      </div>
                      <p className="font-body text-sm text-[#334155] leading-relaxed">
                        Our senior facade engineering desk has logged your
                        project brief and prepared your WhatsApp specification
                        dispatch to{" "}
                        <span className="font-semibold text-[#0f172a]">
                          {SITE_META.whatsappDisplay}
                        </span>
                        .
                      </p>
                      <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                        <a
                          href={receipt.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white font-tech text-xs uppercase tracking-widest font-semibold rounded-lg transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Send via WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setReceipt(null)}
                          className="min-h-[44px] px-5 py-2.5 bg-[#0f172a] text-white font-tech text-xs uppercase tracking-widest rounded-lg hover:bg-[#1e293b] transition-colors cursor-pointer"
                        >
                          Submit Another Brief
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSubmit}
                      className="mt-6 flex flex-col gap-4 text-left"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="enquiry-name"
                            className="font-label text-[10px] uppercase tracking-widest text-[#475569] font-bold"
                          >
                            Architect / Client *
                          </label>
                          <div className="relative flex items-center">
                            <User className="w-4 h-4 absolute left-3 text-[#64748b] pointer-events-none" />
                            <input
                              id="enquiry-name"
                              type="text"
                              required
                              value={form.name}
                              onChange={(e) =>
                                setForm((prev) => ({
                                  ...prev,
                                  name: e.target.value,
                                }))
                              }
                              placeholder="e.g. Ar. David Chen"
                              className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-lg bg-[#f8fafc] border border-[#e2e8f0] text-sm text-[#0f172a] font-body placeholder:text-[#64748b] focus:outline-none focus:border-[#0f172a] focus:bg-white hover:bg-white transition-all shadow-sm"
                            />
                          </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="enquiry-email"
                            className="font-label text-[10px] uppercase tracking-widest text-[#475569] font-bold"
                          >
                            Corporate Email *
                          </label>
                          <div className="relative flex items-center">
                            <Mail className="w-4 h-4 absolute left-3 text-[#64748b] pointer-events-none" />
                            <input
                              id="enquiry-email"
                              type="email"
                              required
                              value={form.email}
                              onChange={(e) =>
                                setForm((prev) => ({
                                  ...prev,
                                  email: e.target.value,
                                }))
                              }
                              placeholder="david@studio-architects.com"
                              className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-lg bg-[#f8fafc] border border-[#e2e8f0] text-sm text-[#0f172a] font-body placeholder:text-[#64748b] focus:outline-none focus:border-[#0f172a] focus:bg-white hover:bg-white transition-all shadow-sm"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="enquiry-phone"
                            className="font-label text-[10px] uppercase tracking-widest text-[#475569] font-bold"
                          >
                            Phone / WhatsApp *
                          </label>
                          <div className="relative flex items-center">
                            <Phone className="w-4 h-4 absolute left-3 text-[#64748b] pointer-events-none" />
                            <input
                              id="enquiry-phone"
                              type="tel"
                              required
                              value={form.phone}
                              onChange={(e) =>
                                setForm((prev) => ({
                                  ...prev,
                                  phone: e.target.value,
                                }))
                              }
                              placeholder="+91 95620 06862"
                              className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-lg bg-[#f8fafc] border border-[#e2e8f0] text-sm text-[#0f172a] font-body placeholder:text-[#64748b] focus:outline-none focus:border-[#0f172a] focus:bg-white hover:bg-white transition-all shadow-sm"
                            />
                          </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="enquiry-type"
                            className="font-label text-[10px] uppercase tracking-widest text-[#475569] font-bold"
                          >
                            Engineering Type
                          </label>
                          <div className="relative flex items-center">
                            <Layers className="w-4 h-4 absolute left-3 text-[#64748b] pointer-events-none" />
                            <select
                              id="enquiry-type"
                              value={form.engineeringType}
                              onChange={(e) =>
                                setForm((prev) => ({
                                  ...prev,
                                  engineeringType: e.target.value,
                                }))
                              }
                              className="w-full min-h-[44px] appearance-none pl-10 pr-10 py-2.5 rounded-lg bg-[#f8fafc] border border-[#e2e8f0] text-sm text-[#0f172a] font-body focus:outline-none focus:border-[#0f172a] focus:bg-white hover:bg-white transition-all shadow-sm cursor-pointer"
                            >
                              {ENGINEERING_TYPES.map((type) => (
                                <option key={type} value={type}>
                                  {type}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="w-4 h-4 absolute right-3 text-[#64748b] pointer-events-none" />
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <label
                            htmlFor="enquiry-scope"
                            className="font-label text-[10px] uppercase tracking-widest text-[#475569] font-bold"
                          >
                            Project Scope &amp; Brief Specifications
                          </label>
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept=".pdf,.dwg,.dxf,.step,.stp,.png,.jpg"
                            className="hidden"
                            onChange={handleFileChange}
                          />
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="min-h-[34px] px-2 -mr-2 font-label text-[10px] text-[#8c7247] hover:text-[#0f172a] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <Paperclip className="w-3.5 h-3.5" />
                            <span>CAD / PDF (Optional)</span>
                          </button>
                        </div>

                        {attachedFile && (
                          <div className="flex items-center justify-between px-3 py-2 rounded bg-[#f1f5f9] border border-[#cbd5e1] font-label text-[11px] text-[#0f172a]">
                            <span className="truncate">
                              Attached: {attachedFile.name} (
                              {attachedFile.sizeKb} KB)
                            </span>
                            <button
                              type="button"
                              aria-label="Remove Attachment"
                              onClick={() => setAttachedFile(null)}
                              className="p-1 text-[#64748b] hover:text-[#0f172a] ml-2 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}

                        <textarea
                          id="enquiry-scope"
                          rows={3}
                          value={form.scope}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              scope: e.target.value,
                            }))
                          }
                          placeholder="Brief summary of project location, estimated glazed surface area, structural loads, and custom profile requirements..."
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#f8fafc] border border-[#e2e8f0] text-sm text-[#0f172a] font-body placeholder:text-[#64748b] focus:outline-none focus:border-[#0f172a] focus:bg-white hover:bg-white transition-all resize-none shadow-sm"
                        />
                      </div>

                      {error && (
                        <p className="font-body text-xs text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded">
                          {error}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="btn-sheen mt-2 w-full min-h-[52px] py-3.5 px-6 rounded-lg bg-[#0f172a] hover:bg-[#1e293b] disabled:opacity-60 text-white font-headline font-semibold text-sm sm:text-base flex items-center justify-center gap-3 shadow-[0_10px_25px_rgba(15,23,42,0.25)] hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer group/btn"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin text-[#dfc89f]" />
                            <span>TRANSMITTING ENQUIRY...</span>
                          </>
                        ) : (
                          <>
                            <span>TRANSMIT SPECIFICATION ENQUIRY</span>
                            <ArrowRight className="w-5 h-5 text-[#dfc89f] group-hover/btn:translate-x-1 transition-transform" />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>

                <div className="mt-8 pt-6 border-t border-[#e2e8f0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-[#475569] font-label text-[11px] tracking-wider uppercase">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#2563eb] shrink-0" />
                    <span>RESPONSE SLA: WITHIN 24 BUSINESS HOURS</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-[#475569]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#16a34a] shrink-0" />
                    <span>ISO 9001 / EN 1090-2 COMPLIANT</span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Facility Location */}
            <Reveal direction="left" delay={120} className="flex">
              <div className="w-full bg-white/95 backdrop-blur-xl rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_20px_45px_-10px_rgba(15,23,42,0.08)] hover:shadow-[0_24px_55px_-12px_rgba(15,23,42,0.14)] border border-[#e2e8f0] hover:border-[#c8a86b]/50 flex flex-col justify-between relative transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#0f172a] via-[#2563eb] to-[#0f172a]" />

                <div className="flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="font-label text-[11px] uppercase tracking-[0.2em] text-[#2563eb] font-semibold">
                        HEADQUARTERS &amp; MANUFACTURING FACILITY
                      </span>
                    </div>
                    <h2 className="font-architectural text-2xl sm:text-3xl lg:text-4xl uppercase tracking-wide text-[#0f172a] font-medium leading-tight">
                      FACILITY LOCATION
                    </h2>
                    <p className="mt-3 font-body text-sm sm:text-[15px] leading-relaxed text-[#475569]">
                      Visit our Experience Centre for architectural consultations
                      and system previews, supported by our dedicated
                      manufacturing facility in Kidangoor, Kottayam.
                    </p>

                    <div className="mt-6 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] hover:border-[#8c7247]/40 transition-all duration-300 overflow-hidden divide-y divide-[#e2e8f0]">
                      {/* Experience Centre */}
                      <div className="p-5 sm:p-6 hover:bg-[#f1f5f9]/70 transition-colors duration-300">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg bg-[#0f172a] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                            <Building2 className="w-5 h-5 text-[#93ccff]" />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="font-label text-[10px] uppercase tracking-[0.16em] text-[#2563eb] font-semibold">
                              EXPERIENCE CENTRE
                            </span>
                            <h3 className="font-headline text-base font-semibold text-[#0f172a] mt-0.5 leading-snug">
                              Specialized Aluminium Glazing &amp; Steel Engineering (SAG)
                            </h3>
                            <p className="font-body text-xs sm:text-[13px] text-[#475569] mt-1.5 leading-relaxed">
                              13/517K, 1st Floor, NSS Building,
                              <br />
                              Kidangoor, Kottayam, Kerala – 686572, India.
                            </p>
                            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs font-label text-[#0f172a]">
                              <span className="inline-flex items-center gap-1.5 text-[#475569] font-semibold uppercase tracking-wider text-[10px]">
                                <Phone className="w-3.5 h-3.5 text-[#8c7247] shrink-0" />
                                Contact:
                              </span>
                              <a
                                href="tel:+919539003030"
                                className="font-semibold hover:text-[#2563eb] transition-colors"
                              >
                                +91 95390 03030
                              </a>
                              <span className="text-[#94a3b8]">|</span>
                              <a
                                href="tel:+919745823030"
                                className="font-semibold hover:text-[#2563eb] transition-colors"
                              >
                                +91 97458 23030
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Manufacturing Facility */}
                      <div className="p-5 sm:p-6 hover:bg-[#f1f5f9]/70 transition-colors duration-300">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg bg-[#0f172a] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                            <Factory className="w-5 h-5 text-[#dfc89f]" />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="font-label text-[10px] uppercase tracking-[0.16em] text-[#2563eb] font-semibold">
                              MANUFACTURING FACILITY
                            </span>
                            <h3 className="font-headline text-base font-semibold text-[#0f172a] mt-0.5 leading-snug">
                              Specialized Aluminium Glazing &amp; Steel Engineering
                            </h3>
                            <p className="font-body text-xs sm:text-[13px] text-[#475569] mt-1.5 leading-relaxed">
                              Building No. 82S &amp; 82T,
                              <br />
                              Manthadikavala, Kidangoor South P.O.,
                              <br />
                              Kottayam, Kerala – 686583, India.
                            </p>
                            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs font-label text-[#0f172a]">
                              <span className="inline-flex items-center gap-1.5 text-[#475569] font-semibold uppercase tracking-wider text-[10px]">
                                <Phone className="w-3.5 h-3.5 text-[#8c7247] shrink-0" />
                                Contact:
                              </span>
                              <a
                                href="tel:+919539003030"
                                className="font-semibold hover:text-[#2563eb] transition-colors"
                              >
                                +91 95390 03030
                              </a>
                              <span className="text-[#94a3b8]">|</span>
                              <a
                                href="tel:+919745823030"
                                className="font-semibold hover:text-[#2563eb] transition-colors"
                              >
                                +91 97458 23030
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#e2e8f0] flex items-center gap-2 text-[#475569] font-label text-[11px] tracking-wider uppercase">
                    <span className="w-2 h-2 rounded-full bg-[#16a34a] shrink-0" />
                    <span>
                      SECURITY CHECKPOINT REQ. SITE VISITS BY PRIOR APPOINTMENT
                      ONLY
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Embedded Google Map */}
          <Reveal delay={140}>
            <div className="mt-8 lg:mt-10 bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_16px_40px_-6px_rgba(11,19,38,0.08)] border border-[#e2e8f0] overflow-hidden relative">
              <div className="relative w-full h-[340px] sm:h-[440px] lg:h-[480px] overflow-hidden">
                <iframe
                  title="SAG HQ Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125851.23182601682!2d76.4612336087744!3d9.693756111815146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b07d3b4dd7601d3%3A0xc9dacd222b92e313!2sSAG!5e0!3m2!1sen!2sin!4v1794598408081!5m2!1sen!2sin"
                  width="100%"
                  height="480"
                  className="w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto z-20 bg-white/95 backdrop-blur-sm rounded-lg shadow-[0_4px_16px_rgba(0,0,0,0.18)] border border-[#dadce0] p-3.5 sm:p-4 sm:max-w-[360px] text-left">
                  <div className="text-xs sm:text-sm font-bold text-[#0f172a] font-headline tracking-wide uppercase">
                    SAG HQ
                  </div>
                  <div className="text-[11px] sm:text-xs text-[#475569] font-body mt-1 leading-relaxed">
                    {SITE_META.locationLabel}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
