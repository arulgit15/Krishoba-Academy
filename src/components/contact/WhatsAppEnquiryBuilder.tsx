"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics/events";
import { buildWhatsAppUrl } from "@/lib/utils/links";

const EXAM_INTERESTS = [
  "TNPSC Group I",
  "TNPSC Group II & IIA",
  "TNPSC Group IV & VAO",
  "TNUSRB SI / Police",
  "TNTET / TRB",
  "Test Series / General Guidance",
] as const;

const MEDIUM_OPTIONS = ["Tamil Medium", "English Medium", "Either / Both"] as const;

interface WhatsAppEnquiryBuilderProps {
  whatsappNumber: string;
}

/**
 * Frictionless client-side WhatsApp message composer (no backend form endpoint or PII storage).
 */
export function WhatsAppEnquiryBuilder({
  whatsappNumber,
}: WhatsAppEnquiryBuilderProps) {
  const [exam, setExam] = useState<(typeof EXAM_INTERESTS)[number]>(
    "TNPSC Group IV & VAO"
  );
  const [medium, setMedium] =
    useState<(typeof MEDIUM_OPTIONS)[number]>("Tamil Medium");
  const [note, setNote] = useState("");

  const composedMessage = [
    `Hello Krishoba Academy,`,
    `I would like admission & batch details for: ${exam} (${medium}).`,
    note.trim() ? `Question: ${note.trim()}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  const whatsappUrl = buildWhatsAppUrl(whatsappNumber, composedMessage);

  return (
    <div className="surface-paper rounded-2xl p-6 sm:p-8">
      <div className="space-y-2">
        <span className="type-eyebrow block">Direct WhatsApp Enquiry</span>
        <h2 className="type-h2">Compose Your Enquiry in 10 Seconds</h2>
        <p className="type-body text-sm text-ink-muted">
          Select your target exam and medium below. Clicking the button opens
          WhatsApp directly with your message prefilled—no lengthy form or
          waiting for callbacks.
        </p>
      </div>

      <div className="mt-6 space-y-4">
        <div className="grid grid-safe gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enquiry-exam"
              className="type-meta block pb-1.5 text-navy"
            >
              Target Exam
            </label>
            <select
              id="enquiry-exam"
              value={exam}
              onChange={(e) =>
                setExam(e.target.value as (typeof EXAM_INTERESTS)[number])
              }
              className="touch-target-y w-full rounded-lg border border-sand-border bg-ivory px-3 text-sm font-medium text-navy"
            >
              {EXAM_INTERESTS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="enquiry-medium"
              className="type-meta block pb-1.5 text-navy"
            >
              Preferred Medium
            </label>
            <select
              id="enquiry-medium"
              value={medium}
              onChange={(e) =>
                setMedium(e.target.value as (typeof MEDIUM_OPTIONS)[number])
              }
              className="touch-target-y w-full rounded-lg border border-sand-border bg-ivory px-3 text-sm font-medium text-navy"
            >
              {MEDIUM_OPTIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="enquiry-note"
            className="type-meta block pb-1.5 text-navy"
          >
            Optional Question (e.g., weekend batch timing, test series)
          </label>
          <textarea
            id="enquiry-note"
            rows={3}
            maxLength={250}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write a brief question..."
            className="w-full rounded-lg border border-sand-border bg-ivory p-3 text-sm text-navy placeholder:text-ink-subtle"
          />
        </div>

        <div className="rounded-xl border border-sand-border bg-ivory p-3.5 text-xs text-ink-muted">
          <strong className="text-navy">Preview:</strong> {composedMessage}
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("whatsapp_cta_click", {
              context: "contact_builder",
              exam_interest: exam,
              medium_preference: medium,
            })
          }
          className="type-button btn-interactive touch-target-y flex w-full items-center justify-center gap-2 rounded-lg bg-[#1F7A4D] px-5 py-3 text-base text-paper shadow-[0_6px_18px_-4px_rgba(31,122,77,0.32)] hover:bg-[#18633E]"
        >
          <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>Send Enquiry on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
