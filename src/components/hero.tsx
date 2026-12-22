"use client";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, PhoneCall, Sparkles } from "lucide-react";
import { openConsultationModal } from "./consultation-modal";
import AiReceptionistDemo from "./ai-receptionist-demo";
import { CinematicMarquee } from "./motion-primitives";
import { SITE_CONFIG } from "@/lib/config";

function HeroSvg() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full opacity-90">
      <defs>
        <linearGradient id="hero-g" x1="0" x2="1"><stop offset="0" stopColor="#2563EB"/><stop offset=".55" stopColor="#06B6D4"/><stop offset="1" stopColor="#F59E0B"/></linearGradient>
        <radialGradient id="hero-r"><stop offset="0" stopColor="#BAE6FD" stopOpacity=".8"/><stop offset="1" stopColor="#BAE6FD" stopOpacity="0"/></radialGradient>
      </defs>
      <circle cx="1030" cy="70" r="330" fill="url(#hero-r)"/><circle cx="90" cy="520" r="300" fill="url(#hero-r)"/>
      <g fill="none" stroke="url(#hero-g)" strokeWidth="2" opacity=".28">
        <polygon points="1060,60 1130,100 1130,180 1060,220 990,180 990,100"/>
        <polygon points="1060,105 1092,124 1092,160 1060,179 1028,160 1028,124"/>
        <polygon points="120,360 180,395 180,465 120,500 60,465 60,395"/>
        <path className="svg-dash" d="M-20 470C220 380 360 520 610 430S1010 300 1240 390"/>
        <path className="svg-dash" d="M-20 110C240 190 420 40 690 120S1040 230 1240 130"/>
      </g>
      {[0,1,2,3,4,5,6].map(i=><rect key={i} className="svg-wave" style={{animationDelay:`${i*0.1}s`}} x={52+i*16} y={150-(i%3)*12} width="8" height={34+(i%3)*24} rx="4" fill="url(#hero-g)" opacity=".55"/>)}
      <circle className="svg-float" cx="930" cy="470" r="10" fill="#F59E0B"/><circle className="svg-float" cx="250" cy="80" r="7" fill="#06B6D4"/>
      <path className="svg-float" d="M820 70l6 15 15 6-15 6-6 15-6-15-15-6 15-6z" fill="#F59E0B" opacity=".8"/>
    </svg>
  );
}

export default function Hero() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-b from-sky-50 via-white to-cyan-50/70 pt-24 pb-12 sm:pt-28 sm:pb-16">
        <HeroSvg />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.5}} className="space-y-6 lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/85 px-3.5 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2563EB] shadow-sm">
                <span className="relative flex h-2 w-2"><span className="absolute h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75"/><span className="relative h-2 w-2 rounded-full bg-[#2563EB]"/></span>
                Websites · AI Receptionists · Software
              </span>
              <h1 className="text-[44px] font-extrabold leading-[0.98] tracking-[-0.045em] text-[#0B0D12] sm:text-[64px] lg:text-[70px]">
                Never miss a job because you <span className="gradient-text-animated bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#F59E0B] bg-clip-text text-transparent">missed a call</span>.
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-[#4B5563]">We answer your calls, build your website and send every enquiry straight to WhatsApp.</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={()=>openConsultationModal("AI Receptionist")} className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-7 py-4 text-sm font-bold text-white shadow-[0_16px_36px_-12px_rgba(37,99,235,.65)] transition hover:scale-[1.03] active:scale-95"><PhoneCall className="h-4 w-4"/>Book free consultation</button>
                <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-200 bg-white/90 px-7 py-4 text-sm font-bold text-[#0B0D12] shadow-sm transition hover:scale-[1.03]"><MessageCircle className="h-4 w-4 text-emerald-600"/>WhatsApp</a>
              </div>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-semibold text-[#334155]">
                {["Your existing number","Websites from £99","Receptionist setup from £499"].map(x=><li key={x} className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-[#06B6D4]"/>{x}</li>)}
              </ul>
            </motion.div>
            <motion.div id="demo" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6,delay:.1}} className="scroll-mt-28 lg:col-span-7">
              <div className="rounded-[28px] bg-gradient-to-br from-[#2563EB]/30 via-cyan-300/30 to-amber-300/30 p-[1.5px] shadow-[0_36px_80px_-32px_rgba(37,99,235,.5)]">
                <div className="rounded-[27px] bg-white/90 p-2 backdrop-blur-xl sm:p-3">
                  <div className="flex items-center justify-between px-3 pb-2 pt-1">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#2563EB]"><Sparkles className="h-3.5 w-3.5"/>Live conversation — press play</span>
                    <span className="hidden font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B] sm:inline">Trades · Cleaning · Appointments</span>
                  </div>
                  <AiReceptionistDemo />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <CinematicMarquee />
    </>
  );
}
