"use client";

import { MessageSquare, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

/**
 * Sticky mobile call-to-action bar.
 * Mobile only; the floating WhatsApp button is hidden on mobile and the
 * chatbot is raised above this bar so nothing overlaps.
 */
export default function StickyMobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-blue-100 bg-white/90 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_32px_-16px_rgba(37,99,235,0.35)] backdrop-blur-xl sm:hidden">
      <div className="mx-auto flex max-w-md gap-3">
        <a
          href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-3 text-sm font-bold text-[#0B0D12]"
        >
          <Phone className="h-4 w-4 text-[#2563EB]" />
          Call us
        </a>
        <a
          href={SITE_CONFIG.getWhatsAppLink("consultation")} target="_blank" rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-[0_12px_28px_-10px_rgba(37,99,235,0.7)]"
        >
          <MessageSquare className="h-4 w-4" />
          WhatsApp us
        </a>
      </div>
    </div>
  );
}
