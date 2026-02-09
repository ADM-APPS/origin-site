"use client";

const principles = [
  {
    name: "Velocity",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    description:
      "We move in days, not quarters. From strategy to live campaign in under 3 weeks. Your competitors are still scheduling kickoff meetings.",
    bullets: [
      "Strategy to launch in under 3 weeks",
      "Real-time feedback, faster iteration",
      "Rapid deployment with precision",
    ],
  },
  {
    name: "Alignment",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" strokeLinecap="round"/>
      </svg>
    ),
    description:
      "Revenue share means we only win when you win. No retainers bleeding you dry. No incentive misalignment. Skin in the game, every dollar.",
    bullets: [
      "Revenue share — we eat what we kill",
      "No retainers, no empty promises",
      "Our capital on the line alongside yours",
    ],
  },
  {
    name: "Precision",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </svg>
    ),
    description:
      "Every campaign is built on data, not guesses. Real-time analytics, incrementality testing, and AI-driven optimization — so every dollar deployed earns its place.",
    bullets: [
      "Data-driven from day one",
      "AI-powered creative and bid optimization",
      "Incrementality testing on every channel",
    ],
  },
];

export default function Principles() {
  return (
    <section className="py-24 px-6 bg-neutral-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="text-xs uppercase tracking-widest text-neutral-400 mb-4">Core Principles</p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
            How we operate.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {principles.map((p, i) => (
            <div
              key={i}
              className="reveal bg-white border border-neutral-200 p-8 hover:border-neutral-400 transition-all duration-300"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Dot pattern decoration */}
              <div className="w-16 h-16 mb-6 relative">
                <div className="absolute inset-0 dot-grid opacity-40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  {p.icon}
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-3">{p.name}</h3>
              <p className="text-neutral-500 text-sm leading-relaxed mb-6">{p.description}</p>
              <ul className="space-y-2">
                {p.bullets.map((b, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-neutral-600">
                    <span className="w-1 h-1 bg-black rounded-full shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
