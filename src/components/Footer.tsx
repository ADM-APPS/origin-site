"use client";

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-neutral-100">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="14" stroke="#0a0a0a" strokeWidth="2.5" />
              <circle cx="16" cy="16" r="5" fill="#0a0a0a" />
              <line x1="16" y1="2" x2="16" y2="8" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" />
              <line x1="16" y1="24" x2="16" y2="30" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" />
              <line x1="2" y1="16" x2="8" y2="16" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" />
              <line x1="24" y1="16" x2="30" y2="16" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="text-sm font-semibold tracking-tight">Origin</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-8 text-xs text-neutral-500 uppercase tracking-wider">
            <a href="#about" className="hover:text-black transition-colors">About</a>
            <a href="#services" className="hover:text-black transition-colors">Services</a>
            <a href="#results" className="hover:text-black transition-colors">Results</a>
            <a href="#faq" className="hover:text-black transition-colors">FAQ</a>
            <a href="#contact" className="hover:text-black transition-colors">Contact</a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-neutral-400">
            &copy; {new Date().getFullYear()} Origin. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
