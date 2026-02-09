"use client";

export default function CTASection() {
  return (
    <section id="contact" className="relative py-32 px-6 bg-neutral-950 text-white overflow-hidden">
      {/* Dot pattern background */}
      <div className="absolute inset-0 dot-grid-dark opacity-40" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <div className="reveal">
          <p className="text-xs uppercase tracking-widest text-neutral-500 mb-6">Get In Touch</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-6">
            Your next million<br />starts here.
          </h2>
          <p className="text-neutral-400 text-lg mb-10 max-w-xl mx-auto">
            We partner with companies ready to scale. Limited spots. Serious founders only.
          </p>
          <a
            href="mailto:hello@origingrowthlabs.com"
            className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 text-sm font-medium uppercase tracking-wider hover:bg-neutral-200 hover:gap-3 transition-all duration-300"
          >
            Let&apos;s Talk
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
