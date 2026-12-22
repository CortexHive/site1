"use client";

import { Loader2, Mail, MessageSquare, Save } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

export type EnquirySendMethod = "whatsapp" | "email" | "save";

/** WhatsApp deep link with the enquiry details prefilled. */
export function buildWhatsAppEnquiryUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** mailto: link that opens the visitor's own email app, prefilled. */
export function buildEmailEnquiryUrl(subject: string, body: string): string {
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

interface EnquirySendOptionsProps {
  /** Called with the chosen method. The form validates, saves a copy, then opens WhatsApp/email. */
  onSend: (method: EnquirySendMethod) => void;
  isSubmitting?: boolean;
  /** Label for the save option, e.g. "Save Enquiry". */
  saveLabel?: string;
}

/**
 * Three ways to send an enquiry, shared by every enquiry form:
 * 1. WhatsApp — details drafted into a WhatsApp message to our team.
 * 2. Email — visitor's email app opens, addressed to us, prefilled.
 * 3. Save — enquiry saved through the form as before.
 * A copy is quietly saved on options 1–2 as well, so nothing is lost
 * if the visitor doesn't press send in WhatsApp or their mail app.
 */
export default function EnquirySendOptions({
  onSend,
  isSubmitting = false,
  saveLabel = "Save Enquiry",
}: EnquirySendOptionsProps) {
  return (
    <div className="space-y-2.5">
      <p className="text-xs font-bold text-[#0C4A6E]">
        How would you like to send this enquiry?
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <button
          type="button"
          disabled={isSubmitting}
          onClick={() => onSend("whatsapp")}
          className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-xs sm:text-sm font-semibold text-white transition-colors shadow-xs disabled:opacity-50"
        >
          <MessageSquare className="w-4 h-4" />
          <span>WhatsApp Enquiry</span>
        </button>
        <button
          type="button"
          disabled={isSubmitting}
          onClick={() => onSend("email")}
          className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-blue-600 hover:bg-[#0C4A6E] text-xs sm:text-sm font-semibold text-white transition-colors shadow-xs disabled:opacity-50"
        >
          <Mail className="w-4 h-4" />
          <span>Email Enquiry</span>
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-white border border-slate-300 hover:border-blue-600 hover:text-blue-600 text-xs sm:text-sm font-semibold text-[#0C4A6E] transition-colors shadow-xs disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>{saveLabel}</span>
            </>
          )}
        </button>
      </div>
      <p className="text-[11px] text-[#64748B] leading-relaxed">
        WhatsApp and email open with your details already filled in — just press
        send. We also save a copy either way, so your enquiry reaches our UK
        team even if you change your mind.
      </p>
    </div>
  );
}

interface EnquiryFallbackButtonsProps {
  whatsappUrl: string;
  emailUrl: string;
}

/**
 * Fallback buttons for success screens, in case the browser blocked
 * WhatsApp/email from opening automatically.
 */
export function EnquiryFallbackButtons({
  whatsappUrl,
  emailUrl,
}: EnquiryFallbackButtonsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-md w-full mx-auto">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-xs font-bold text-white transition-colors"
      >
        <MessageSquare className="w-4 h-4" />
        <span>Send on WhatsApp</span>
      </a>
      <a
        href={emailUrl}
        className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-600 hover:bg-[#0C4A6E] text-xs font-bold text-white transition-colors"
      >
        <Mail className="w-4 h-4" />
        <span>Send by Email</span>
      </a>
    </div>
  );
}
