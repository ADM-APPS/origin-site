"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import DotPattern from "@/components/DotPattern";
import Stats from "@/components/Stats";
import CaseStudies from "@/components/CaseStudies";
import WhatWeDo from "@/components/WhatWeDo";
import Services from "@/components/Services";
import Principles from "@/components/Principles";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function Home() {
  useReveal();

  return (
    <main className="overflow-x-hidden">
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        {/* Dot pattern background */}
        <div className="absolute inset-0 dot-grid-light opacity-60" />
        <DotPattern />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[1.05] mb-8 animate-fade-in">
            We fund your growth.
            <br />
            <span className="text-neutral-400">You keep the equity.</span>
          </h1>
          <p className="text-lg md:text-xl text-neutral-500 max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            Origin is a growth studio that deploys capital, teams, and proven
            playbooks to scale your company — on our dime, not yours.
          </p>
          <div className="animate-slide-up" style={{ animationDelay: "0.4s" }}>
            <a href="#contact" className="btn-primary">
              Start Growing
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* STATS */}
      <Stats />

      {/* CASE STUDIES */}
      <CaseStudies />

      {/* WHAT WE DO */}
      <WhatWeDo />

      {/* SERVICES */}
      <Services />

      {/* PRINCIPLES */}
      <Principles />

      {/* FAQ */}
      <FAQ />

      {/* CTA */}
      <CTASection />

      {/* FOOTER */}
      <Footer />
    </main>
  );
}
