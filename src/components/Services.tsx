"use client";

const paidAcquisition = [
  "Offer positioning & unit economics advisory",
  "Paid traffic funded by us (Meta, TikTok, YouTube, Search)",
  "Creative strategy — ads, editing, creators, incremental testing",
  "Conversion rate optimization — A/B, multivariate, incrementality",
  "Data infrastructure (GA4, GTM, Looker Studio, Hyros)",
  "Custom MarTech development",
];

const revenueOps = [
  "Sales messaging architecture",
  "Lead qualification & pipeline optimization",
  "Sales team recruitment, management, training",
  "Performance & compliance review",
  "Forecasting & revenue analytics",
  "Sales infrastructure (CRM, automations, reporting)",
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 border-t border-neutral-100">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 reveal">
          <p className="text-xs uppercase tracking-widest text-neutral-400 mb-4">Services</p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Two engines.<br /> One outcome.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Paid Acquisition */}
          <div className="reveal">
            <div className="border border-neutral-200 p-8 md:p-10 h-full hover:border-neutral-400 transition-colors duration-300">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-black flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold">Paid Acquisition</h3>
              </div>
              <ul className="space-y-4">
                {paidAcquisition.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-neutral-600">
                    <svg className="w-4 h-4 mt-1 shrink-0 text-black" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8l3.5 3.5L13 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Revenue Operations */}
          <div className="reveal" style={{ transitionDelay: "0.1s" }}>
            <div className="border border-neutral-200 p-8 md:p-10 h-full hover:border-neutral-400 transition-colors duration-300">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-black flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                    <path d="M12 20V10M18 20V4M6 20v-4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold">Revenue Operations</h3>
              </div>
              <ul className="space-y-4">
                {revenueOps.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-neutral-600">
                    <svg className="w-4 h-4 mt-1 shrink-0 text-black" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8l3.5 3.5L13 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
