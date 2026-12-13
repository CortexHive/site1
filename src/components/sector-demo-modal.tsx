"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Box } from "lucide-react";
import Sector3dShowcase from "./sector-3d-showcase";

interface SectorDemoModalProps {
  sectorSlug: string | null;
  onClose: () => void;
}

export default function SectorDemoModal({
  sectorSlug,
  onClose,
}: SectorDemoModalProps) {
  useEffect(() => {
    if (sectorSlug) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [sectorSlug]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (sectorSlug) {
      window.addEventListener("keydown", handleKey);
    }
    return () => window.removeEventListener("keydown", handleKey);
  }, [sectorSlug, onClose]);

  return (
    <AnimatePresence>
      {sectorSlug && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sample website for your trade"
          className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5 overflow-y-auto"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/65 backdrop-blur-xs"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative w-full max-w-6xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl z-10 my-auto max-h-[94vh] overflow-y-auto border border-slate-200"
          >
            {/* Header Strip */}
            <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b-2 border-cyan-100 px-4 sm:px-8 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-blue-500/30">
                  <Box className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-base sm:text-xl font-extrabold text-[#14243A] leading-tight">
                    See a sample website for your trade
                  </h2>
                  <p className="text-xs sm:text-sm text-[#64748B] leading-snug">
                    This is the kind of setup we build — website, AI receptionist and WhatsApp, working together to win you jobs.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-[#14243A] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-8 bg-gradient-to-b from-sky-50/80 via-white to-white">
              <Sector3dShowcase
                key={sectorSlug}
                initialSlug={sectorSlug}
                showSectorSwitcher
                isModal
                onCloseModal={onClose}
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
