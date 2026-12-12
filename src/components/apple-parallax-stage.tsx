"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  AnimatePresence,
} from "framer-motion";

export interface ParallaxCallout {
  label: string;
  value: string;
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}

interface AppleParallaxStageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  priority?: boolean;
  callouts?: ParallaxCallout[];
  mediaKey?: string;
}

const POSITION_CLASSES: Record<ParallaxCallout["position"], string> = {
  "top-left": "top-4 left-4 sm:top-6 sm:left-6",
  "top-right": "top-4 right-4 sm:top-6 sm:right-6",
  "bottom-left": "bottom-4 left-4 sm:bottom-6 sm:left-6",
  "bottom-right": "bottom-4 right-4 sm:bottom-6 sm:right-6",
};

export default function AppleParallaxStage({
  src,
  alt,
  aspectClass = "aspect-[16/9]",
  priority = false,
  callouts = [],
  mediaKey,
}: AppleParallaxStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.4,
  });

  const imgY = useTransform(smoothProgress, [0, 1], [-22, 22]);
  const imgScale = useTransform(smoothProgress, [0, 0.5, 1], [1.05, 1.0, 1.03]);
  const calloutY = useTransform(smoothProgress, [0, 1], [16, -16]);

  // Delicate studio pointer parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [2.4, -2.4]), {
    stiffness: 180,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-2.4, 2.4]), {
    stiffness: 180,
    damping: 26,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1400 }}
      className={`relative w-full ${aspectClass} overflow-hidden bg-white select-none`}
    >
      <motion.div
        style={{
          y: imgY,
          scale: imgScale,
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full will-change-transform"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={mediaKey || src}
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.015 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full h-full"
          >
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes="(max-width: 1024px) 100vw, 85vw"
              className="object-contain"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Soft seamless edge fade so pure white melts into the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_64%,#FFFFFF_100%)]"
      />

      {/* Floating Frosted-Glass Apple Motion Callouts */}
      {callouts.map((c, idx) => (
        <motion.div
          key={`${c.label}-${idx}`}
          style={{ y: calloutY }}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 + idx * 0.08 }}
          className={`hidden sm:flex flex-col gap-0.5 absolute z-20 px-4 py-2.5 rounded-2xl bg-white/85 backdrop-blur-xl border border-black/[0.06] shadow-[0_14px_34px_-14px_rgba(11,13,18,0.14)] ${POSITION_CLASSES[c.position]}`}
        >
          <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
            {c.label}
          </span>
          <span className="text-xs font-bold text-[#0B0D12] whitespace-nowrap">
            {c.value}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
