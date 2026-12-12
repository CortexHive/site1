"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  PhoneCall,
  MessageSquare,
  CalendarCheck2,
  Globe,
  Gauge,
  Layers,
  Database,
  ShieldCheck,
  Search,
  ClipboardList,
  Code2,
  Rocket,
  Sparkles,
} from "lucide-react";

/**
 * 01 — WEBSITES & WEB APPS
 * Floating 3D-perspective desktop browser + companion iPhone + live WhatsApp enquiry card
 * sitting cleanly on pure white (#FFFFFF) with soft Apple studio depth.
 */
export function Websites3DShowcase() {
  return (
    <div
      style={{ perspective: 1400 }}
      className="relative w-full py-6 sm:py-10 px-2 sm:px-6 flex items-center justify-center overflow-hidden"
    >
      {/* Whisper-light cobalt studio halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.06)_0%,transparent_68%)]"
      />

      <div className="relative w-full max-w-[780px] mx-auto">
        {/* Main 3D-tilted Browser Window */}
        <motion.div
          initial={{ opacity: 0, y: 18, rotateX: 5, rotateY: -5 }}
          animate={{ opacity: 1, y: 0, rotateX: 3, rotateY: -4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-2xl bg-white border border-black/[0.08] shadow-[0_32px_70px_-24px_rgba(11,13,18,0.16)] overflow-hidden"
        >
          {/* Safari-style Browser Chrome */}
          <div className="px-4 py-3 bg-[#F5F6F8] border-b border-black/[0.06] flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-black/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-black/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-black/15" />
            </div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.06] text-[11px] font-mono text-[#525866]">
              <Globe className="w-3 h-3 text-[#2563EB]" />
              <span>your-uk-business.co.uk</span>
            </div>
            <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-[10px] font-mono font-semibold text-emerald-700">
              <Gauge className="w-3 h-3" />
              <span>99/100 Speed</span>
            </div>
          </div>

          {/* Real UK Business Website Preview Content */}
          <div className="p-6 sm:p-8 bg-white grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-7 space-y-3.5 text-left">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] font-mono text-[10px] font-semibold uppercase tracking-wider">
                Mobile-First UK Website
              </span>
              <h4 className="text-xl sm:text-2xl font-extrabold text-[#0B0D12] tracking-[-0.03em] leading-tight">
                Trusted Local Services.{" "}
                <span className="text-[#2563EB]">Built for Enquiries.</span>
              </h4>
              <p className="text-xs text-[#525866] leading-relaxed">
                Fast loading on 4G/5G, UK local SEO structure, clear service pages, and instant quote capture straight to WhatsApp.
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                <span className="px-4 py-2 rounded-full bg-[#0B0D12] text-white text-[11px] font-semibold">
                  Get a Free Quote →
                </span>
                <span className="px-3.5 py-2 rounded-full bg-[#F5F6F8] text-[#0B0D12] text-[11px] font-semibold">
                  From £99
                </span>
              </div>
            </div>

            {/* Clean Enquiry Conversion Growth Visual */}
            <div className="sm:col-span-5 rounded-xl bg-[#F5F6F8] border border-black/[0.06] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525866]">
                  Monthly Enquiries
                </span>
                <span className="font-mono text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  Live SEO
                </span>
              </div>
              <div className="flex items-end gap-2 h-24 pt-2">
                {[34, 48, 42, 66, 78, 96].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.55, delay: 0.12 + i * 0.07 }}
                    style={{ height: `${h}%`, transformOrigin: "bottom" }}
                    className={`flex-1 rounded-t-md ${
                      i === 5
                        ? "bg-gradient-to-t from-[#1D4ED8] to-[#3B82F6]"
                        : "bg-[#0B0D12]/12"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-[#8A909E] pt-1 border-t border-black/[0.05]">
                <span>Desktop + Mobile</span>
                <span className="text-[#0B0D12] font-semibold">0.7s Load</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Floating Companion 3D Mobile Frame (Bottom-Left) */}
        <motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
          className="hidden sm:block absolute -left-5 -bottom-5 w-44 rounded-2xl bg-white/95 backdrop-blur-xl border border-black/[0.08] shadow-[0_20px_44px_-14px_rgba(11,13,18,0.18)] p-3 text-left"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[#2563EB]">
              Mobile View
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-24 rounded-full bg-[#0B0D12]/80" />
            <div className="h-1.5 w-32 rounded-full bg-black/15" />
            <div className="mt-2.5 px-2.5 py-1.5 rounded-lg bg-[#0B0D12] text-white text-[10px] font-semibold text-center">
              Tap to Call / WhatsApp
            </div>
          </div>
        </motion.div>

        {/* Floating Live Enquiry Toast (Top-Right) */}
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          className="hidden sm:flex items-center gap-3 absolute -right-4 -top-4 px-4 py-3 rounded-2xl bg-white/95 backdrop-blur-xl border border-black/[0.08] shadow-[0_20px_44px_-14px_rgba(11,13,18,0.18)]"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 flex-shrink-0">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div className="text-left">
            <div className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-emerald-700">
              New Quote Enquiry
            </div>
            <div className="text-xs font-bold text-[#0B0D12]">
              Routed to WhatsApp &amp; Email
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/**
 * 02 — VOICE & AI RECEPTIONISTS
 * Floating titanium UK call interface with live animated voice waveform +
 * automated booking & WhatsApp lead summary cards.
 */
export function VoiceAi3DShowcase() {
  return (
    <div
      style={{ perspective: 1400 }}
      className="relative w-full py-6 sm:py-10 px-2 sm:px-6 flex items-center justify-center overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.07)_0%,transparent_68%)]"
      />

      <div className="relative w-full max-w-[760px] mx-auto grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
        {/* Left/Center: Live Incoming UK Call Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="sm:col-span-7 rounded-2xl bg-white border border-black/[0.08] shadow-[0_32px_70px_-24px_rgba(11,13,18,0.16)] p-6 text-left space-y-5"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#0B0D12] text-white flex items-center justify-center">
                <PhoneCall className="w-5 h-5 text-[#60A5FA]" />
              </div>
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2563EB]">
                  24/7 British AI Receptionist
                </div>
                <div className="text-sm font-bold text-[#0B0D12]">
                  Incoming UK Call • Answered in 0.6s
                </div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 font-mono text-[10px] font-semibold text-emerald-700">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              LIVE
            </span>
          </div>

          {/* Animated Acoustic Waveform */}
          <div className="rounded-xl bg-[#F5F6F8] border border-black/[0.06] px-4 py-5 flex items-center justify-center gap-1.5 h-24">
            {[28, 52, 74, 44, 88, 62, 95, 58, 82, 46, 70, 38, 64, 84, 50, 36].map(
              (base, idx) => (
                <motion.span
                  key={idx}
                  animate={{
                    scaleY: [0.45, 1, 0.55, 0.9, 0.45],
                  }}
                  transition={{
                    duration: 1.4 + (idx % 4) * 0.22,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: idx * 0.06,
                  }}
                  style={{ height: `${base}%` }}
                  className={`w-1.5 rounded-full ${
                    idx % 3 === 0 ? "bg-[#2563EB]" : "bg-[#0B0D12]/75"
                  }`}
                />
              )
            )}
          </div>

          {/* Natural British Transcript Preview */}
          <div className="space-y-2 text-xs">
            <div className="p-3 rounded-xl bg-[#EFF6FF] border border-blue-200/60 text-[#0B0D12]">
              <span className="font-mono text-[9.5px] font-bold uppercase text-[#2563EB] block mb-0.5">
                AI Receptionist
              </span>
              &ldquo;Good afternoon, thanks for calling. I can take your postcode and job details now so our engineer gets straight back to you.&rdquo;
            </div>
          </div>
        </motion.div>

        {/* Right: Automated Outputs (WhatsApp Summary + Calendar Booking) */}
        <div className="sm:col-span-5 space-y-4">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-2xl bg-white border border-black/[0.08] shadow-[0_20px_44px_-16px_rgba(11,13,18,0.14)] p-4 text-left space-y-2"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-[9.5px] font-semibold uppercase text-emerald-700">
                  Instant WhatsApp Lead
                </div>
                <div className="text-xs font-bold text-[#0B0D12]">
                  Boiler Repair — SW11
                </div>
              </div>
            </div>
            <p className="text-[11px] text-[#525866]">
              Caller name, UK mobile, urgency, and call summary delivered automatically.
            </p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            className="rounded-2xl bg-white border border-black/[0.08] shadow-[0_20px_44px_-16px_rgba(11,13,18,0.14)] p-4 text-left space-y-2"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#EFF6FF] border border-blue-200 flex items-center justify-center text-[#2563EB]">
                <CalendarCheck2 className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-[9.5px] font-semibold uppercase text-[#2563EB]">
                  Workflow &amp; Calendar Sync
                </div>
                <div className="text-xs font-bold text-[#0B0D12]">
                  Callback Slot Confirmed
                </div>
              </div>
            </div>
            <p className="text-[11px] text-[#525866]">
              Zero missed calls while you&apos;re on site, driving, or after hours.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/**
 * 03 — SOFTWARE & SAAS ENGINEERING
 * Clean 3D-layered SaaS analytics portal + API / Cloud DB / Auth architecture pills.
 */
export function SoftwareSaas3DShowcase() {
  return (
    <div
      style={{ perspective: 1400 }}
      className="relative w-full py-6 sm:py-10 px-2 sm:px-6 flex items-center justify-center overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.06)_0%,transparent_68%)]"
      />

      <div className="relative w-full max-w-[780px] mx-auto space-y-4">
        {/* Main SaaS Dashboard Panel */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="rounded-2xl bg-white border border-black/[0.08] shadow-[0_32px_70px_-24px_rgba(11,13,18,0.16)] overflow-hidden"
        >
          <div className="px-5 py-3.5 bg-[#0B0D12] text-white flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-blue-300">
              <Layers className="w-3.5 h-3.5" />
              <span>Custom SaaS Portal &amp; Operations Dashboard</span>
            </div>
            <span className="font-mono text-[10px] text-emerald-400">
              99.98% Uptime • API Live
            </span>
          </div>

          <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-left">
            {[
              { label: "Active Client Portals", val: "Multi-Tenant", badge: "Role-Based Auth" },
              { label: "API & Stripe Billing", val: "Automated", badge: "Webhooks Live" },
              { label: "Source Ownership", val: "100% Yours", badge: "Zero Lock-In" },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-xl bg-[#F5F6F8] border border-black/[0.06] p-4 space-y-1.5"
              >
                <div className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#8A909E]">
                  {kpi.label}
                </div>
                <div className="text-lg font-extrabold text-[#0B0D12]">{kpi.val}</div>
                <div className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#2563EB]">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{kpi.badge}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Connected Architecture Layer Strip */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Layers, title: "Next.js & React UI", sub: "Fast web & mobile portals" },
            { icon: Database, title: "Cloud Database", sub: "PostgreSQL & real-time APIs" },
            { icon: ShieldCheck, title: "Secure & Scalable", sub: "Auth, Stripe & CRM sync" },
          ].map((node, i) => {
            const Icon = node.icon;
            return (
              <motion.div
                key={node.title}
                animate={{ y: [0, i === 1 ? -4 : 4, 0] }}
                transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.25 }}
                className="rounded-2xl bg-white border border-black/[0.07] shadow-subtle p-3.5 sm:p-4 text-left flex items-start gap-3"
              >
                <div className="w-8 h-8 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#0B0D12] truncate">
                    {node.title}
                  </div>
                  <div className="text-[10.5px] text-[#525866] leading-snug mt-0.5">
                    {node.sub}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * 04 — FOUR DELIBERATE STEPS FROM BRIEF TO LAUNCH
 * Interactive 3D-layered horizontal studio pipeline synced with activeStep (0..3).
 */
const PIPELINE_VISUALS = [
  {
    num: "01",
    label: "Discover",
    deliverable: "15-Min UK Consultation",
    metric: "Goals & Workflow Mapped",
    icon: Search,
  },
  {
    num: "02",
    label: "Plan",
    deliverable: "Written Specification",
    metric: "Fixed Quote & Timeline",
    icon: ClipboardList,
  },
  {
    num: "03",
    label: "Build",
    deliverable: "Design, Code & QA",
    metric: "Desktop & Mobile Verified",
    icon: Code2,
  },
  {
    num: "04",
    label: "Launch",
    deliverable: "Go Live & Handover",
    metric: "100% Client-Owned",
    icon: Rocket,
  },
];

export function Process3DPipeline({
  activeStep,
  onSelectStep,
}: {
  activeStep: number;
  onSelectStep: (idx: number) => void;
}) {
  return (
    <div className="relative w-full py-6 sm:py-8">
      {/* Animated Connecting Progress Rail (Desktop) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-[54px] left-[10%] right-[10%] h-[2px] bg-black/[0.07] z-0"
      >
        <motion.div
          className="h-full bg-gradient-to-r from-[#0B0D12] to-[#2563EB]"
          animate={{ width: `${(activeStep / 3) * 100}%` }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PIPELINE_VISUALS.map((item, idx) => {
          const Icon = item.icon;
          const isActive = idx === activeStep;
          const isCompleted = idx < activeStep;
          return (
            <motion.button
              key={item.num}
              type="button"
              onClick={() => onSelectStep(idx)}
              animate={{
                y: isActive ? -6 : 0,
                scale: isActive ? 1.02 : 1,
              }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className={`text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                isActive
                  ? "bg-[#0B0D12] text-white border-[#0B0D12] shadow-[0_24px_50px_-18px_rgba(11,13,18,0.35)]"
                  : "bg-white text-[#0B0D12] border-black/[0.08] hover:border-black/[0.16] shadow-subtle"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-colors ${
                    isActive
                      ? "bg-[#2563EB] text-white"
                      : isCompleted
                      ? "bg-[#EFF6FF] text-[#2563EB]"
                      : "bg-[#F5F6F8] text-[#0B0D12]"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span
                  className={`font-mono text-xs font-bold ${
                    isActive ? "text-blue-300" : "text-[#8A909E]"
                  }`}
                >
                  {item.num}
                </span>
              </div>

              <div className="text-base font-extrabold mb-1">{item.label}</div>
              <div
                className={`text-xs font-semibold mb-2 ${
                  isActive ? "text-blue-200" : "text-[#2563EB]"
                }`}
              >
                {item.deliverable}
              </div>
              <div
                className={`inline-flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-1 rounded-full ${
                  isActive
                    ? "bg-white/10 text-white/90"
                    : "bg-[#F5F6F8] text-[#525866]"
                }`}
              >
                <Sparkles className="w-2.5 h-2.5" />
                <span>{item.metric}</span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
