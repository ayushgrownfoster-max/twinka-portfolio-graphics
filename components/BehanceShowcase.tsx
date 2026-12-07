"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ThumbsUp,
  Eye,
  Bookmark,
  SlidersHorizontal,
  Search,
  X,
} from "lucide-react";
import {
  CreativeCategory,
  PROJECTS,
  PROFILE,
  PortfolioProject,
} from "@/data/portfolio";
import ProjectModal from "./ProjectModal";

type SortOption = "featured" | "appreciated" | "viewed";

const QUICK_CATEGORIES: { id: CreativeCategory; label: string }[] = [
  { id: "All Works", label: "All Projects" },
  { id: "Social Media Marketing", label: "Social Media" },
  { id: "Graphic Design", label: "Graphic Design" },
  { id: "Instagram & 9-Grid", label: "9-Grid" },
  { id: "Carousels & Infographics", label: "Carousels" },
];

export default function BehanceShowcase() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<CreativeCategory>("All Works");
  const [selectedTool, setSelectedTool] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [showFilters, setShowFilters] = useState(false);
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(
    null
  );
  const [appreciatedSlugs, setAppreciatedSlugs] = useState<string[]>([]);
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  const toolOptions = ["All", "Figma", "Photoshop", "Illustrator", "Canva Pro"];

  const toggleAppreciate = (slug: string) => {
    setAppreciatedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const toggleSave = (slug: string) => {
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PROJECTS.filter((p) => {
      const matchesCategory =
        selectedCategory === "All Works" ||
        p.categories.includes(selectedCategory);

      const matchesTool =
        selectedTool === "All" ||
        p.tools.some((t) =>
          t.toLowerCase().includes(selectedTool.toLowerCase().replace(" pro", ""))
        );

      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.industry.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesTool && matchesSearch;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "appreciated") {
        const aScore = a.appreciations + (appreciatedSlugs.includes(a.slug) ? 1 : 0);
        const bScore = b.appreciations + (appreciatedSlugs.includes(b.slug) ? 1 : 0);
        return bScore - aScore;
      }
      if (sortBy === "viewed") {
        return b.viewsNumeric - a.viewsNumeric;
      }
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return b.appreciations - a.appreciations;
    });
  }, [searchQuery, selectedCategory, selectedTool, sortBy, appreciatedSlugs]);

  const resetAll = () => {
    setSelectedCategory("All Works");
    setSelectedTool("All");
    setSearchQuery("");
    setSortBy("featured");
  };

  return (
    <>
      {/* 1. Minimalist Centered Behance-Style Hero (White & Fresh Green) */}
      <section className="bg-white pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#111914] sm:text-6xl lg:text-[64px] leading-[1.06]">
            Twinka’s
            <br />
            <span className="text-[#16A34A]">Creative Portfolio</span>
            <br />
            For Modern Brands
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#4A594F] sm:text-lg">
            Graphic design, Instagram carousels, and 9-grid visual systems crafted
            to grow engaged communities and turn attention into revenue.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={PROFILE.upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#16A34A] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
            >
              Hire Twinka
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center justify-center rounded-full border border-[#D4E4D9] bg-white px-7 py-3 text-sm font-semibold text-[#111914] transition-colors hover:border-[#16A34A] hover:text-[#16A34A]"
            >
              View Portfolio
            </a>
          </div>
        </div>
      </section>

      {/* 2. Behance Search & Filter Toolbar Strip */}
      <section
        id="gallery"
        className="border-t border-[#E4ECE6] bg-white pt-6 pb-16"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between pb-6">
            {/* Left: Filter Toggle + Search Pill */}
            <div className="flex flex-1 items-center gap-3">
              <button
                type="button"
                onClick={() => setShowFilters(!showFilters)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  showFilters || selectedTool !== "All"
                    ? "border-[#16A34A] bg-[#F0FDF4] text-[#16A34A]"
                    : "border-[#D4E4D9] bg-white text-[#111914] hover:border-[#16A34A]"
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Filter
              </button>

              <div className="relative flex-1 max-w-xl">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E7D73]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Twinka's projects, carousels, branding..."
                  aria-label="Search portfolio projects"
                  className="w-full rounded-full border border-[#E4ECE6] bg-[#F6FAF7] py-2.5 pl-10 pr-9 text-sm text-[#111914] placeholder-[#6E7D73] outline-none transition-all focus:border-[#16A34A] focus:bg-white"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E7D73] hover:text-[#111914]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Right: Minimal Category Tabs */}
            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
              {QUICK_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#111914] text-white"
                        : "text-[#4A594F] hover:bg-[#F3FBF5] hover:text-[#16A34A]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Collapsible Minimal Filter Drawer */}
          {showFilters && (
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E4ECE6] bg-[#F8FCF9] px-5 py-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-[#6E7D73] mr-1">
                  Tools:
                </span>
                {toolOptions.map((tool) => (
                  <button
                    key={tool}
                    type="button"
                    onClick={() => setSelectedTool(tool)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      selectedTool === tool
                        ? "bg-[#16A34A] text-white"
                        : "bg-white border border-[#E4ECE6] text-[#4A594F] hover:border-[#16A34A]"
                    }`}
                  >
                    {tool}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <select
                  aria-label="Sort projects"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="rounded-full border border-[#E4ECE6] bg-white px-3.5 py-1.5 text-xs font-medium text-[#111914] outline-none focus:border-[#16A34A]"
                >
                  <option value="featured">Featured</option>
                  <option value="appreciated">Most Appreciated</option>
                  <option value="viewed">Most Viewed</option>
                </select>
                {(selectedCategory !== "All Works" ||
                  selectedTool !== "All" ||
                  searchQuery !== "") && (
                  <button
                    type="button"
                    onClick={resetAll}
                    className="text-xs font-semibold text-[#16A34A] hover:underline"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          )}

          {/* 3. Clean 4-Column Behance Portfolio Grid */}
          {filteredProjects.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D4E4D9] py-16 text-center">
              <p className="text-sm font-medium text-[#4A594F]">
                No matching projects found.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="mt-3 rounded-full bg-[#16A34A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#15803D]"
              >
                Show All Projects
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProjects.map((project) => {
                const isAppreciated = appreciatedSlugs.includes(project.slug);
                const isSaved = savedSlugs.includes(project.slug);
                const likes = project.appreciations + (isAppreciated ? 1 : 0);

                return (
                  <article key={project.slug} className="group flex flex-col">
                    <div className="relative overflow-hidden rounded-xl border border-[#E4ECE6] bg-[#F8FCF9] transition-all duration-300 group-hover:shadow-md">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="block w-full text-left cursor-pointer"
                        aria-label={`Open case study for ${project.title}`}
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden">
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>

                        <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-[#0B2915]/75 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <div className="flex w-full items-center justify-between text-xs font-semibold text-white">
                            <span>{project.primaryCategory}</span>
                            <span>View →</span>
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSave(project.slug);
                        }}
                        aria-label={`Save ${project.client}`}
                        className={`absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full transition-all ${
                          isSaved
                            ? "bg-[#16A34A] text-white opacity-100"
                            : "bg-white/90 text-[#111914] opacity-0 group-hover:opacity-100 hover:bg-[#16A34A] hover:text-white"
                        }`}
                      >
                        <Bookmark className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Clean Behance 2-Part Metadata Row */}
                    <div className="mt-2.5 flex items-start justify-between gap-3 px-0.5">
                      <div className="min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="line-clamp-1 text-left text-sm font-semibold text-[#111914] transition-colors hover:text-[#16A34A] cursor-pointer"
                        >
                          {project.title}
                        </button>
                        <Link
                          href={`/portfolio/${project.slug}`}
                          className="block truncate text-xs text-[#6E7D73] hover:text-[#16A34A]"
                        >
                          {project.client}
                        </Link>
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5 pt-0.5 text-xs text-[#6E7D73]">
                        <button
                          type="button"
                          onClick={() => toggleAppreciate(project.slug)}
                          aria-label={`Appreciate ${project.client}`}
                          className={`inline-flex items-center gap-1 transition-colors cursor-pointer ${
                            isAppreciated
                              ? "font-semibold text-[#16A34A]"
                              : "hover:text-[#16A34A]"
                          }`}
                        >
                          <ThumbsUp className="h-3.5 w-3.5" />
                          <span>{likes}</span>
                        </button>
                        <span className="inline-flex items-center gap-1">
                          <Eye className="h-3.5 w-3.5" />
                          <span>{project.views}</span>
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        appreciated={
          activeProject ? appreciatedSlugs.includes(activeProject.slug) : false
        }
        saved={activeProject ? savedSlugs.includes(activeProject.slug) : false}
        onToggleAppreciate={toggleAppreciate}
        onToggleSave={toggleSave}
      />
    </>
  );
}
