"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal3D, Tilt3DCard } from "./motion-primitives";

function PhoneSvg() {
  return (
    <svg viewBox="0 0 320 190" className="h-full w-full" role="img" aria-label="AI receptionist answering a call">
      <defs><linearGradient id="vs-a" x1="0" x2="1"><stop offset="0" stopColor="#2563EB"/><stop offset="1" stopColor="#06B6D4"/></linearGradient></defs>
      <rect x="118" y="18" width="84" height="154" rx="20" fill="#0B0D12"/>
      <rect x="126" y="30" width="68" height="130" rx="13" fill="#EFF6FF"/>
      <circle cx="160" cy="66" r="20" fill="url(#vs-a)"/>
      <path d="M151 66c0-6 4-10 9-10s9 4 9 10-4 10-9 10-9-4-9-10Z" fill="#fff"/>
      {[0,1,2,3,4].map(i=><rect key={i} className="svg-wave" style={{animationDelay:`${i*0.12}s`}} x={138+i*11} y={104-(i%3)*7} width="6" height={22+(i%3)*14} rx="3" fill="url(#vs-a)"/>)}
      <path className="svg-dash" d="M52 58C82 34 104 42 120 60M268 58c-30-24-52-16-68 2M44 132c28 20 52 16 74-4M276 132c-28 20-52 16-74-4" fill="none" stroke="#22D3EE" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="48" cy="58" r="9" fill="#F59E0B"/><circle cx="272" cy="58" r="9" fill="#22C55E"/><circle cx="42" cy="134" r="7" fill="#2563EB"/><circle cx="278" cy="134" r="7" fill="#F59E0B"/>
      <rect x="18" y="78" width="74" height="28" rx="14" fill="#fff" stroke="#DBEAFE"/><text x="55" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8">24/7</text>
      <rect x="228" y="78" width="74" height="28" rx="14" fill="#fff" stroke="#BBF7D0"/><text x="265" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803D">Booked ✓</text>
    </svg>
  );
}
function WebSvg() {
  return (
    <svg viewBox="0 0 320 190" className="h-full w-full" role="img" aria-label="Website design">
      <defs><linearGradient id="vs-b" x1="0" x2="1"><stop offset="0" stopColor="#F59E0B"/><stop offset="1" stopColor="#06B6D4"/></linearGradient></defs>
      <g transform="rotate(-3 160 95)"><rect x="48" y="28" width="224" height="140" rx="18" fill="#fff" stroke="#DBEAFE" strokeWidth="2"/><rect x="48" y="28" width="224" height="34" rx="18" fill="#EFF6FF"/><circle cx="68" cy="45" r="5" fill="#F87171"/><circle cx="86" cy="45" r="5" fill="#FBBF24"/><circle cx="104" cy="45" r="5" fill="#34D399"/><rect x="132" y="38" width="112" height="14" rx="7" fill="#fff"/><rect x="68" y="80" width="112" height="16" rx="8" fill="#0B0D12"/><rect x="68" y="106" width="82" height="10" rx="5" fill="#CBD5E1"/><rect x="68" y="128" width="76" height="26" rx="13" fill="url(#vs-b)"/><rect x="196" y="78" width="56" height="76" rx="14" fill="url(#vs-b)" opacity=".9"/><path d="M210 132l14-28 12 18 8-10v20z" fill="#fff"/></g>
      <circle className="svg-float" cx="42" cy="42" r="10" fill="#F59E0B"/><path className="svg-float" d="M282 34l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="#06B6D4"/>
    </svg>
  );
}
function SoftwareSvg() {
  return (
    <svg viewBox="0 0 320 190" className="h-full w-full" role="img" aria-label="Custom software and AI agents">
      <defs><linearGradient id="vs-c" x1="0" x2="1"><stop offset="0" stopColor="#7C3AED"/><stop offset="1" stopColor="#06B6D4"/></linearGradient></defs>
      <path className="svg-dash" d="M160 95L62 48M160 95l98-47M160 95l-92 52M160 95l92 52M62 48h196M68 147h184" stroke="#A5B4FC" strokeWidth="3" strokeLinecap="round"/>
      <polygon points="160,42 206,69 206,122 160,149 114,122 114,69" fill="url(#vs-c)"/>
      <polygon points="160,62 188,79 188,112 160,129 132,112 132,79" fill="#fff" opacity=".92"/>
      <circle cx="160" cy="95" r="15" fill="url(#vs-c)"/><path d="M152 95l6 6 11-12" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round"/>
      {[[62,48,"#F59E0B"],[258,48,"#22C55E"],[68,147,"#2563EB"],[252,147,"#EC4899"]].map(([x,y,c],i)=><g key={i}><circle cx={x as number} cy={y as number} r="24" fill="#fff" stroke="#E0E7FF" strokeWidth="2"/><circle cx={x as number} cy={y as number} r="9" fill={c as string}/></g>)}
    </svg>
  );
}

const CARDS = [
  { svg: <PhoneSvg/>, tag: "AI Receptionist", title: "Every call answered.", line: "Details sent to WhatsApp. Setup from £499.", href: "/ai-receptionist", cta: "Hear it live", bg: "from-sky-50 to-cyan-50" },
  { svg: <WebSvg/>, tag: "Websites", title: "Look established. Win work.", line: "Fast, mobile-first sites from £99.", href: "/website-design", cta: "See packages", bg: "from-amber-50 to-sky-50" },
  { svg: <SoftwareSvg/>, tag: "AI & Software", title: "Built around your business.", line: "Agents, portals and automation that save hours.", href: "/services", cta: "Explore", bg: "from-violet-50 to-cyan-50" },
];

export default function VisualServices() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-3xl font-extrabold tracking-[-0.04em] text-[#0B0D12] sm:text-5xl">Pick your growth engine.</h2>
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">No jargon · UK team</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {CARDS.map((c, i) => (
            <Reveal3D key={c.tag} delay={i * 0.06} className="h-full">
              <Tilt3DCard maxTilt={4} className="h-full rounded-[28px]">
                <Link href={c.href} className={`group flex h-full flex-col overflow-hidden rounded-[28px] border border-blue-100 bg-gradient-to-br ${c.bg} shadow-subtle transition hover:shadow-editorial`}>
                  <div className="h-48 p-4">{c.svg}</div>
                  <div className="flex flex-1 flex-col bg-white/85 p-6 backdrop-blur">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">{c.tag}</p>
                    <h3 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-[#0B0D12]">{c.title}</h3>
                    <p className="mt-2 text-sm text-[#525866]">{c.line}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#0B0D12]">{c.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1"/></span>
                  </div>
                </Link>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>
      </div>
    </section>
  );
}
