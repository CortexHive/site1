"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Globe,
  PhoneCall,
  Layers,
} from "lucide-react";
import { openConsultationModal } from "./consultation-modal";
import SectorDemoModal from "./sector-demo-modal";
import Pathway2SolutionModal from "./pathway2-solution-modal";
import { CinematicMarquee, Reveal3D, Tilt3DCard } from "./motion-primitives";
import { SoftwareSaas3DShowcase } from "./studio-3d-mockups";

const HERO_SCENES = [
  {
    id: "websites",
    tag: "01",
    shortLabel: "Websites & Apps",
    title: "Websites & Web Apps",
    description: "Fast, mobile-first UK sites built for genuine enquiries.",
    image: "/awwwards/hero-3d.webp",
    alt: "3D MacBook and iPhone displaying modern UK business website with voice AI and cloud modules",
    icon: Globe,
    badge: "99/100 Speed • UK SEO",
    highlights: [
      { label: "Architecture", value: "Mobile-First UK SEO" },
      { label: "Lead Capture", value: "WhatsApp + Forms" },
      { label: "Turnaround", value: "Fast UK Delivery" },
    ],
  },
  {
    id: "ai-voice",
    tag: "02",
    shortLabel: "AI Receptionists",
    title: "AI Receptionists",
    description: "Polite British call answering & workflow automation.",
    image: "/awwwards/ai-3d.webp",
    alt: "3D titanium smartphone showing active British AI voice call waveform with WhatsApp and booking tiles",
    icon: PhoneCall,
    badge: "24/7 UK Voice • 0.6s Answer",
    highlights: [
      { label: "Availability", value: "24/7 UK Coverage" },
      { label: "Voice Style", value: "Natural British" },
      { label: "Lead Output", value: "Instant WhatsApp" },
    ],
  },
  {
    id: "software",
    tag: "03",
    shortLabel: "Software & SaaS",
    title: "Software & SaaS",
    description: "Bespoke portals, dashboards & scalable products.",
    image: "/awwwards/hero-3d.webp",
    alt: "Interactive Custom SaaS Portal and Operations Dashboard",
    icon: Layers,
    badge: "Next.js • Cloud • APIs",
    highlights: [
      { label: "Architecture", value: "Multi-Tenant SaaS" },
      { label: "Integrations", value: "Stripe & Webhooks" },
      { label: "Handover", value: "Full Code Ownership" },
    ],
  },
];

export default function Hero() {
  const [activeScene, setActiveScene] = useState<number>(0);
  const [activeSectorDemo, setActiveSectorDemo] = useState<string | null>(null);
  const [activePathway2Demo, setActivePathway2Demo] = useState<string | null>(null);

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const current = HERO_SCENES[activeScene] || HERO_SCENES[0];

  return (
    <>
      {/* SECTION 1 — FULL-VIEWPORT ARCHITECTURAL BENTO HERO */}
      <section className="relative bg-white pt-24 sm:pt-28 pb-12 sm:pb-16 border-b border-black/[0.07] overflow-hidden">
        {/* Crisp Architectural 48px Hairline Grid + Soft Luminous Mesh */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(11,13,18,0.032)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,13,18,0.032)_1px,transparent_1px)] bg-[size:48px_48px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 w-[680px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.09)_0%,rgba(56,189,248,0.04)_45%,transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-[480px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(15,23,42,0.04)_0%,transparent_70%)]"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left 5 Columns: Tight Commanding Copy + Actions + 3 Capability Chips */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 space-y-6"
            >
              <h1 className="text-[38px] sm:text-[48px] lg:text-[54px] font-extrabold text-[#0B0D12] tracking-[-0.04em] leading-[1.03]">
                Technology that moves your{" "}
                <span className="bg-gradient-to-r from-[#0B0D12] via-[#1D4ED8] to-[#2563EB] bg-clip-text text-transparent">
                  business
                </span>{" "}
                forward.
              </h1>

              <p className="text-sm sm:text-[16.5px] text-[#4B5563] leading-[1.6]">
                We design dependable UK websites, build polite 24/7 British AI voice receptionists, and engineer custom software for trades, growing SMEs, and ambitious founders.
              </p>

              {/* High-Contrast Pill CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => openConsultationModal()}
                  className="px-6 py-3.5 rounded-full bg-[#0B0D12] hover:bg-[#1D4ED8] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-subtle transition-all cursor-pointer"
                >
                  <span>Book a Free Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo("#portfolio")}
                  className="px-6 py-3.5 rounded-full bg-white hover:bg-[#F5F7FB] text-[#0B0D12] border border-black/[0.12] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Explore Our Work</span>
                </button>
              </div>

              {/* Clean 3-Discipline Quick Focus Strip */}
              <div className="grid grid-cols-3 gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveScene(0)}
                  className={`text-left rounded-2xl border p-3.5 shadow-2xs transition-all cursor-pointer ${
                    activeScene === 0
                      ? "bg-[#EFF6FF] border-[#2563EB]/35"
                      : "bg-white/90 border-black/[0.08] hover:border-black/[0.16]"
                  }`}
                >
                  <div className="text-sm sm:text-[15px] font-extrabold text-[#0B0D12] leading-none">
                    Websites
                  </div>
                  <div className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#2563EB] mt-1.5">
                    Fast UK Builds
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveScene(1)}
                  className={`text-left rounded-2xl border p-3.5 shadow-2xs transition-all cursor-pointer ${
                    activeScene === 1
                      ? "bg-[#EFF6FF] border-[#2563EB]/35"
                      : "bg-white/90 border-black/[0.08] hover:border-black/[0.16]"
                  }`}
                >
                  <div className="text-sm sm:text-[15px] font-extrabold text-[#0B0D12] leading-none">
                    24/7 AI
                  </div>
                  <div className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#2563EB] mt-1.5">
                    British Voice
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveScene(2)}
                  className={`text-left rounded-2xl border p-3.5 shadow-2xs transition-all cursor-pointer ${
                    activeScene === 2
                      ? "bg-[#EFF6FF] border-[#2563EB]/35"
                      : "bg-white/90 border-black/[0.08] hover:border-black/[0.16]"
                  }`}
                >
                  <div className="text-sm sm:text-[15px] font-extrabold text-[#0B0D12] leading-none">
                    Software
                  </div>
                  <div className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#2563EB] mt-1.5">
                    Custom SaaS
                  </div>
                </button>
              </div>
            </motion.div>

            {/* Right 7 Columns: Rich Multi-Panel Interactive 3D Bento Stage */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="rounded-3xl bg-[#F6F8FC]/95 backdrop-blur-xl border border-black/[0.08] p-3.5 sm:p-4 shadow-[0_28px_70px_-28px_rgba(11,13,18,0.16)] space-y-3">
                {/* Top Bento Bar: Interactive 3-Discipline Tabs + Live Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2 bg-white rounded-2xl border border-black/[0.06] p-1.5">
                  <div className="flex flex-wrap items-center gap-1">
                    {HERO_SCENES.map((scene, idx) => {
                      const Icon = scene.icon;
                      const isSelected = activeScene === idx;
                      return (
                        <button
                          key={scene.id}
                          type="button"
                          onClick={() => setActiveScene(idx)}
                          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                            isSelected
                              ? "bg-[#0B0D12] text-white shadow-2xs"
                              : "text-[#525866] hover:text-[#0B0D12] hover:bg-[#F5F7FB]"
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          <span>{scene.shortLabel}</span>
                        </button>
                      );
                    })}
                  </div>

                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#EFF6FF] text-[#2563EB] font-mono text-[10px] font-semibold">
                    <Sparkles className="w-3 h-3" />
                    <span>{current.badge}</span>
                  </span>
                </div>

                {/* Main 3D Stage Canvas Card */}
                <div className="relative rounded-2xl bg-white border border-black/[0.06] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.015 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {activeScene === 2 ? (
                        <div className="min-h-[300px] sm:min-h-[340px] flex items-center justify-center p-2">
                          <SoftwareSaas3DShowcase />
                        </div>
                      ) : (
                        <div className="relative w-full aspect-[16/9] bg-white">
                          <Image
                            src={current.image}
                            alt={current.alt}
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 58vw"
                            className="object-contain p-2 sm:p-4"
                          />
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom Bento Proof Strip: 3 Crisp Live Deliverable Tiles */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {current.highlights.map((h) => (
                    <div
                      key={h.label}
                      className="rounded-2xl bg-white border border-black/[0.06] px-4 py-3 flex items-center justify-between sm:flex-col sm:items-start gap-1"
                    >
                      <span className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#8A909E]">
                        {h.label}
                      </span>
                      <span className="text-xs font-bold text-[#0B0D12] inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] flex-shrink-0" />
                        <span>{h.value}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CLEAN LIGHT CAPABILITY RIBBON */}
      <CinematicMarquee />

      {/* SECTION 2 — TWO CLEAR PATHWAYS (TIGHT BENTO SPLIT) */}
      <section className="bg-[#F5F6F8] border-b border-black/[0.06] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pathway 01 — Small Businesses & Trades */}
            <Reveal3D delay={0.04} className="h-full">
              <Tilt3DCard maxTilt={3} className="rounded-3xl">
                <div className="bg-white rounded-3xl border border-black/[0.07] shadow-subtle hover:shadow-editorial transition-all p-7 sm:p-9 flex flex-col justify-between gap-7 h-full">
                  <div>
                    <div className="flex items-baseline justify-between gap-4 mb-4">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                        Pathway 01 — Small Businesses &amp; Trades
                      </span>
                      <span className="text-[32px] font-extrabold text-black/[0.08] leading-none select-none">
                        01
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-[28px] font-extrabold text-[#0B0D12] tracking-[-0.03em] leading-[1.14] mb-3">
                      Get online credibly, answer every call, and win more local work.
                    </h2>

                    <p className="text-sm text-[#525866] leading-relaxed mb-6">
                      Built for UK builders, plumbers, electricians, cleaners, and local service businesses that want reliable technology without agency jargon.
                    </p>

                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8A909E]">
                          Built for Practical Businesses
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveSectorDemo("builders-trades")}
                          className="font-mono text-[11px] font-semibold text-[#2563EB] hover:text-[#0B0D12] inline-flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <span>Click to view 3D demo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {[
                          { slug: "builders-trades", label: "Builders & Trades" },
                          { slug: "plumbers-electricians", label: "Plumbing & Electrical" },
                          { slug: "window-cleaners", label: "Window Cleaning" },
                          { slug: "local-services", label: "Local Services" },
                        ].map((sector) => (
                          <button
                            key={sector.slug}
                            type="button"
                            onClick={() => setActiveSectorDemo(sector.slug)}
                            className="group bg-[#F5F6F8] hover:bg-[#0B0D12] border border-black/[0.06] hover:border-[#0B0D12] rounded-xl px-4 py-2.5 flex items-center justify-between text-[13px] font-semibold text-[#0B0D12] hover:text-white transition-colors cursor-pointer"
                          >
                            <span className="whitespace-nowrap">{sector.label}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#8A909E] group-hover:text-white transition-colors flex-shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-black/[0.06] flex flex-wrap items-center gap-6">
                    <Link
                      href="/pricing"
                      className="text-[13px] font-bold text-[#0B0D12] hover:text-[#2563EB] transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>Explore Website Packages</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/ai-receptionist"
                      className="text-[13px] font-semibold text-[#525866] hover:text-[#0B0D12] transition-colors"
                    >
                      AI Receptionist Service
                    </Link>
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal3D>

            {/* Pathway 02 — Custom AI & Software Clients */}
            <Reveal3D delay={0.1} className="h-full">
              <Tilt3DCard maxTilt={3} className="rounded-3xl">
                <div className="bg-white rounded-3xl border border-black/[0.07] shadow-subtle hover:shadow-editorial transition-all p-7 sm:p-9 flex flex-col justify-between gap-7 h-full">
                  <div>
                    <div className="flex items-baseline justify-between gap-4 mb-4">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                        Pathway 02 — Custom AI &amp; Software Clients
                      </span>
                      <span className="text-[32px] font-extrabold text-black/[0.08] leading-none select-none">
                        02
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-[28px] font-extrabold text-[#0B0D12] tracking-[-0.03em] leading-[1.14] mb-3">
                      Turn operational bottlenecks or product ideas into working software.
                    </h2>

                    <p className="text-sm text-[#525866] leading-relaxed mb-6">
                      Full-stack SaaS platforms, intelligent agents, client portals, and document systems engineered around your exact business rules.
                    </p>

                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8A909E]">
                          Tailored Engineering Scope
                        </span>
                        <button
                          type="button"
                          onClick={() => setActivePathway2Demo("custom-saas")}
                          className="font-mono text-[11px] font-semibold text-[#2563EB] hover:text-[#0B0D12] inline-flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <span>Click to view 3D demo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {[
                          { slug: "custom-saas", label: "Custom SaaS" },
                          { slug: "ai-agents", label: "AI Agents" },
                          { slug: "dashboards-portals", label: "Dashboards" },
                          { slug: "api-document-systems", label: "API Integrations" },
                        ].map((sol) => (
                          <button
                            key={sol.slug}
                            type="button"
                            onClick={() => setActivePathway2Demo(sol.slug)}
                            className="group bg-[#F5F6F8] hover:bg-[#0B0D12] border border-black/[0.06] hover:border-[#0B0D12] rounded-xl px-4 py-2.5 flex items-center justify-between text-[13px] font-semibold text-[#0B0D12] hover:text-white transition-colors cursor-pointer"
                          >
                            <span className="whitespace-nowrap">{sol.label}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#8A909E] group-hover:text-white transition-colors flex-shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-black/[0.06] flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() => openConsultationModal("Custom Software / SaaS")}
                      className="text-[13px] font-bold text-[#0B0D12] hover:text-[#2563EB] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Discuss Your Project</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <Link
                      href="/our-products"
                      className="text-[13px] font-semibold text-[#525866] hover:text-[#0B0D12] transition-colors"
                    >
                      View Owned Products
                    </Link>
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal3D>
          </div>
        </div>
      </section>

      {/* Interactive 3D Sector Sample Webpage Modal */}
      <SectorDemoModal
        sectorSlug={activeSectorDemo}
        onClose={() => setActiveSectorDemo(null)}
      />

      {/* Interactive 3D Custom AI & Software Workflow Modal */}
      <Pathway2SolutionModal
        solutionSlug={activePathway2Demo}
        onClose={() => setActivePathway2Demo(null)}
      />
    </>
  );
}
