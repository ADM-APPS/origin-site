"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" stroke="#0a0a0a" strokeWidth="2.5" />
            <circle cx="16" cy="16" r="5" fill="#0a0a0a" />
            <line x1="16" y1="2" x2="16" y2="8" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" />
            <line x1="16" y1="24" x2="16" y2="30" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" />
            <line x1="2" y1="16" x2="8" y2="16" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" />
            <line x1="24" y1="16" x2="30" y2="16" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="text-lg font-semibold tracking-tight">Origin</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#about" className="text-neutral-500 hover:text-black transition-colors uppercase tracking-wider text-xs">About</a>
          <a href="#services" className="text-neutral-500 hover:text-black transition-colors uppercase tracking-wider text-xs">Services</a>
          <a href="#results" className="text-neutral-500 hover:text-black transition-colors uppercase tracking-wider text-xs">Results</a>
          <a href="#faq" className="text-neutral-500 hover:text-black transition-colors uppercase tracking-wider text-xs">FAQ</a>
        </div>

        {/* CTA */}
        <a href="#contact" className="hidden md:inline-flex items-center gap-2 bg-black text-white px-5 py-2.5 text-xs font-medium uppercase tracking-wider hover:bg-neutral-800 transition-colors">
          Let&apos;s Talk
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span className={`w-5 h-0.5 bg-black transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-5 h-0.5 bg-black transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`w-5 h-0.5 bg-black transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-neutral-100 px-6 py-6 flex flex-col gap-4">
          <a href="#about" onClick={() => setMenuOpen(false)} className="text-sm uppercase tracking-wider">About</a>
          <a href="#services" onClick={() => setMenuOpen(false)} className="text-sm uppercase tracking-wider">Services</a>
          <a href="#results" onClick={() => setMenuOpen(false)} className="text-sm uppercase tracking-wider">Results</a>
          <a href="#faq" onClick={() => setMenuOpen(false)} className="text-sm uppercase tracking-wider">FAQ</a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="btn-primary w-fit mt-2">Let&apos;s Talk</a>
        </div>
      )}
    </nav>
  );
}
