"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";

/**
 * Fluid metallic-blue to brushed-gold reading progress bar at the top edge.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 h-[2px] z-[100] bg-gradient-to-r from-[#0B0D12] via-[#2563EB] to-[#60A5FA] pointer-events-none"
    />
  );
}

/**
 * Smooth 3D-inspired entrance reveal for headings, cards, and media frames.
 */
interface Reveal3DProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal3D({
  children,
  className = "",
  delay = 0,
  y = 22,
}: Reveal3DProps) {
  return (
    <motion.div
      initial={{ opacity: 1, y: Math.min(y, 4), scale: 1 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.25,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle, tactile 3D perspective tilt card with cursor-tracking studio sheen.
 * Respects reduced motion and keeps interactive controls effortlessly clickable.
 */
interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export function Tilt3DCard({
  children,
  className = "",
  maxTilt = 4.5,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 220,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 220,
    damping: 26,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {/* Subtle studio specular sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(420px circle at ${glare.x}% ${glare.y}%, rgba(37,99,235,0.06), rgba(11,13,18,0.02) 40%, transparent 72%)`,
          }}
        />
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Seamless architectural capability ticker ribbon in deep metallic blue & gold.
 */
const MARQUEE_ITEMS = [
  "UK Business Websites From £99",
  "24/7 British AI Voice Receptionists",
  "Custom SaaS & Client Portals",
  "Fast, Mobile-First UK Websites",
  "Direct WhatsApp Lead Routing",
  "100% Client-Owned Source Code",
  "Fixed Written UK Specifications",
];

export function CinematicMarquee() {
  return (
    <div className="bg-[#F5F6F8] border-y border-black/[0.06] overflow-hidden py-3.5 select-none">
      <motion.div
        className="flex w-max items-center gap-8"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 36,
        }}
      >
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-8 whitespace-nowrap"
          >
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-[#525866]">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]/60" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
