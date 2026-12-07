"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Explore", href: "/#gallery" },
    { label: "Projects", href: "/#gallery" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4ECE6] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-8">
        {/* Left: Minimal Behance-style Wordmark + Nav */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <span className="font-display text-xl font-bold tracking-tight text-[#111914]">
              Twinka<span className="text-[#16A34A]">.</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-[#4A594F] transition-colors hover:text-[#16A34A]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={PROFILE.upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-[#4A594F] transition-colors hover:text-[#16A34A]"
            >
              Hire
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </nav>
        </div>

        {/* Right: Minimal Pill CTAs */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <a
            href={PROFILE.upworkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-[#16A34A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#15803D]"
          >
            Hire Twinka
          </a>
          <Link
            href="/#contact"
            className="inline-flex items-center rounded-full border border-[#D4E4D9] bg-white px-4 py-2 text-xs font-semibold text-[#111914] transition-colors hover:border-[#16A34A] hover:text-[#16A34A]"
          >
            Contact
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          className="inline-flex md:hidden items-center justify-center rounded-lg border border-[#E4ECE6] p-2 text-[#111914]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#E4ECE6] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2 mb-4">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#4A594F] hover:bg-[#F3FBF5] hover:text-[#16A34A]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex gap-2">
            <a
              href={PROFILE.upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center rounded-full bg-[#16A34A] px-4 py-2 text-xs font-semibold text-white"
            >
              Hire Twinka
            </a>
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center rounded-full border border-[#D4E4D9] px-4 py-2 text-xs font-semibold text-[#111914]"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
