"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  X,
  ThumbsUp,
  Eye,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Bookmark,
} from "lucide-react";
import { PortfolioProject, PROFILE } from "@/data/portfolio";

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  appreciated: boolean;
  saved: boolean;
  onToggleAppreciate: (slug: string) => void;
  onToggleSave: (slug: string) => void;
}

export default function ProjectModal({
  project,
  onClose,
  appreciated,
  saved,
  onToggleAppreciate,
  onToggleSave,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const appreciateCount = project.appreciations + (appreciated ? 1 : 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#071B11]/80 p-3 sm:p-6 md:p-10 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div
        className="relative my-auto w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl border border-[#D4E6D9]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Behance-style Creator Header Bar */}
        <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-[#E1ECE4] bg-white/95 px-5 py-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <Image
              src={PROFILE.avatar}
              alt={PROFILE.name}
              width={40}
              height={40}
              className="h-10 w-10 rounded-full border border-[#C6DFCD] object-cover"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-base sm:text-lg font-bold text-[#0C1F15] leading-snug">
                  {project.title}
                </h2>
              </div>
              <p className="text-xs text-[#60786A]">
                {PROFILE.name} · {project.client} · {project.year}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleAppreciate(project.slug)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
                appreciated
                  ? "bg-[#16A34A] text-white shadow-sm"
                  : "border border-[#D4E4D9] bg-[#F7FCF8] text-[#15803D] hover:bg-[#DCFCE7]"
              }`}
            >
              <ThumbsUp className="h-3.5 w-3.5" />
              <span>{appreciated ? "Appreciated" : "Appreciate"}</span>
              <span className="font-mono">({appreciateCount})</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(project.slug)}
              aria-label="Save project"
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-all ${
                saved
                  ? "bg-[#0C1F15] text-white"
                  : "border border-[#E1ECE4] bg-white text-[#385143] hover:bg-[#F5FAF6]"
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{saved ? "Saved" : "Save"}</span>
            </button>

            <Link
              href={`/portfolio/${project.slug}`}
              className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[#E4ECE6] px-3 py-2 text-xs font-semibold text-[#4A594F] hover:border-[#16A34A] hover:text-[#16A34A] transition-colors"
            >
              Full Page
              <ExternalLink className="h-3 w-3" />
            </Link>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="rounded-full border border-[#E1ECE4] p-2 text-[#385143] hover:bg-[#F5FAF6] hover:text-[#0C1F15]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Showcase Canvas */}
        <div className="p-5 sm:p-8 space-y-8 bg-[#FAFDFB]">
          {/* Primary Hero Artwork */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#D4E6D9] bg-white shadow-sm">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
            />
          </div>

          {/* Metrics Strip */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-[#DCFCE7] bg-[#F3FBF5] p-5"
              >
                <div className="font-display text-3xl font-bold text-[#16A34A]">
                  {m.value}
                </div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#4A594F]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Narrative + Sidebar */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-6">
              <div className="rounded-xl border border-[#E1ECE4] bg-white p-6">
                <span className="inline-block rounded-full bg-[#DCFCE7] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#15803D] mb-3">
                  {project.primaryCategory} · {project.industry}
                </span>
                <h3 className="font-display text-xl font-bold text-[#0C1F15]">
                  Project Overview
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#385143]">
                  {project.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E1ECE4] bg-white p-5">
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#16A34A]">
                    The Challenge
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A594F]">
                    {project.challenge}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E4ECE6] bg-white p-5">
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#16A34A]">
                    Creative Approach
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#385143]">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Additional Visual Plates */}
              <div>
                <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#385143] mb-3">
                  Related Visual Formats &amp; Companion Layouts
                </h4>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.secondaryImages.map((img, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#E1ECE4] bg-white"
                    >
                      <Image
                        src={img}
                        alt={`${project.client} visual layout ${idx + 2}`}
                        fill
                        sizes="(max-width: 640px) 100vw, 480px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Behance Info Sidebar */}
            <aside className="lg:col-span-4 space-y-5">
              <div className="rounded-xl border border-[#E1ECE4] bg-white p-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#60786A] mb-3">
                  Deliverables
                </h4>
                <ul className="space-y-2.5">
                  {project.deliverables.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2 text-sm text-[#0C1F15]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#E1ECE4] bg-white p-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#60786A] mb-3">
                  Tools &amp; Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-[#D4E6D9] bg-[#F5FAF6] px-3 py-1 text-xs font-semibold text-[#274032]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-[#E1ECE4] flex items-center justify-between text-xs text-[#60786A]">
                  <span className="inline-flex items-center gap-1.5">
                    <ThumbsUp className="h-3.5 w-3.5 text-[#16A34A]" />
                    {appreciateCount} Appreciations
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Eye className="h-3.5 w-3.5 text-[#16A34A]" />
                    {project.views} Views
                  </span>
                </div>
              </div>

              <div className="rounded-xl bg-[#16A34A] p-5 text-white">
                <h4 className="font-display text-base font-bold">
                  Want results like {project.client}?
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-green-50">
                  Book Twinka Singhal for custom carousels, 9-grid feeds, or
                  full-funnel social campaigns.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href="/#contact"
                    onClick={onClose}
                    className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2 text-xs font-bold text-[#15803D] hover:bg-[#F0FDF4] transition-colors"
                  >
                    Start Similar Project →
                  </Link>
                  <a
                    href={PROFILE.upworkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-full border border-emerald-300/40 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
                  >
                    Hire on Upwork
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
