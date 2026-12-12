"use client";

import Link from "next/link";
import { ArrowRight, MessageSquare, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { openConsultationModal } from "./consultation-modal";
import { Reveal3D } from "./motion-primitives";

export default function FinalCta() {
  return (
    <section className="py-12 sm:py-16 bg-white border-b border-black/[0.07]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal3D>
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#0B0D12] via-[#131824] to-[#0B0D12] border border-white/10 p-7 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-editorial">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.22)_0%,rgba(59,130,246,0.16)_45%,transparent_72%)]"
            />
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#60A5FA] block">
              Start a Conversation
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-[-0.03em] leading-[1.08]">
              Have an Idea? Let&apos;s Build{" "}
              <span className="text-[#60A5FA]">Something That Works.</span>
            </h2>
            <p className="text-sm sm:text-base lg:text-[17px] text-blue-100/80 leading-relaxed max-w-2xl">
              Whether you want a small business website, an AI receptionist to handle incoming calls or a custom software platform, let&apos;s discuss your requirements.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => openConsultationModal()}
              className="w-full px-6 py-4 rounded-full bg-white hover:bg-[#2563EB] text-[#0B0D12] hover:text-white font-bold text-xs sm:text-sm inline-flex items-center justify-between transition-colors cursor-pointer shadow-subtle"
            >
              <span>Request a Free Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <Link
              href="/pricing"
              className="w-full px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-between transition-colors"
            >
              <span>Explore Packages</span>
              <ArrowRight className="w-4 h-4 text-[#60A5FA]" />
            </Link>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href={SITE_CONFIG.getWhatsAppLink("consultation")}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-xl bg-[#3B82F6]/20 hover:bg-[#3B82F6]/30 border border-[#3B82F6]/35 text-[#BFDBFE] font-semibold text-xs inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#60A5FA]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-xs inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#60A5FA]" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>
          </div>
        </Reveal3D>
      </div>
    </section>
  );
}
