"use client";
import { useState, useEffect } from "react";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#faf7f2]/95 backdrop-blur-sm border-b border-[#ddd5c0]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <a
          href="#"
          className="group"
          aria-label="Perennial Painting home"
        >
          <span
            className="text-xl font-bold text-[#1a1208] tracking-tight"
            style={{ fontFamily: "var(--font-source-serif)" }}
          >
            Perennial Painting
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#7a6a50]">
          <a href="#services" className="hover:text-[#1a1208] transition-colors duration-200">Services</a>
          <a href="#process" className="hover:text-[#1a1208] transition-colors duration-200">Process</a>
          <a href="#testimonials" className="hover:text-[#1a1208] transition-colors duration-200">Reviews</a>
          <a href="#faq" className="hover:text-[#1a1208] transition-colors duration-200">FAQ</a>
        </div>

        <a
          href="tel:9057302726"
          className="flex items-center gap-2 bg-[#1a1208] text-[#faf7f2] text-sm font-semibold px-4 py-2 rounded-full hover:bg-[#3d3020] transition-all duration-200 active:scale-[0.97]"
          aria-label="Call Perennial Painting at 905-730-2726"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M2 1h3l1.5 3.5-1.5 1a8 8 0 004.5 4.5l1-1.5L14 10v3a1 1 0 01-1 1C5.163 14 0 8.837 0 2a1 1 0 011-1h1z" fill="currentColor"/>
          </svg>
          905-730-2726
        </a>
      </nav>
    </header>
  );
}
