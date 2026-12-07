import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  ThumbsUp,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PROFILE, PROJECTS } from "@/data/portfolio";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found — Twinka Singhal" };
  }
  return {
    title: `${project.title} — Twinka Singhal`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 py-8 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Breadcrumb */}
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/#gallery"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4E4D9] bg-white px-4 py-2 text-xs font-semibold text-[#16A34A] hover:bg-[#F0FDF4] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Portfolio
            </Link>
            <div className="flex items-center gap-4 text-xs font-semibold text-[#6E7D73]">
              <span className="inline-flex items-center gap-1.5">
                <ThumbsUp className="h-3.5 w-3.5 text-[#16A34A]" />
                {project.appreciations} Appreciations
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Eye className="h-3.5 w-3.5 text-[#16A34A]" />
                {project.views} Views
              </span>
            </div>
          </div>

          {/* Creator & Title Header */}
          <div className="rounded-2xl border border-[#D4E6D9] bg-white p-6 sm:p-8 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Image
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full border-2 border-[#0B7A4B] object-cover"
                />
                <div>
                  <div className="text-sm font-bold text-[#0C1F15]">
                    {PROFILE.name}
                  </div>
                  <div className="text-xs text-[#60786A]">
                    {project.client} · {project.industry} · {project.year}
                  </div>
                </div>
              </div>

              <span className="rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#15803D]">
                {project.primaryCategory}
              </span>
            </div>

            <h1 className="mt-5 font-display text-2xl sm:text-4xl font-bold text-[#0C1F15] leading-tight">
              {project.title}
            </h1>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#385143]">
              {project.description}
            </p>
          </div>

          {/* Primary Showcase Plate */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#D4E6D9] bg-white shadow-sm">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
            />
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-[#DCFCE7] bg-[#F3FBF5] p-6"
              >
                <div className="font-display text-3xl font-bold text-[#16A34A]">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs font-bold uppercase tracking-wider text-[#4A594F]">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Challenge & Solution + Sidebar */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-6">
              <div className="rounded-2xl border border-[#E1ECE4] bg-white p-6">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#16A34A]">
                  The Challenge
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4A594F]">
                  {project.challenge}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E4ECE6] bg-white p-6">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#16A34A]">
                  Creative Approach
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#385143]">
                  {project.solution}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.secondaryImages.map((img, idx) => (
                  <div
                    key={idx}
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E1ECE4] bg-white"
                  >
                    <Image
                      src={img}
                      alt={`${project.client} showcase ${idx + 2}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 480px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-5">
              <div className="rounded-2xl border border-[#E1ECE4] bg-white p-6">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#60786A] mb-3">
                  Deliverables
                </h2>
                <ul className="space-y-2.5">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[#0C1F15]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E1ECE4] bg-white p-6">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#60786A] mb-3">
                  Tools Used
                </h2>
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
              </div>

              <div className="rounded-2xl bg-[#16A34A] p-6 text-white">
                <h2 className="font-display text-lg font-bold">
                  Start a project with Twinka
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-green-50">
                  Ready to transform your brand’s social visuals and organic
                  growth?
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2.5 text-xs font-bold text-[#15803D] hover:bg-[#F0FDF4]"
                  >
                    Get in Touch →
                  </Link>
                  <a
                    href={PROFILE.upworkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-full border border-emerald-300/40 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    Hire on Upwork
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </aside>
          </div>

          {/* More Projects Strip */}
          <div className="pt-6 border-t border-[#E1ECE4]">
            <h2 className="font-display text-xl font-bold text-[#0C1F15] mb-4">
              More Creative Case Studies
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/portfolio/${item.slug}`}
                  className="group overflow-hidden rounded-xl border border-[#E1ECE4] bg-white transition-all hover:border-[#0B7A4B]/50 hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 320px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#16A34A]">
                      {item.client}
                    </div>
                    <div className="mt-1 line-clamp-1 font-display text-sm font-bold text-[#111914] group-hover:text-[#16A34A]">
                      {item.title}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
