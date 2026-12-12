"use client";

import Link from "next/link";
import { ArrowRight, MessageSquare, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import AiReceptionistDemo from "./ai-receptionist-demo";
import { Reveal3D } from "./motion-primitives";

const CAPABILITIES = [
  "Answers calls on your existing UK number when busy or after hours",
  "Collects caller name, postcode, callback number & job urgency",
  "Trained specifically on your services, areas covered & pricing rules",
  "Sends a structured summary to your WhatsApp or email within seconds",
];

export default function HomeAiReceptionistSpotlight() {
  return (
    <section
      id="ai-receptionist"
      className="py-14 sm:py-18 bg-[#F5F6F8] border-b border-black/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 5 Columns: Crisp Modern Copy & Structured Capability Cards */}
          <Reveal3D className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.07] font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
              <span>AI Receptionist Service</span>
            </div>

            <div className="space-y-3.5">
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0B0D12] tracking-[-0.035em] leading-[1.06]">
                Never miss another{" "}
                <span className="text-[#2563EB]">customer call.</span>
              </h2>
              <p className="text-sm sm:text-[15.5px] text-[#525866] leading-[1.62]">
                When you are on site, driving, or with a client, an unanswered phone call usually goes straight to the next company on Google. Our AI receptionist answers politely in clear British English and logs the enquiry for you.
              </p>
            </div>

            {/* Clean Elevated Capability List */}
            <div className="space-y-2.5">
              {CAPABILITIES.map((cap, idx) => (
                <div
                  key={cap}
                  className="flex items-start gap-3 p-3 rounded-2xl bg-white border border-black/[0.06] shadow-2xs text-xs sm:text-[13.5px] text-[#0B0D12]"
                >
                  <span className="w-6 h-6 rounded-lg bg-[#EFF6FF] text-[#2563EB] font-mono text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="font-medium leading-snug">{cap}</span>
                </div>
              ))}
            </div>

            {/* Ongoing Usage Costs Disclosure */}
            <div className="p-4 rounded-2xl bg-white/80 border border-black/[0.07] text-xs text-[#525866] leading-relaxed flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#2563EB] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#0B0D12]">Transparent Setup &amp; Usage:</strong>{" "}
                Configuration is quoted upfront around your call workflow. Ongoing telephony and AI voice usage charges apply separately by volume and are agreed clearly before setup.
              </div>
            </div>

            {/* Pill CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Link
                href="/ai-receptionist"
                className="px-6 py-3.5 rounded-full bg-[#0B0D12] hover:bg-[#1D4ED8] text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-subtle transition-colors"
              >
                <span>Enquire About AI Receptionist</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={SITE_CONFIG.getWhatsAppLink("ai-receptionist")}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-full bg-white hover:bg-[#EFF6FF] border border-black/[0.1] text-[#0B0D12] font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-[#2563EB]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </Reveal3D>

          {/* Right 7 Columns: Flagship UK Call Handling Voice Console */}
          <Reveal3D delay={0.08} className="lg:col-span-7">
            <AiReceptionistDemo />
          </Reveal3D>
        </div>
      </div>
    </section>
  );
}
