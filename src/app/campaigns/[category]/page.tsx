import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import {
  CAMPAIGN_CATEGORIES,
  getCategoryBySlug,
} from "@/data/campaigns";
import { getAllPortfolioItems } from "@/lib/media-store";
import { RevealSection, TiltGlassCard, ImageReveal } from "@/components/MotionPrimitives";
import { CinematicVisualFrame } from "@/components/CinematicVisualFrame";
import { WhatsAppBookingForm } from "@/components/WhatsAppBookingForm";

export const revalidate = 60;

export function generateStaticParams() {
  return CAMPAIGN_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return { title: "Campaign Not Found" };
  }
  return {
    title: category.title,
    description: category.heroDescription,
  };
}

export default async function CampaignCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    notFound();
  }

  const allPortfolio = await getAllPortfolioItems();
  const categoryMedia = allPortfolio.filter(
    (item) => item.categorySlug === category.slug
  );

  const relatedCategories = CAMPAIGN_CATEGORIES.filter((c) =>
    category.relatedSlugs.includes(c.slug)
  );

  return (
    <div className="studio-vignette min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Unique Category Hero */}
        <section className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <RevealSection>
              <Link
                href="/campaigns"
                className="text-xs font-semibold tracking-[0.18em] text-[#9299A3] uppercase transition hover:text-[#F5F7FA]"
              >
                &larr; All Campaigns
              </Link>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#FF3B30]/40 bg-[#FF3B30]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#FF3B30] uppercase">
                {category.eyebrow}
              </div>
              <h1 className="font-display mt-5 text-4xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-6xl">
                {category.heroHeadline}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#C7CDD4] sm:text-lg">
                {category.heroDescription}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#category-booking"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF3B30] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F5F7FA] uppercase shadow-[0_0_28px_rgba(255,59,48,0.35)] transition hover:bg-[#e23329]"
                >
                  <span>Book {category.shortTitle} Campaign</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F5F7FA] uppercase transition hover:bg-white/[0.12]"
                >
                  <span>View Portfolio</span>
                </Link>
              </div>
            </RevealSection>
          </div>

          <div className="lg:col-span-5">
            <ImageReveal>
              <TiltGlassCard className="p-4">
                <CinematicVisualFrame
                  title={category.title}
                  label={category.eyebrow}
                  styleVariant={category.heroStyle}
                  mediaUrl={categoryMedia[0]?.mediaUrl ?? category.heroImage}
                  mimeType={categoryMedia[0]?.mimeType}
                  aspect="portrait"
                />
              </TiltGlassCard>
            </ImageReveal>
          </div>
        </section>

        {/* Description & Platforms */}
        <section className="mt-20 grid gap-8 border-t border-white/10 pt-16 lg:grid-cols-12">
          <RevealSection className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#FF3B30] uppercase">
              Campaign Overview
            </p>
            <h2 className="font-display mt-3 text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
              How We Execute {category.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#C7CDD4]">
              {category.description}
            </p>
          </RevealSection>

          <RevealSection delay={0.08} className="lg:col-span-5">
            <div className="smoke-glass rounded-2xl p-6">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#F5F7FA] uppercase">
                Available Platforms
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {category.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-[#C7CDD4]"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          </RevealSection>
        </section>

        {/* Marketing Methods & Deliverables */}
        <section className="mt-16 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <RevealSection>
              <h3 className="font-display text-2xl font-bold text-[#F5F7FA]">
                Marketing Methods
              </h3>
            </RevealSection>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {category.marketingMethods.map((method, idx) => (
                <RevealSection key={method.title} delay={idx * 0.05}>
                  <div className="smoke-glass h-full rounded-2xl p-5">
                    <span className="text-xs font-bold text-[#FF3B30]">
                      0{idx + 1}
                    </span>
                    <h4 className="font-display mt-2 text-base font-bold text-[#F5F7FA]">
                      {method.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#9299A3]">
                      {method.detail}
                    </p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <RevealSection delay={0.1}>
              <div className="smoke-glass h-full rounded-2xl p-6">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#FF3B30] uppercase">
                  <Layers className="h-4 w-4" />
                  <span>Deliverables</span>
                </div>
                <ul className="mt-5 space-y-3">
                  {category.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#C7CDD4]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF3B30]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealSection>
          </div>
        </section>

        {/* Promotional Gallery & Individual Campaign Projects */}
        <section className="mt-20 border-t border-white/10 pt-16">
          <RevealSection className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#FF3B30] uppercase">
                Promotional Gallery
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
                {category.title} Projects &amp; Media
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="text-xs font-semibold tracking-[0.14em] text-[#9299A3] uppercase transition hover:text-[#FF3B30]"
            >
              View Full Portfolio &rarr;
            </Link>
          </RevealSection>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {category.projects.map((project, idx) => (
              <ImageReveal key={project.slug} delay={idx * 0.06}>
                <Link
                  href={`/campaigns/${category.slug}/${project.slug}`}
                  className="group block h-full"
                >
                  <TiltGlassCard className="h-full p-5">
                    <CinematicVisualFrame
                      title={project.title}
                      label={project.accentLabel}
                      styleVariant={project.mediaKind}
                      mediaUrl={category.heroImage}
                    />
                    <div className="mt-5 flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold tracking-[0.14em] text-[#FF3B30] uppercase">
                          {project.format}
                        </p>
                        <h3 className="font-display mt-1 text-xl font-bold text-[#F5F7FA]">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#9299A3]">
                          {project.summary}
                        </p>
                      </div>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#C7CDD4] transition group-hover:border-[#FF3B30] group-hover:text-[#FF3B30]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </TiltGlassCard>
                </Link>
              </ImageReveal>
            ))}

            {categoryMedia
              .filter((m) => m.isUploaded)
              .map((media, idx) => (
                <ImageReveal key={media.id} delay={idx * 0.06}>
                  <Link
                    href={`/portfolio/${media.slug}`}
                    className="group block h-full"
                  >
                    <TiltGlassCard className="h-full p-5">
                      <CinematicVisualFrame
                        title={media.title}
                        label={media.mediaType}
                        mediaUrl={media.mediaUrl}
                        mimeType={media.mimeType}
                      />
                      <div className="mt-5">
                        <p className="text-xs font-semibold tracking-[0.14em] text-[#FF3B30] uppercase">
                          {media.mediaType}
                        </p>
                        <h3 className="font-display mt-1 text-xl font-bold text-[#F5F7FA]">
                          {media.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#9299A3]">
                          {media.description}
                        </p>
                      </div>
                    </TiltGlassCard>
                  </Link>
                </ImageReveal>
              ))}
          </div>
        </section>

        {/* Related Campaigns */}
        <section className="mt-20 border-t border-white/10 pt-16">
          <RevealSection>
            <h2 className="font-display text-2xl font-bold text-[#F5F7FA]">
              Related Campaign Categories
            </h2>
          </RevealSection>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {relatedCategories.map((rel) => (
              <Link
                key={rel.slug}
                href={`/campaigns/${rel.slug}`}
                className="smoke-glass smoke-glass-hover group rounded-2xl p-5"
              >
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#FF3B30] uppercase">
                  {rel.eyebrow}
                </span>
                <h3 className="font-display mt-2 text-lg font-bold text-[#F5F7FA]">
                  {rel.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#9299A3]">
                  {rel.heroDescription}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Individual Category Booking Form */}
        <section id="category-booking" className="mt-20 scroll-mt-28">
          <WhatsAppBookingForm
            defaultCategory={category.title}
            heading={`Book a ${category.title} Campaign`}
            subheading={`Share your ${category.title.toLowerCase()} requirements below and send your formatted brief directly to Fly High Media on WhatsApp.`}
          />
        </section>
      </div>
    </div>
  );
}
