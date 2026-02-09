"use client";

const cases = [
  { headline: "$1.93M in One Month", sub: "17.5X ROAS", duration: "1 month" },
  { headline: "$1.8M in One Month", sub: "21X ROAS", duration: "1 month" },
  { headline: "$0 to $2.9M", sub: "9.1X avg. ROAS", duration: "4 months" },
  { headline: "$0 to $973K", sub: "12.82X avg. ROAS", duration: "4 months" },
  { headline: "$1.3M Revenue", sub: "10X lift month one", duration: "7 months" },
  { headline: "$0 to $700K", sub: "80.89X avg. ROAS", duration: "4 weeks" },
];

export default function CaseStudies() {
  return (
    <section id="results" className="py-24 px-6 bg-neutral-950 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 reveal">
          <p className="text-xs uppercase tracking-widest text-neutral-500 mb-4">Results</p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Numbers that speak<br className="hidden md:block" /> for themselves.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <div
              key={i}
              className="reveal group border border-neutral-800 p-8 hover:border-neutral-600 transition-all duration-300"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <p className="text-xs uppercase tracking-widest text-neutral-500 mb-6">{c.duration}</p>
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-2 group-hover:text-white/90 transition-colors">
                {c.headline}
              </h3>
              <p className="text-lg text-neutral-400">{c.sub}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center reveal">
          <a href="#contact" className="inline-flex items-center gap-2 border border-neutral-700 text-white px-8 py-4 text-xs font-medium uppercase tracking-wider hover:border-white hover:gap-3 transition-all duration-300">
            Start Growing
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
