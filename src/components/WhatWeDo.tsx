"use client";

export default function WhatWeDo() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="reveal">
          <p className="text-xs uppercase tracking-widest text-neutral-400 mb-6">What We Do</p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">Growth Studio</h2>
          <p className="text-neutral-400 text-lg mb-12 font-mono">/ɡrōTH ˈstüdēō/ &middot; noun</p>
        </div>

        <div className="reveal" style={{ transitionDelay: "0.15s" }}>
          <p className="text-xl md:text-2xl leading-relaxed text-neutral-700">
            Think private equity — without taking your equity. We fund campaigns,
            deploy growth specialists, and execute battle-tested playbooks so you
            scale faster while keeping 100% ownership.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-12 gap-y-4 text-sm text-neutral-400">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-black rounded-full" />
              We share the risk
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-black rounded-full" />
              We share the reward
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-black rounded-full" />
              You keep the company
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
