import React from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function PortfolioSections() {
  return (
    <section
      id="contact"
      className="border-t border-[#E4ECE6] bg-[#F7FCF8] py-16"
    >
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <span className="inline-block rounded-full bg-[#DCFCE7] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#15803D]">
          Available for Graphic &amp; Social Media Projects
        </span>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#111914] sm:text-4xl">
          Ready to elevate your brand visuals?
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm sm:text-base text-[#4A594F]">
          8+ years designing scroll-stopping Instagram carousels, 9-grid feeds,
          and social ad creatives for global brands.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
          >
            <Mail className="h-4 w-4" />
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.upworkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E4D9] bg-white px-6 py-3 text-sm font-semibold text-[#111914] transition-colors hover:border-[#16A34A] hover:text-[#16A34A]"
          >
            Hire on Upwork
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
