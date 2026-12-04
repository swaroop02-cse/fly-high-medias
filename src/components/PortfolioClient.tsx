"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Instagram } from "lucide-react";
import type { PortfolioItem, PortfolioMediaType } from "@/lib/media-store";
import { CAMPAIGN_CATEGORIES } from "@/data/campaigns";
import { BRAND } from "@/data/brand";
import {
  RevealSection,
  TiltGlassCard,
  ImageReveal,
} from "@/components/MotionPrimitives";
import { CinematicVisualFrame } from "@/components/CinematicVisualFrame";

const MEDIA_TYPES: Array<"All" | PortfolioMediaType> = [
  "All",
  "Promotional Image",
  "Video Preview",
  "Reel / Short",
  "Campaign Poster",
  "Instagram Content",
];

export function PortfolioClient({ items }: { items: PortfolioItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedMediaType, setSelectedMediaType] = useState<string>("All");

  const filtered = items.filter((item) => {
    const matchCategory =
      selectedCategory === "all" || item.categorySlug === selectedCategory;
    const matchType =
      selectedMediaType === "All" || item.mediaType === selectedMediaType;
    return matchCategory && matchType;
  });

  return (
    <div className="studio-vignette min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealSection className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF3B30]/40 bg-[#FF3B30]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#FF3B30] uppercase">
              Portfolio &amp; Showcase
            </span>
            <h1 className="font-display mt-5 text-4xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-6xl">
              REAL WORK. ZERO FILLER.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#C7CDD4] sm:text-lg">
              Promotional visuals, video previews, reels, posters, and official
              Instagram work from{" "}
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF3B30] underline underline-offset-4"
              >
                {BRAND.instagramHandle}
              </a>
              .
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-[#F5F7FA] transition hover:border-[#FF3B30]/60"
            >
              <Instagram className="h-4 w-4 text-[#FF3B30]" />
              <span>Visit Instagram</span>
            </a>
          </div>
        </RevealSection>

        {/* Category Filters */}
        <div className="mt-10 space-y-4 border-y border-white/10 py-6">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                selectedCategory === "all"
                  ? "bg-[#FF3B30] text-[#F5F7FA]"
                  : "border border-white/15 bg-white/[0.04] text-[#C7CDD4] hover:border-white/30"
              }`}
            >
              All Categories
            </button>
            {CAMPAIGN_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  selectedCategory === cat.slug
                    ? "bg-[#FF3B30] text-[#F5F7FA]"
                    : "border border-white/15 bg-white/[0.04] text-[#C7CDD4] hover:border-white/30"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          {/* Media Type Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11px] font-semibold tracking-[0.16em] text-[#9299A3] uppercase">
              Format:
            </span>
            {MEDIA_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedMediaType(type)}
                className={`rounded-lg px-3 py-1.5 text-[11px] font-medium transition ${
                  selectedMediaType === type
                    ? "bg-white/15 text-[#F5F7FA]"
                    : "text-[#9299A3] hover:bg-white/5 hover:text-[#F5F7FA]"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        {filtered.length === 0 ? (
          <div className="smoke-glass mt-12 rounded-3xl p-12 text-center">
            <p className="font-display text-xl font-bold text-[#F5F7FA]">
              {items.length === 0
                ? "Portfolio showcase is being updated."
                : "No portfolio items match this filter."}
            </p>
            <p className="mt-2 text-sm text-[#9299A3]">
              Explore our latest live work on{" "}
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF3B30] underline underline-offset-4"
              >
                {BRAND.instagramHandle}
              </a>{" "}
              or book a campaign directly with our team.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#F5F7FA] uppercase"
              >
                <Instagram className="h-4 w-4 text-[#FF3B30]" />
                <span>View Instagram</span>
              </a>
              <Link
                href="/book"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF3B30] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#F5F7FA] uppercase"
              >
                <span>Start a Campaign</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <ImageReveal key={item.id} delay={idx * 0.04}>
                <Link
                  href={`/portfolio/${item.slug}`}
                  className="group block h-full"
                >
                  <TiltGlassCard className="flex h-full flex-col justify-between p-4">
                    <div>
                      <CinematicVisualFrame
                        title={item.title}
                        label={item.mediaType}
                        mediaUrl={item.mediaUrl}
                        mimeType={item.mimeType}
                      />
                      <div className="mt-4 px-1">
                        <span className="text-[11px] font-semibold tracking-[0.16em] text-[#FF3B30] uppercase">
                          {item.category}
                        </span>
                        <h2 className="font-display mt-1.5 text-lg font-bold text-[#F5F7FA]">
                          {item.title}
                        </h2>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#9299A3]">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 px-1 pt-3 text-xs font-semibold text-[#C7CDD4]">
                      <span>
                        {item.isUploaded ? "Uploaded Media" : "Studio Showcase"}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#FF3B30]" />
                    </div>
                  </TiltGlassCard>
                </Link>
              </ImageReveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
