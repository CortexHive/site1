"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import AppleParallaxStage, { ParallaxCallout } from "./apple-parallax-stage";
import { Reveal3D } from "./motion-primitives";
import { SoftwareSaas3DShowcase } from "./studio-3d-mockups";

interface DisciplineItem {
  code: string;
  shortLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  callouts: ParallaxCallout[];
  specs: string[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

const STAGE_DISCIPLINES: DisciplineItem[] = [
  {
    code: "01",
    shortLabel: "Digital Experiences",
    eyebrow: "Websites, Applications & Design Systems",
    title: "Websites & digital products crafted for clarity and genuine enquiries.",
    summary:
      "Fast, mobile-first business websites, landing pages, e-commerce storefronts, and redesigns designed with editorial restraint so local and commercial visitors turn into direct conversations.",
    image: "/awwwards/digital-3d.webp",
    imageAlt:
      "Photorealistic 3D brushed titanium desktop display and smartphone with frosted glass UI layers",
    callouts: [
      { label: "RESPONSIVE", value: "Desktop & Mobile First", position: "top-left" },
      { label: "SPEED", value: "Fast Mobile-First Builds", position: "bottom-right" },
    ],
    specs: [
      "Business Websites (From £99)",
      "Conversion Landing Pages",
      "E-Commerce & Web Apps",
      "Core Web Vitals & UK SEO",
    ],
    primaryCta: { label: "Explore Website Design", href: "/website-design" },
    secondaryCta: { label: "View Website Packages", href: "/pricing" },
  },
  {
    code: "02",
    shortLabel: "Artificial Intelligence",
    eyebrow: "Voice AI, Agents & Workflow Automation",
    title: "Practical AI systems that answer calls and cut out repetitive admin.",
    summary:
      "24/7 UK AI phone receptionists, custom business agents, document processing, and connected workflows that capture leads reliably without disrupting your team.",
    image: "/awwwards/ai-3d.webp",
    imageAlt:
      "Photorealistic 3D frosted crystal glass and brushed silver acoustic wave sculpture",
    callouts: [
      { label: "VOICE AI", value: "Polite British Answering", position: "top-left" },
      { label: "AUTOMATION", value: "WhatsApp & CRM Sync", position: "bottom-right" },
    ],
    specs: [
      "24/7 UK AI Phone Receptionist",
      "Custom Business AI Agents",
      "Document & Invoice Automation",
      "WhatsApp & CRM Lead Routing",
    ],
    primaryCta: { label: "Explore AI Receptionist", href: "/ai-receptionist" },
    secondaryCta: { label: "AI Automation Services", href: "/ai-automation" },
  },
  {
    code: "03",
    shortLabel: "Software Engineering",
    eyebrow: "Custom SaaS, Portals & API Architecture",
    title: "Scalable custom software & SaaS products engineered to last.",
    summary:
      "Multi-tenant SaaS platforms, client dashboards, white-label software, and full-stack integrations architected cleanly from MVP to enterprise scale.",
    image: "/awwwards/software-3d.webp",
    imageAlt:
      "Photorealistic 3D isometric stacked frosted glass and anodised aluminium architectural slabs",
    callouts: [
      { label: "STACK", value: "Next.js, APIs & Cloud DB", position: "top-left" },
      { label: "OWNERSHIP", value: "100% Client-Owned", position: "bottom-right" },
    ],
    specs: [
      "Custom SaaS & Startup MVPs",
      "Dashboards & Client Portals",
      "White-Label Digital Tools",
      "Stripe, Webhook & API Systems",
    ],
    primaryCta: { label: "Explore Software & SaaS", href: "/saas-development" },
    secondaryCta: { label: "White-Label Solutions", href: "/white-label-software" },
  },
];

export default function ServiceDivisions() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STAGE_DISCIPLINES[activeIdx];

  return (
    <section
      id="services"
      className="py-14 sm:py-20 bg-white border-b border-black/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Header + Minimal Apple Segmented Control */}
        <Reveal3D className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-black/[0.06]">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
              <span className="w-5 h-[1.5px] bg-[#2563EB]" />
              <span>Core Engineering Disciplines</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B0D12] tracking-[-0.035em] leading-[1.06]">
              Three disciplines, engineered to{" "}
              <span className="text-[#2563EB]">work together.</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="CortexHive Engineering Disciplines"
            className="inline-flex flex-wrap sm:flex-nowrap rounded-full bg-[#F5F6F8] border border-black/[0.06] p-1"
          >
            {STAGE_DISCIPLINES.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIdx(idx)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "bg-[#0B0D12] text-white shadow-2xs"
                      : "text-[#525866] hover:text-[#0B0D12]"
                  }`}
                >
                  <span className="font-mono mr-1.5 opacity-60">{item.code}</span>
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
        </Reveal3D>

        {/* Framed Architectural Bento Showcase */}
        <div className="rounded-3xl bg-[#F6F8FC] border border-black/[0.07] p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left 7 Columns: Content-Matched 3D Render / Interactive SaaS Showcase */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-black/[0.06] overflow-hidden shadow-subtle">
            {activeIdx === 2 ? (
              <SoftwareSaas3DShowcase />
            ) : (
              <AppleParallaxStage
                src={current.image}
                alt={current.imageAlt}
                mediaKey={current.code}
                aspectClass="aspect-[4/3]"
                callouts={current.callouts}
              />
            )}
          </div>

          {/* Right 5 Columns: Crisp Animated Spec Panel */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.code}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-7"
              >
                <div className="space-y-3.5">
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] block">
                    {current.eyebrow}
                  </span>

                  <h3 className="text-2xl sm:text-[32px] font-extrabold text-[#0B0D12] tracking-[-0.03em] leading-[1.12]">
                    {current.title}
                  </h3>

                  <p className="text-sm sm:text-[15.5px] text-[#525866] leading-relaxed">
                    {current.summary}
                  </p>
                </div>

                <div className="border-t border-black/[0.08] divide-y divide-black/[0.08]">
                  {current.specs.map((spec, sIdx) => (
                    <div
                      key={spec}
                      className="py-3 flex items-center justify-between text-xs sm:text-sm font-semibold text-[#0B0D12]"
                    >
                      <span>{spec}</span>
                      <span className="font-mono text-[11px] text-[#8A909E]">
                        0{sIdx + 1}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Link
                    href={current.primaryCta.href}
                    className="px-6 py-3.5 rounded-full bg-[#0B0D12] hover:bg-[#1D4ED8] text-white text-xs sm:text-[13px] font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>{current.primaryCta.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href={current.secondaryCta.href}
                    className="px-6 py-3.5 rounded-full bg-[#F5F6F8] hover:bg-[#ECEEF2] border border-black/[0.06] text-[#0B0D12] text-xs sm:text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>{current.secondaryCta.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#2563EB]" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Directory Link */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-black/[0.06]">
          <p className="text-xs sm:text-sm text-[#525866]">
            Explore dedicated pages for Website Design, AI Receptionists, AI Agents, SaaS, and White-Label Engineering.
          </p>
          <Link
            href="/services"
            className="text-xs sm:text-sm font-bold text-[#0B0D12] hover:text-[#2563EB] inline-flex items-center gap-1.5 transition-colors flex-shrink-0"
          >
            <span>Full Services Directory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
