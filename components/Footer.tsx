import React from "react";
import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-[#E4ECE6] bg-white py-6">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-4 text-xs text-[#6E7D73] sm:flex-row sm:px-8">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="font-display text-sm font-bold text-[#111914]"
          >
            Twinka<span className="text-[#16A34A]">.</span>
          </Link>
          <span>© 2026 Twinka Singhal</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Link href="/#gallery" className="hover:text-[#16A34A] transition-colors">
            Projects
          </Link>
          <a
            href={PROFILE.upworkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#16A34A] transition-colors"
          >
            Upwork
          </a>
          <a
            href={PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#16A34A] transition-colors"
          >
            Instagram
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#16A34A] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-medium text-[#16A34A] hover:underline"
          >
            {PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
