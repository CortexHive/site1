"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  PhoneCall,
  Play,
  Sparkles,
} from "lucide-react";
import { openConsultationModal } from "./consultation-modal";
import SectorDemoModal from "./sector-demo-modal";
import Pathway2SolutionModal from "./pathway2-solution-modal";
import AiReceptionistDemo from "./ai-receptionist-demo";
import { CinematicMarquee, Reveal3D, Tilt3DCard } from "./motion-primitives";

const TRADES = [
  "Plumbers",
  "Builders",
  "Electricians",
  "Window Cleaners",
  "Cleaning Companies",
  "Salons",
  "Dental Practices",
];

export default function Hero() {
  const [activeSectorDemo, setActiveSectorDemo] = useState<string | null>(null);
  const [activePathway2Demo, setActivePathway2Demo] = useState<string | null>(null);

  return (
    <>
      {/* HERO — bright, high-energy, demo front and centre */}
      <section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-b from-sky-50 via-white to-cyan-50/60 pt-24 pb-12 sm:pt-28 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.35)_0%,rgba(37,99,235,0.14)_45%,transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-32 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.28)_0%,rgba(37,99,235,0.10)_50%,transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(37,99,235,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,99,235,0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6 lg:col-span-5"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] shadow-sm backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2563EB]" />
                </span>
                24/7 British AI Receptionists
              </span>

              <h1 className="text-[42px] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#0B0D12] sm:text-[56px] lg:text-[62px]">
                Never miss a job because you{" "}
                <span className="gradient-text-animated bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#2563EB] bg-clip-text text-transparent">
                  missed a call
                </span>
                .
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
                Our AI receptionist answers your phone while you work, takes the
                details, and sends the job straight to your WhatsApp. Websites
                from £99 too.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#demo"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-7 py-4 text-sm font-bold text-white shadow-[0_16px_36px_-12px_rgba(37,99,235,0.65)] transition-transform hover:scale-[1.03] active:scale-95"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Hear it answer a call
                </a>
                <button
                  type="button"
                  onClick={() => openConsultationModal("AI Receptionist")}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-blue-200 bg-white/90 px-7 py-4 text-sm font-bold text-[#0B0D12] shadow-sm backdrop-blur transition-all hover:border-[#2563EB]/50 hover:text-[#2563EB]"
                >
                  <PhoneCall className="h-4 w-4 text-[#2563EB]" />
                  Get my AI receptionist
                </button>
              </div>

              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-semibold text-[#334155]">
                {["Answers on your existing number", "WhatsApp summary in seconds", "UK team, fast replies"].map(
                  (item) => (
                    <li key={item} className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-[#06B6D4]" />
                      {item}
                    </li>
                  )
                )}
              </ul>

              <div className="flex flex-wrap gap-2 pt-1">
                {TRADES.map((trade) => (
                  <span
                    key={trade}
                    className="rounded-full border border-blue-100 bg-white/70 px-3 py-1 text-xs font-semibold text-[#475569] backdrop-blur"
                  >
                    {trade}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              id="demo"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="scroll-mt-28 lg:col-span-7"
            >
              <div className="rounded-[28px] bg-gradient-to-br from-[#2563EB]/25 via-cyan-300/25 to-[#06B6D4]/25 p-[1.5px] shadow-[0_36px_80px_-32px_rgba(37,99,235,0.45)]">
                <div className="rounded-[27px] bg-white/85 p-2 backdrop-blur-xl sm:p-3">
                  <div className="flex items-center justify-between px-3 pb-2 pt-1">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                      <Sparkles className="h-3.5 w-3.5" />
                      Live demo — press play
                    </span>
                    <span className="hidden font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B] sm:inline">
                      Plumbing · Cleaning · Appointments
                    </span>
                  </div>
                  <AiReceptionistDemo />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <CinematicMarquee />

      {/* TWO PATHWAYS */}
      <section className="border-b border-black/[0.06] bg-[#F5F6F8] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Reveal3D delay={0.04} className="h-full">
              <Tilt3DCard maxTilt={3} className="rounded-3xl">
                <div className="flex h-full flex-col justify-between gap-7 rounded-3xl border border-black/[0.07] bg-white p-7 shadow-subtle transition-all hover:shadow-editorial sm:p-9">
                  <div>
                    <div className="mb-4 flex items-baseline justify-between gap-4">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                        For Trades &amp; Small Businesses
                      </span>
                      <span className="select-none text-[32px] font-extrabold leading-none text-blue-100">01</span>
                    </div>
                    <h2 className="mb-3 text-2xl font-extrabold leading-[1.14] tracking-[-0.03em] text-[#0B0D12] sm:text-[28px]">
                      Get online, answer every call, win more local work.
                    </h2>
                    <p className="mb-6 text-sm leading-relaxed text-[#525866]">
                      Websites from £99 and a 24/7 AI receptionist — no agency jargon.
                    </p>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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
                          className="group flex cursor-pointer items-center justify-between rounded-xl border border-black/[0.06] bg-[#F5F6F8] px-4 py-2.5 text-[13px] font-semibold text-[#0B0D12] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                        >
                          <span className="whitespace-nowrap">{sector.label}</span>
                          <ArrowRight className="h-3.5 w-3.5 flex-shrink-0 text-[#8A909E] transition-colors group-hover:text-white" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-6 border-t border-black/[0.06] pt-5">
                    <Link href="/pricing" className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#0B0D12] transition-colors hover:text-[#2563EB]">
                      Website Packages <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link href="/ai-receptionist" className="text-[13px] font-semibold text-[#525866] transition-colors hover:text-[#0B0D12]">
                      AI Receptionist
                    </Link>
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal3D>

            <Reveal3D delay={0.1} className="h-full">
              <Tilt3DCard maxTilt={3} className="rounded-3xl">
                <div className="flex h-full flex-col justify-between gap-7 rounded-3xl border border-black/[0.07] bg-white p-7 shadow-subtle transition-all hover:shadow-editorial sm:p-9">
                  <div>
                    <div className="mb-4 flex items-baseline justify-between gap-4">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                        Custom AI &amp; Software
                      </span>
                      <span className="select-none text-[32px] font-extrabold leading-none text-blue-100">02</span>
                    </div>
                    <h2 className="mb-3 text-2xl font-extrabold leading-[1.14] tracking-[-0.03em] text-[#0B0D12] sm:text-[28px]">
                      Turn bottlenecks and ideas into working software.
                    </h2>
                    <p className="mb-6 text-sm leading-relaxed text-[#525866]">
                      SaaS platforms, AI agents and client portals built around your rules.
                    </p>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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
                          className="group flex cursor-pointer items-center justify-between rounded-xl border border-black/[0.06] bg-[#F5F6F8] px-4 py-2.5 text-[13px] font-semibold text-[#0B0D12] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                        >
                          <span className="whitespace-nowrap">{sol.label}</span>
                          <ArrowRight className="h-3.5 w-3.5 flex-shrink-0 text-[#8A909E] transition-colors group-hover:text-white" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-6 border-t border-black/[0.06] pt-5">
                    <button
                      type="button"
                      onClick={() => openConsultationModal("Custom Software / SaaS")}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-bold text-[#0B0D12] transition-colors hover:text-[#2563EB]"
                    >
                      Discuss Your Project <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <Link href="/our-products" className="text-[13px] font-semibold text-[#525866] transition-colors hover:text-[#0B0D12]">
                      Our Products
                    </Link>
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal3D>
          </div>
        </div>
      </section>

      <SectorDemoModal sectorSlug={activeSectorDemo} onClose={() => setActiveSectorDemo(null)} />
      <Pathway2SolutionModal solutionSlug={activePathway2Demo} onClose={() => setActivePathway2Demo(null)} />
    </>
  );
}
