import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CAMPAIGN_CATEGORIES } from "@/data/campaigns";
import { RevealSection, TiltGlassCard } from "@/components/MotionPrimitives";
import { CinematicVisualFrame } from "@/components/CinematicVisualFrame";

export const metadata: Metadata = {
  title: "Campaigns",
  description:
    "Explore Fly High Media's 6 specialized campaign verticals: Short Film Promotions, Movie Promotions, Influencer Marketing, Meme Marketing, Brand Promotions, and Social Media Marketing.",
};

export default function CampaignsOverviewPage() {
  return (
    <div className="studio-vignette min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealSection className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF3B30]/40 bg-[#FF3B30]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#FF3B30] uppercase">
            Campaign Verticals
          </span>
          <h1 className="font-display mt-5 text-4xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-6xl">
            SEVEN SPECIALIZED CAMPAIGN ENGINES.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#C7CDD4] sm:text-lg">
            Each campaign category has its own creative architecture, platform
            strategy, deliverables, and dedicated booking workflow.
          </p>
        </RevealSection>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {CAMPAIGN_CATEGORIES.map((cat, idx) => (
            <RevealSection key={cat.slug} delay={idx * 0.05}>
              <Link href={`/campaigns/${cat.slug}`} className="group block h-full">
                <TiltGlassCard className="flex h-full flex-col justify-between p-6">
                  <div>
                    <CinematicVisualFrame
                      title={cat.title}
                      label={cat.eyebrow}
                      styleVariant={cat.heroStyle}
                      mediaUrl={cat.heroImage}
                    />
                    <h2 className="font-display mt-6 text-2xl font-bold text-[#F5F7FA]">
                      {cat.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9299A3]">
                      {cat.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {cat.platforms.slice(0, 4).map((plat) => (
                        <span
                          key={plat}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-[#C7CDD4]"
                        >
                          {plat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold tracking-[0.16em] text-[#F5F7FA] uppercase">
                    <span>Explore {cat.shortTitle} Campaigns</span>
                    <ArrowUpRight className="h-4 w-4 text-[#FF3B30] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </TiltGlassCard>
              </Link>
            </RevealSection>
          ))}
        </div>
      </div>
    </div>
  );
}
