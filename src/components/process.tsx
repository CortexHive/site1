"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { openConsultationModal } from "./consultation-modal";
import AppleParallaxStage from "./apple-parallax-stage";
import { Reveal3D } from "./motion-primitives";

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover",
    subtitle: "Understand your business & goals",
    details:
      "We listen to how your business operates, what your customers need, and where practical technology makes the biggest difference.",
  },
  {
    number: "02",
    title: "Plan",
    subtitle: "Clear scope, timeline & fixed pricing",
    details:
      "You receive a clear written scope, fixed price or milestone breakdown, and realistic timeline before any work starts.",
  },
  {
    number: "03",
    title: "Build",
    subtitle: "Design, engineer & test cleanly",
    details:
      "We design, engineer, and test across desktop and mobile devices, sharing real progress for calm, structured review.",
  },
  {
    number: "04",
    title: "Launch",
    subtitle: "Deploy live & hand over ownership",
    details:
      "We deploy live, verify every form, WhatsApp link, and integration, and hand over full ownership of your domain and code.",
  },
];

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);
  const current = PROCESS_STEPS[activeStep] || PROCESS_STEPS[0];

  return (
    <section
      id="how-it-works"
      className="py-14 sm:py-20 bg-white border-b border-black/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal3D className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 mb-8 border-b border-black/[0.06]">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
              <span className="w-5 h-[1.5px] bg-[#2563EB]" />
              <span>How We Work</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B0D12] tracking-[-0.035em] leading-[1.06]">
              Four deliberate steps from{" "}
              <span className="text-[#2563EB]">brief to launch.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-[15.5px] text-[#525866] leading-relaxed">
              From your initial consultation to going live, every milestone is clear, documented, and communicated directly with our UK team.
            </p>
          </div>
        </Reveal3D>

        {/* Framed 3D Progression Bento Container */}
        <div className="rounded-3xl bg-[#F6F8FC] border border-black/[0.07] p-4 sm:p-6 space-y-5">
          <div className="rounded-2xl bg-white border border-black/[0.06] overflow-hidden shadow-subtle">
            <AppleParallaxStage
              src="/awwwards/process-3d.webp"
              alt="Four ascending frosted glass and brushed titanium prisms linked by a sapphire glass ribbon representing Discover, Plan, Build, Launch"
              aspectClass="aspect-[16/9] sm:aspect-[24/9]"
              callouts={[
                {
                  label: `STEP ${current.number}`,
                  value: `${current.title} — ${current.subtitle}`,
                  position: "top-left",
                },
                {
                  label: "HANDOVER",
                  value: "100% Client-Owned Delivery",
                  position: "bottom-right",
                },
              ]}
            />
          </div>

          {/* Interactive 4-Column Step Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {PROCESS_STEPS.map((step, idx) => {
            const isSelected = activeStep === idx;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`text-left rounded-2xl p-6 border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#F5F6F8] border-black/[0.14] shadow-subtle"
                    : "bg-white border-black/[0.06] hover:bg-[#F5F6F8]/60 hover:border-black/[0.1]"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`font-mono text-xs font-bold px-2.5 py-1 rounded-full transition-colors ${
                      isSelected
                        ? "bg-[#0B0D12] text-white"
                        : "bg-[#F5F6F8] text-[#525866]"
                    }`}
                  >
                    {step.number}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isSelected ? "bg-[#2563EB]" : "bg-black/10"
                    }`}
                  />
                </div>
                <h3 className="text-lg font-bold text-[#0B0D12] mb-1">
                  {step.title}
                </h3>
                <p className="font-mono text-[10.5px] font-semibold text-[#2563EB] mb-2.5">
                  {step.subtitle}
                </p>
                <p className="text-xs sm:text-[13.5px] text-[#525866] leading-relaxed">
                  {step.details}
                </p>
              </button>
            );
          })}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-black/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-[#525866]">
            Ready to start Step 01 with a free, no-obligation 15-minute consultation?
          </p>
          <button
            type="button"
            onClick={() => openConsultationModal()}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0B0D12] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-semibold shadow-subtle transition-colors cursor-pointer"
          >
            <span>Book a Free Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
