"use client";

import { useEffect, useRef, useState } from "react";

function AnimatedNumber({ end, suffix, decimals = 0, duration = 2000 }: { end: number; suffix: string; decimals?: number; duration?: number }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(eased * end);
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight">
        {decimals > 0 ? value.toFixed(decimals) : Math.round(value)}
        {suffix}
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-24 px-6 border-t border-neutral-100">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
        <div className="text-center reveal">
          <AnimatedNumber end={65} suffix="M+" />
          <p className="text-sm text-neutral-500 mt-3 uppercase tracking-wider">Revenue generated</p>
        </div>
        <div className="text-center reveal" style={{ transitionDelay: "0.1s" }}>
          <AnimatedNumber end={4.2} suffix=" mos" decimals={1} />
          <p className="text-sm text-neutral-500 mt-3 uppercase tracking-wider">Avg. time to add incremental $1M</p>
        </div>
        <div className="text-center reveal" style={{ transitionDelay: "0.2s" }}>
          <AnimatedNumber end={8.7} suffix="x" decimals={1} />
          <p className="text-sm text-neutral-500 mt-3 uppercase tracking-wider">Avg. partner growth in year one</p>
        </div>
      </div>
    </section>
  );
}
