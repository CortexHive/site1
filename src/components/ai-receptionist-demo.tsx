"use client";

import { useState, useEffect, useRef } from "react";
import {
  PhoneCall,
  Play,
  Square,
  Volume2,
  VolumeX,
  CheckCircle2,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import { openConsultationModal } from "./consultation-modal";

interface CallLine {
  speaker: "ai" | "caller";
  text: string;
  audioSrc: string;
}

interface DemoScenario {
  id: string;
  label: string;
  businessName: string;
  callerLabel: string;
  duration: string;
  lines: CallLine[];
  summary: {
    caller: string;
    postcode: string;
    service: string;
    urgency: string;
    action: string;
  };
}

const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: "trades",
    label: "Plumbing & Heating",
    businessName: "Example Heating & Plumbing",
    callerLabel: "Incoming UK Mobile • 07xxx xxx412",
    duration: "0:42",
    lines: [
      {
        speaker: "ai",
        text: "Good afternoon, thanks for calling Example Heating and Plumbing. Our engineers are currently on site — I'm the AI receptionist and can log your job right away. How can I help?",
        audioSrc: "/audio/ai-demo/trades-0.mp3",
      },
      {
        speaker: "caller",
        text: "Hi, our combi boiler has lost pressure and we have no hot water in Didsbury, Manchester. Can someone come out today?",
        audioSrc: "/audio/ai-demo/trades-1.mp3",
      },
      {
        speaker: "ai",
        text: "I can flag that as an urgent boiler callout for our engineer straight away. Could I take your name, postcode, and the best number to reach you on?",
        audioSrc: "/audio/ai-demo/trades-2.mp3",
      },
      {
        speaker: "caller",
        text: "Sure, it's David Patel, postcode M20 2RN, and you can call me back on this mobile number.",
        audioSrc: "/audio/ai-demo/trades-3.mp3",
      },
      {
        speaker: "ai",
        text: "Thank you David. I've sent your details to our engineer now and they will call you back shortly with today's earliest slot.",
        audioSrc: "/audio/ai-demo/trades-4.mp3",
      },
    ],
    summary: {
      caller: "David Patel",
      postcode: "M20 2RN (Didsbury)",
      service: "Combi boiler pressure loss — no hot water",
      urgency: "Same-day urgent callout",
      action: "Dispatched to WhatsApp & Email in 3 seconds",
    },
  },
  {
    id: "cleaning",
    label: "Window & Cleaning",
    businessName: "Example Exterior Cleaning",
    callerLabel: "Incoming UK Landline • 0113 xxx 890",
    duration: "0:38",
    lines: [
      {
        speaker: "ai",
        text: "Hello, thank you for calling Example Exterior Cleaning. Our team is out on a round at the moment, how can I assist you today?",
        audioSrc: "/audio/ai-demo/cleaning-0.mp3",
      },
      {
        speaker: "caller",
        text: "Hi, do you cover regular window and gutter cleaning for a 3-bedroom semi in Headingley, Leeds?",
        audioSrc: "/audio/ai-demo/cleaning-1.mp3",
      },
      {
        speaker: "ai",
        text: "Yes, we cover Headingley every fortnight. If you share your name, postcode, and mobile number, I'll pass this over for a quick written quote today.",
        audioSrc: "/audio/ai-demo/cleaning-2.mp3",
      },
      {
        speaker: "caller",
        text: "Great, I'm Claire Davies, postcode LS6 3AA, and my mobile is 07700 900123.",
        audioSrc: "/audio/ai-demo/cleaning-3.mp3",
      },
      {
        speaker: "ai",
        text: "Lovely, thanks Claire. Your quote request is logged and the team will message you on WhatsApp later today.",
        audioSrc: "/audio/ai-demo/cleaning-4.mp3",
      },
    ],
    summary: {
      caller: "Claire Davies",
      postcode: "LS6 3AA (Leeds)",
      service: "3-bed semi — regular window & gutter clean",
      urgency: "Standard quote request",
      action: "Dispatched to WhatsApp & CRM in 3 seconds",
    },
  },
  {
    id: "appointments",
    label: "Clinic & Salon",
    businessName: "Example Dental & Aesthetics",
    callerLabel: "Incoming UK Mobile • 07xxx xxx904",
    duration: "0:34",
    lines: [
      {
        speaker: "ai",
        text: "Good afternoon, Example Clinic. Our reception desk is assisting another patient — I can take your booking request right now. What would you like to arrange?",
        audioSrc: "/audio/ai-demo/appointments-0.mp3",
      },
      {
        speaker: "caller",
        text: "Hi, I'd like to book an initial consultation next Thursday afternoon if you have any availability.",
        audioSrc: "/audio/ai-demo/appointments-1.mp3",
      },
      {
        speaker: "ai",
        text: "Of course. We have afternoon slots available next Thursday. May I take your full name and mobile number so we can confirm your appointment?",
        audioSrc: "/audio/ai-demo/appointments-2.mp3",
      },
      {
        speaker: "caller",
        text: "It's Hannah Brooks, and this number is best for a confirmation text.",
        audioSrc: "/audio/ai-demo/appointments-3.mp3",
      },
      {
        speaker: "ai",
        text: "Thanks Hannah. I've logged your Thursday afternoon request and our team will text your confirmation shortly.",
        audioSrc: "/audio/ai-demo/appointments-4.mp3",
      },
    ],
    summary: {
      caller: "Hannah Brooks",
      postcode: "Thursday PM Slot",
      service: "Initial consultation booking request",
      urgency: "Appointment scheduling",
      action: "Logged to booking calendar & SMS queue",
    },
  },
];

export default function AiReceptionistDemo() {
  const [activeId, setActiveId] = useState<string>("trades");
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number>(-1);
  const [completed, setCompleted] = useState<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const playingRef = useRef<boolean>(false);
  const mutedRef = useRef<boolean>(false);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);

  const scenario =
    DEMO_SCENARIOS.find((s) => s.id === activeId) || DEMO_SCENARIOS[0];

  const stopPlayback = () => {
    playingRef.current = false;
    setIsPlaying(false);
    setActiveLineIdx(-1);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  useEffect(() => {
    return () => {
      stopPlayback();
    };
  }, []);

  useEffect(() => {
    mutedRef.current = isMuted;
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  useEffect(() => {
    if (activeLineIdx >= 0 && lineRefs.current[activeLineIdx]) {
      lineRefs.current[activeLineIdx]?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [activeLineIdx]);

  const handleSelectScenario = (id: string) => {
    stopPlayback();
    setCompleted(false);
    setActiveId(id);
  };

  const playLine = (index: number, currentScenario: DemoScenario) => {
    if (!playingRef.current) return;

    if (index >= currentScenario.lines.length) {
      playingRef.current = false;
      setIsPlaying(false);
      setActiveLineIdx(-1);
      setCompleted(true);
      return;
    }

    setActiveLineIdx(index);
    const line = currentScenario.lines[index];

    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.preload = "auto";
    }

    const audio = audioRef.current;
    audio.muted = mutedRef.current;
    audio.src = line.audioSrc;

    const advance = () => {
      if (!playingRef.current) return;
      timerRef.current = setTimeout(() => {
        playLine(index + 1, currentScenario);
      }, 320);
    };

    audio.onended = advance;
    audio.onerror = () => {
      if (!playingRef.current) return;
      const fallbackMs = Math.max(2200, Math.min(4500, line.text.length * 38));
      timerRef.current = setTimeout(() => {
        playLine(index + 1, currentScenario);
      }, fallbackMs);
    };

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        if (!playingRef.current) return;
        const fallbackMs = Math.max(2200, Math.min(4500, line.text.length * 38));
        timerRef.current = setTimeout(() => {
          playLine(index + 1, currentScenario);
        }, fallbackMs);
      });
    }
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopPlayback();
      return;
    }
    setCompleted(false);
    setIsPlaying(true);
    playingRef.current = true;
    playLine(0, scenario);
  };

  return (
    <div className="rounded-3xl bg-white border border-black/[0.08] overflow-hidden shadow-[0_28px_70px_-24px_rgba(11,13,18,0.16)]">
      {/* Flagship Studio Voice Console Header */}
      <div className="px-5 sm:px-6 py-4 bg-gradient-to-r from-[#0B0D12] via-[#111827] to-[#0F172A] text-white flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="relative w-10 h-10 rounded-2xl bg-[#2563EB]/20 border border-[#60A5FA]/30 flex items-center justify-center flex-shrink-0">
            <PhoneCall className="w-4 h-4 text-[#60A5FA]" />
            <span
              className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-[#0B0D12] ${
                isPlaying ? "bg-emerald-400 animate-ping" : "bg-emerald-400"
              }`}
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold tracking-tight truncate">
                UK Call Handling Desk
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-blue-200">
                Studio UK Voice
              </span>
            </div>
            <div className="font-mono text-[11px] text-white/60 truncate mt-0.5">
              {scenario.businessName} &bull; {scenario.callerLabel}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="hidden md:inline-block font-mono text-[10px] font-medium uppercase tracking-[0.1em] px-2.5 py-1 rounded-full bg-white/[0.07] border border-white/15 text-blue-100/85 whitespace-nowrap">
            Simulated Demo
          </span>
          <button
            type="button"
            onClick={() => setIsMuted((prev) => !prev)}
            aria-label={isMuted ? "Unmute audio demo" : "Mute audio demo"}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors flex-shrink-0 cursor-pointer"
            title={isMuted ? "Unmute voice audio" : "Mute voice audio"}
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-slate-300" />
            ) : (
              <Volume2 className="w-4 h-4 text-emerald-300" />
            )}
          </button>
        </div>
      </div>

      {/* Apple-Style Segmented Scenario Switcher */}
      <div className="px-5 sm:px-6 pt-4 pb-3 bg-white">
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#F5F6F8] border border-black/[0.05]">
          {DEMO_SCENARIOS.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectScenario(item.id)}
                className={`py-2.5 px-2 rounded-xl text-xs transition-all cursor-pointer ${
                  isActive
                    ? "bg-white text-[#0B0D12] font-bold shadow-[0_2px_10px_-3px_rgba(11,13,18,0.12)]"
                    : "text-[#525866] font-medium hover:text-[#0B0D12]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Acoustic Voice Player Bar */}
      <div className="mx-5 sm:mx-6 mb-4 px-4 py-3.5 rounded-2xl bg-[#F5F7FB] border border-black/[0.06] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={handleTogglePlay}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold shadow-2xs transition-all cursor-pointer flex-shrink-0 ${
            isPlaying
              ? "bg-rose-600 hover:bg-rose-700 text-white"
              : "bg-[#2563EB] hover:bg-[#1D4ED8] text-white"
          }`}
        >
          {isPlaying ? (
            <>
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>Stop Call</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Play UK Call</span>
            </>
          )}
        </button>

        {/* Responsive 22-Bar Acoustic Equalizer */}
        <div className="flex items-center gap-3 flex-1 justify-end">
          <div className="flex items-center gap-[3px] h-8" aria-hidden="true">
            {[8, 16, 12, 26, 18, 10, 28, 22, 14, 26, 20, 12, 24, 18, 10, 22, 14, 26, 16, 10, 14, 8].map(
              (h, i) => (
                <span
                  key={i}
                  style={{
                    height: isPlaying ? `${h}px` : `${Math.max(4, Math.round(h * 0.38))}px`,
                    transitionDelay: `${(i % 6) * 40}ms`,
                  }}
                  className={`w-[3px] rounded-full transition-all duration-300 ${
                    isPlaying
                      ? i % 3 === 0
                        ? "bg-[#2563EB] animate-pulse"
                        : "bg-[#0B0D12] animate-pulse"
                      : i < 9
                      ? "bg-[#2563EB]/70"
                      : "bg-black/15"
                  }`}
                />
              )
            )}
          </div>
          <span className="font-mono text-[11px] font-semibold text-[#525866] bg-white px-2.5 py-1 rounded-full border border-black/[0.06] tabular-nums">
            {isPlaying ? "Live" : scenario.duration}
          </span>
        </div>
      </div>

      {/* Modern Two-Sided Chat Bubble Live Call Transcript */}
      <div className="px-5 sm:px-6 pb-5 space-y-2.5 max-h-[280px] overflow-y-auto bg-white">
        {scenario.lines.map((line, idx) => {
          const isCurrent = idx === activeLineIdx;
          const isAi = line.speaker === "ai";

          return (
            <div
              key={idx}
              ref={(el) => {
                lineRefs.current[idx] = el;
              }}
              className={`flex ${isAi ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[88%] p-3.5 text-[13px] leading-relaxed transition-all duration-200 ${
                  isAi
                    ? `rounded-2xl rounded-tr-sm ${
                        isCurrent
                          ? "bg-[#EFF6FF] border border-[#2563EB]/45 ring-2 ring-[#2563EB]/15 shadow-subtle"
                          : "bg-[#F5F7FB] border border-black/[0.06]"
                      }`
                    : `rounded-2xl rounded-tl-sm ${
                        isCurrent
                          ? "bg-white border border-black/[0.16] shadow-subtle"
                          : "bg-[#F5F6F8] border border-black/[0.05]"
                      }`
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-1">
                  <span
                    className={`font-mono text-[9.5px] font-bold uppercase tracking-[0.1em] ${
                      isAi ? "text-[#2563EB]" : "text-[#8A909E]"
                    }`}
                  >
                    {isAi ? "CortexHive AI Receptionist" : "UK Caller"}
                  </span>
                  {isCurrent && (
                    <span className="inline-flex items-center gap-1 font-mono text-[9.5px] font-semibold text-[#2563EB]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
                      Speaking
                    </span>
                  )}
                </div>
                <p className="text-[#0B0D12]">&ldquo;{line.text}&rdquo;</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Flagship Captured Lead Dispatch Footer */}
      <div className="px-5 sm:px-6 py-4 bg-[#F5F7FB] border-t border-black/[0.06] space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Simulated Lead Summary Output</span>
          </span>
          <span className="font-mono text-[10.5px] font-semibold text-[#2563EB]">
            {completed ? "✓ Captured & Dispatched" : scenario.summary.action}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div className="bg-white rounded-xl px-3.5 py-2.5 border border-black/[0.06] shadow-2xs">
            <span className="font-mono text-[#8A909E] uppercase block text-[9px] font-semibold tracking-wider">
              Caller
            </span>
            <strong className="text-[#0B0D12] font-bold mt-0.5 block">
              {scenario.summary.caller}
            </strong>
          </div>
          <div className="bg-white rounded-xl px-3.5 py-2.5 border border-black/[0.06] shadow-2xs">
            <span className="font-mono text-[#8A909E] uppercase block text-[9px] font-semibold tracking-wider">
              Location / Slot
            </span>
            <strong className="text-[#0B0D12] font-bold mt-0.5 block">
              {scenario.summary.postcode}
            </strong>
          </div>
          <div className="bg-white rounded-xl px-3.5 py-2.5 border border-black/[0.06] shadow-2xs">
            <span className="font-mono text-[#8A909E] uppercase block text-[9px] font-semibold tracking-wider">
              Enquiry
            </span>
            <strong className="text-[#0B0D12] font-bold mt-0.5 block">
              {scenario.summary.service}
            </strong>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="inline-flex items-center gap-1.5 text-[11px] text-[#525866] font-medium">
            <MessageSquare className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Tailored to your business script &amp; WhatsApp routing</span>
          </span>
          <button
            type="button"
            onClick={() => openConsultationModal("AI Receptionist")}
            className="text-xs font-bold text-[#0B0D12] hover:text-[#2563EB] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors"
          >
            <span>Book Demo</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
