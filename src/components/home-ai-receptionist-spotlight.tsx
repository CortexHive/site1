"use client";

import Link from "next/link";
import {
  ArrowRight,
  MessageSquare,
  PhoneCall,
  ClipboardList,
  Send,
  PhoneMissed,
  BadgeCheck,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { Reveal3D } from "./motion-primitives";

const STEPS = [
  {
    icon: PhoneCall,
    title: "Answers on your number",
    text: "Busy, on site or after hours — in clear British English.",
  },
  {
    icon: ClipboardList,
    title: "Takes the job details",
    text: "Name, postcode, callback number and how urgent it is.",
  },
  {
    icon: Send,
    title: "Sends it to you in seconds",
    text: "A tidy summary lands on your WhatsApp or email.",
  },
];

export default function HomeAiReceptionistSpotlight() {
  return (
    <section id="ai-receptionist" className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-b from-white via-sky-50/70 to-white py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.25)_0%,transparent_70%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal3D className="mx-auto max-w-3xl space-y-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            AI Receptionist
          </span>
          <h2 className="text-3xl font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0B0D12] sm:text-4xl lg:text-[46px]">
            The call you miss is the job{" "}
            <span className="gradient-text-animated bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#2563EB] bg-clip-text text-transparent">
              someone else gets.
            </span>
          </h2>
          <p className="text-sm leading-relaxed text-[#525866] sm:text-base">
            On site, driving or with a customer — an unanswered call usually goes
            straight to the next company on Google. Ours gets answered, every time.
          </p>
        </Reveal3D>

        {/* Before / after */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
          <Reveal3D>
            <div className="h-full rounded-3xl border border-red-100 bg-white/80 p-6 backdrop-blur">
              <div className="mb-3 inline-flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-red-500">
                <PhoneMissed className="h-4 w-4" /> Without CortexHive
              </div>
              <p className="text-lg font-bold text-[#0B0D12]">Phone rings out. Caller moves on.</p>
              <p className="mt-1.5 text-sm text-[#64748B]">No message, no number, no job.</p>
            </div>
          </Reveal3D>
          <Reveal3D delay={0.08}>
            <div className="h-full rounded-3xl bg-gradient-to-br from-[#2563EB] to-[#06B6D4] p-[1.5px] shadow-[0_24px_50px_-24px_rgba(37,99,235,0.6)]">
              <div className="h-full rounded-[23px] bg-white p-6">
                <div className="mb-3 inline-flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                  <BadgeCheck className="h-4 w-4" /> With CortexHive
                </div>
                <p className="text-lg font-bold text-[#0B0D12]">Answered in seconds. Job logged.</p>
                <p className="mt-1.5 text-sm text-[#64748B]">Summary on your WhatsApp before you put your tools down.</p>
              </div>
            </div>
          </Reveal3D>
        </div>

        {/* 3 steps */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {STEPS.map((step, idx) => (
            <Reveal3D key={step.title} delay={idx * 0.07}>
              <div className="group h-full rounded-3xl border border-blue-100 bg-white/85 p-6 shadow-sm backdrop-blur transition-all hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(37,99,235,0.45)]">
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-white shadow-[0_12px_24px_-10px_rgba(37,99,235,0.7)]">
                    <step.icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-bold text-blue-200">0{idx + 1}</span>
                </div>
                <h3 className="text-lg font-extrabold tracking-tight text-[#0B0D12]">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">{step.text}</p>
              </div>
            </Reveal3D>
          ))}
        </div>

        {/* Pricing placeholder — owner to set the setup price before launch */}
        <Reveal3D className="mx-auto mt-6 max-w-4xl">
          <div className="flex flex-col items-center gap-5 rounded-3xl border border-blue-100 bg-white/90 p-6 text-center shadow-sm backdrop-blur sm:p-8">
            <p className="text-xl font-extrabold tracking-tight text-[#0B0D12] sm:text-2xl">
              Setup from{" "}
              <span className="gradient-text-animated bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#2563EB] bg-clip-text text-transparent">
                [SETUP PRICE]
              </span>
            </p>
            <p className="-mt-2 max-w-2xl text-sm leading-relaxed text-[#64748B]">
              One-off setup, quoted upfront around your call workflow. Ongoing
              telephony and AI usage is charged by volume and agreed clearly before
              we start — no surprises, no retainers.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/ai-receptionist"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-7 py-3.5 text-sm font-bold text-white shadow-[0_16px_36px_-12px_rgba(37,99,235,0.65)] transition-transform hover:scale-[1.03] active:scale-95"
              >
                Get my AI receptionist <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE_CONFIG.getWhatsAppLink("ai-receptionist")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-white px-6 py-3.5 text-sm font-bold text-[#0B0D12] transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB]"
              >
                <MessageSquare className="h-4 w-4 text-[#2563EB]" /> WhatsApp our team
              </a>
            </div>
          </div>
        </Reveal3D>
      </div>
    </section>
  );
}
