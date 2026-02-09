"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What kind of businesses do you partner with?",
    a: "We share the risk, so we're selective. We look for: large addressable market, high-ACV product or service ($10K+), a product riding a current or emerging trend, scalable delivery, and founders with high integrity who are fully committed to growth. Nothing shady. Ever.",
  },
  {
    q: "How does the compensation model work?",
    a: "Revenue share. We earn a percentage of every incremental dollar we generate. If we don't perform, we don't get paid. That's the alignment.",
  },
  {
    q: "How fast can you launch?",
    a: "1–3 weeks from signed agreement to live campaigns. Speed depends on how quickly you get us the materials and the complexity of assets we need to build.",
  },
  {
    q: "Why not just hire an internal team?",
    a: "Hiring a full growth team — marketers, sales ops, data engineers, creatives — takes 6+ months, costs $500K+ per year, and still might not work. We deploy a proven team with proven systems on day one. No hiring risk, no overhead, no management burden.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="text-xs uppercase tracking-widest text-neutral-400 mb-4">FAQ</p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Common questions.
          </h2>
        </div>

        <div className="divide-y divide-neutral-200">
          {faqs.map((faq, i) => (
            <div key={i} className="reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between py-6 text-left group"
              >
                <span className="text-lg font-medium pr-8 group-hover:text-neutral-600 transition-colors">
                  {faq.q}
                </span>
                <span className={`shrink-0 w-8 h-8 border border-neutral-300 flex items-center justify-center transition-all duration-300 ${openIndex === i ? "rotate-45 border-black" : "group-hover:border-black"}`}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-400 ${openIndex === i ? "max-h-60 pb-6" : "max-h-0"}`}
              >
                <p className="text-neutral-500 leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
