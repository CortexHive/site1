"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal3D, Tilt3DCard } from "./motion-primitives";

const PRINCIPLES = [
  {
    num: "01",
    title: "Built Around Business Operations",
    desc: "We listen to how your business works first and recommend practical technology that supports enquiries, efficiency, and growth.",
  },
  {
    num: "02",
    title: "Modern Full-Stack Engineering",
    desc: "Engineered on dependable modern frameworks (Next.js, React, TypeScript, and PostgreSQL) designed for speed, security, and longevity.",
  },
  {
    num: "03",
    title: "Practical AI Integration",
    desc: "We apply AI where it delivers tangible value — answering calls, qualifying leads, processing documents, and reducing manual admin.",
  },
  {
    num: "04",
    title: "Written Scope & Full Ownership",
    desc: "Transparent starting prices for website packages and written milestone specifications for custom software — you own your domain and code.",
  },
  {
    num: "05",
    title: "Responsive Across Every Device",
    desc: "Every website, voice interface, dashboard, and application is intentionally crafted for phones, tablets, and desktop displays.",
  },
  {
    num: "06",
    title: "Direct UK Communication",
    desc: "Speak directly with our team via WhatsApp, telephone, or email with responses within 24 hours and optional support — zero lock-in.",
  },
];

export default function About() {
  return (
    <section
      id="why-cortexhive"
      className="py-14 sm:py-16 bg-[#F5F6F8] border-b border-black/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal3D className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 mb-8 border-b border-black/[0.07]">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
              <span className="w-6 h-[2px] bg-[#0B0D12]" />
              <span>Why CortexHive</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0B0D12] tracking-[-0.03em] leading-[1.08]">
              Engineering precision.{" "}
              <span className="text-[#2563EB]">Commercial clarity.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-[15px] text-[#525866] leading-relaxed">
              We combine accessible website packages for UK small businesses with full-stack AI and software engineering — backed by real products we build and operate.
            </p>
          </div>
        </Reveal3D>

        {/* Elevated 3D Tilt Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-9">
          {PRINCIPLES.map((item, idx) => (
            <Reveal3D key={item.num} delay={idx * 0.05} className="h-full">
              <Tilt3DCard maxTilt={4} className="rounded-2xl">
                <div className="h-full bg-white rounded-2xl border border-black/[0.07] hover:border-black/[0.12] p-6 sm:p-7 shadow-subtle hover:shadow-editorial transition-all space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#F5F6F8] text-[#2563EB]">
                      {item.num}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0B0D12]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0B0D12]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#525866] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>

        {/* Bottom Links Bar */}
        <div className="pt-8 border-t border-black/[0.07] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-[#525866] max-w-2xl">
            Want to learn more about how CortexHive operates, or read our practical guides for UK businesses?
          </p>
          <div className="flex flex-wrap items-center gap-7 flex-shrink-0">
            <Link
              href="/guides"
              className="text-xs sm:text-sm font-bold text-[#2563EB] hover:text-[#2563EB] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>UK Business Guides</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#525866] hover:text-[#0B0D12] transition-colors"
            >
              <span>About CortexHive</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
