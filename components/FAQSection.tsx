"use client";
import { useState } from "react";

const faqs = [
  {
    q: "What areas do you serve?",
    a: "Cody works in Hamilton, Burlington, and the surrounding area. Call to confirm whether your address is in range.",
  },
  {
    q: "Do you offer free estimates?",
    a: "Yes. Cody provides quotes after an in-person assessment. He needs to see the surfaces directly to give you an accurate number — phone estimates are ballparks, not commitments.",
  },
  {
    q: "Do you do exterior painting?",
    a: "Yes — Cody handles both interior and exterior residential painting. Exterior work involves additional surface assessment (especially for weathered siding or peeling paint) and is quoted after a site visit.",
  },
  {
    q: "How long does a typical interior project take?",
    a: "A single room can be completed in a day. Larger projects — multiple rooms or a full interior — are planned out with clear milestones before work begins. Cody gives you a realistic timeline and sticks to it.",
  },
  {
    q: "Do you do preparation work, or just painting?",
    a: "Preparation is part of the service. Cody handles cleaning, filling, sanding, and priming where needed. A paint job applied to an unprepared surface won't last — he knows that, and he doesn't shortcut it.",
  },
  {
    q: "What kind of paint do you use?",
    a: "Cody works with quality products appropriate to the surface and environment. For exteriors in Hamilton and Burlington, durability for cold winters and damp conditions matters. He'll advise on the right material during the consultation.",
  },
  {
    q: "Is Perennial Painting insured?",
    a: "Contact Cody directly at 905-730-2726 for questions about insurance and coverage.",
  },
  {
    q: "How do I get a quote?",
    a: "Call Cody at 905-730-2726. He'll schedule an in-person assessment and provide a clear, written quote from there.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="bg-[#f0ebe0] py-24 lg:py-32"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="mb-12">
          <div className="text-xs font-semibold text-[#7a6a50] uppercase tracking-widest mb-4">
            Questions
          </div>
          <h2
            id="faq-heading"
            className="text-4xl lg:text-5xl text-[#1a1208] leading-tight"
            style={{ fontFamily: "var(--font-source-serif)" }}
          >
            Answers before you call —{" "}
            <em className="italic font-light text-[oklch(0.44_0.12_46)]">
              because your time matters.
            </em>
          </h2>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-[#fdfaf5] border border-[#ddd5c0] rounded-xl overflow-hidden"
            >
              <button
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#f7f3eb] transition-colors duration-200"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                aria-controls={`faq-${i}`}
              >
                <span
                  className="font-semibold text-[#1a1208] text-sm"
                  style={{ fontFamily: "var(--font-source-serif)" }}
                >
                  {faq.q}
                </span>
                <span
                  className={`flex-shrink-0 w-6 h-6 rounded-full bg-[#f0ebe0] flex items-center justify-center transition-transform duration-200 ${
                    open === i ? "rotate-45" : ""
                  }`}
                  aria-hidden="true"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M6 2v8M2 6h8" stroke="#1a1208" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </span>
              </button>
              {open === i && (
                <div
                  id={`faq-${i}`}
                  className="px-6 pb-5 text-sm text-[#7a6a50] leading-relaxed border-t border-[#ede5d5]"
                  role="region"
                >
                  <div className="pt-4">{faq.a}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
