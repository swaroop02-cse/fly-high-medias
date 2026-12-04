"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clapperboard,
  Film,
  Users,
  Sparkles,
  Layers,
  Share2,
  Instagram,
  MessageCircle,
  Check,
  Megaphone,
} from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/data/brand";
import { CAMPAIGN_CATEGORIES } from "@/data/campaigns";
import { SERVICES } from "@/data/services";
import type { PortfolioItem } from "@/lib/media-store";
import {
  RevealSection,
  TiltGlassCard,
  ImageReveal,
} from "@/components/MotionPrimitives";
import { CinematicVisualFrame } from "@/components/CinematicVisualFrame";

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Brief & Vision",
    detail:
      "Share your film, brand, or product goals via our campaign booking form and connect directly on WhatsApp.",
  },
  {
    step: "02",
    title: "Strategy & Casting",
    detail:
      "We map your rollout calendar, select platforms, and align creators, meme networks, and visual formats.",
  },
  {
    step: "03",
    title: "Cinematic Production",
    detail:
      "Our creative team crafts vertical reels, motion posters, hooks, and brand-safe cultural assets.",
  },
  {
    step: "04",
    title: "Launch & Amplification",
    detail:
      "Synchronized multi-page drops and creator waves put your story into daily audience feeds.",
  },
];

const CATEGORY_ICONS = {
  "short-film-promotions": Film,
  "movie-promotions": Clapperboard,
  "influencer-marketing": Users,
  "meme-marketing": Share2,
  "brand-promotions": Layers,
  "social-media-marketing": Sparkles,
  "political-campaigns": Megaphone,
} as const;

export function HomeClient({
  portfolioHighlights,
}: {
  portfolioHighlights: PortfolioItem[];
}) {
  const featuredProjects = CAMPAIGN_CATEGORIES.slice(0, 4).map((cat) => ({
    project: cat.projects[0],
    imageUrl: cat.heroImage,
  }));

  const quickWhatsApp = buildWhatsAppUrl(
    "Hello Fly High Media, I would like to start a campaign."
  );

  return (
    <div className="studio-vignette relative overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative flex min-h-screen items-center pt-28 pb-20 lg:pt-36 lg:pb-28">
        {/* Ambient Studio Spotlights */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.06, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#FF3B30]/15 blur-[140px]"
          />
          <div className="absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-[#C7CDD4]/10 blur-[140px]" />
          <div className="film-grain absolute inset-0 opacity-35" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 backdrop-blur-md"
              >
                <span className="h-2 w-2 rounded-full bg-[#FF3B30]" />
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#C7CDD4] uppercase">
                  Fly High Media &middot; Digital Studio
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08 }}
                className="font-display mt-6 text-4xl font-bold tracking-tight text-[#F5F7FA] sm:text-6xl lg:text-7xl lg:leading-[1.03]"
              >
                WE MAKE IDEAS{" "}
                <span className="metallic-text">IMPOSSIBLE TO</span>{" "}
                <span className="text-[#FF3B30]">IGNORE.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16 }}
                className="mt-6 max-w-2xl text-base leading-relaxed text-[#C7CDD4] sm:text-lg"
              >
                {BRAND.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24 }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <Link
                  href="/campaigns"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#FF3B30] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F5F7FA] uppercase shadow-[0_0_32px_rgba(255,59,48,0.4)] transition hover:bg-[#e23329]"
                >
                  <span>Explore Campaigns</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/book"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-[#C7CDD4]/30 bg-white/[0.06] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F5F7FA] uppercase backdrop-blur-md transition hover:border-[#F5F7FA]/50 hover:bg-white/[0.12]"
                >
                  <span>Start a Campaign</span>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="mt-10 flex flex-wrap items-center gap-6 text-xs text-[#9299A3]"
              >
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-[#F5F7FA]"
                >
                  <Instagram className="h-4 w-4 text-[#FF3B30]" />
                  <span>Official Instagram: {BRAND.instagramHandle}</span>
                </a>
                <a
                  href={quickWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-[#F5F7FA]"
                >
                  <MessageCircle className="h-4 w-4 text-[#FF3B30]" />
                  <span>WhatsApp: {BRAND.whatsappDisplay}</span>
                </a>
              </motion.div>
            </div>

            {/* Hero Cinematic Visual Stack */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="relative"
              >
                <TiltGlassCard className="p-4 sm:p-5">
                  <CinematicVisualFrame
                    title="Cinema, Creators & Cultural Campaigns"
                    label="STUDIO REEL"
                    styleVariant="theatrical-widescreen"
                    mediaUrl="/images/campaigns/movie-promotions.jpg"
                    aspect="portrait"
                  />
                  <div className="mt-4 flex items-center justify-between px-1">
                    <div>
                      <p className="text-xs font-semibold tracking-[0.16em] text-[#F5F7FA] uppercase">
                        7 Campaign Verticals
                      </p>
                      <p className="mt-0.5 text-xs text-[#9299A3]">
                        Films &middot; Influencers &middot; Brands &middot; Political
                      </p>
                    </div>
                    <Link
                      href="/portfolio"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[11px] font-medium text-[#F5F7FA] transition hover:border-[#FF3B30]/60"
                    >
                      <span>Portfolio</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#FF3B30]" />
                    </Link>
                  </div>
                </TiltGlassCard>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CAMPAIGN CATEGORIES */}
      <section className="relative border-t border-white/10 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#FF3B30] uppercase">
                Campaign Categories
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold text-[#F5F7FA] sm:text-4xl">
                Dedicated Verticals Built For Attention
              </h2>
            </div>
            <Link
              href="/campaigns"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#C7CDD4] uppercase transition hover:text-[#FF3B30]"
            >
              <span>View All Categories</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </RevealSection>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CAMPAIGN_CATEGORIES.map((cat, index) => {
              const Icon =
                CATEGORY_ICONS[cat.slug as keyof typeof CATEGORY_ICONS] ??
                Clapperboard;
              return (
                <RevealSection key={cat.slug} delay={index * 0.05}>
                  <Link href={`/campaigns/${cat.slug}`} className="group block h-full">
                    <TiltGlassCard className="flex h-full flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold tracking-[0.18em] text-[#9299A3] uppercase">
                            {cat.eyebrow}
                          </span>
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-[#FF3B30] transition group-hover:bg-[#FF3B30] group-hover:text-[#F5F7FA]">
                            <Icon className="h-5 w-5" />
                          </div>
                        </div>
                        <h3 className="font-display mt-5 text-xl font-bold text-[#F5F7FA]">
                          {cat.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#9299A3]">
                          {cat.heroDescription}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold tracking-[0.14em] text-[#C7CDD4] uppercase">
                        <span>Explore Category</span>
                        <ArrowUpRight className="h-4 w-4 text-[#FF3B30] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </TiltGlassCard>
                  </Link>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED CAMPAIGNS */}
      <section className="relative border-t border-white/10 bg-[#15171C]/40 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#FF3B30] uppercase">
                Featured Campaigns
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold text-[#F5F7FA] sm:text-4xl">
                Campaign Blueprints &amp; Formats
              </h2>
            </div>
            <Link
              href="/campaigns"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#C7CDD4] uppercase transition hover:text-[#FF3B30]"
            >
              <span>All Campaigns</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </RevealSection>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {featuredProjects.map(({ project, imageUrl }, idx) => (
              <ImageReveal key={project.slug} delay={idx * 0.06}>
                <Link
                  href={`/campaigns/${project.categorySlug}/${project.slug}`}
                  className="group block h-full"
                >
                  <TiltGlassCard className="h-full p-5">
                    <CinematicVisualFrame
                      title={project.title}
                      label={project.accentLabel}
                      styleVariant={project.mediaKind}
                      mediaUrl={imageUrl}
                    />
                    <div className="mt-5 flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold tracking-[0.16em] text-[#FF3B30] uppercase">
                          {project.format}
                        </p>
                        <h3 className="font-display mt-1.5 text-xl font-bold text-[#F5F7FA]">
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
          </div>
        </div>
      </section>

      {/* POPULAR SERVICES */}
      <section className="relative border-t border-white/10 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#FF3B30] uppercase">
                Popular Services
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold text-[#F5F7FA] sm:text-4xl">
                Full-Spectrum Promotional Capabilities
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#C7CDD4] uppercase transition hover:text-[#FF3B30]"
            >
              <span>Explore All Services</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </RevealSection>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service, idx) => (
              <RevealSection key={service.slug} delay={idx * 0.04}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group block h-full"
                >
                  <div className="smoke-glass smoke-glass-hover flex h-full flex-col justify-between rounded-2xl p-5">
                    <div>
                      <span className="text-[11px] font-semibold tracking-[0.16em] text-[#FF3B30] uppercase">
                        0{idx + 1}
                      </span>
                      <h3 className="font-display mt-3 text-lg font-bold text-[#F5F7FA]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#9299A3]">
                        {service.summary}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-[#C7CDD4] transition group-hover:text-[#F5F7FA]">
                      <span>View Service</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#FF3B30]" />
                    </div>
                  </div>
                </Link>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO HIGHLIGHTS */}
      <section className="relative border-t border-white/10 bg-[#15171C]/40 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#FF3B30] uppercase">
                Portfolio Highlights
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold text-[#F5F7FA] sm:text-4xl">
                Official Showcase &amp; Uploaded Media
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-[#C7CDD4] transition hover:border-[#FF3B30]/60 hover:text-[#F5F7FA]"
              >
                <Instagram className="h-3.5 w-3.5 text-[#FF3B30]" />
                <span>{BRAND.instagramHandle}</span>
              </a>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-[#F5F7FA] transition hover:bg-white/15"
              >
                <span>Open Portfolio</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#FF3B30]" />
              </Link>
            </div>
          </RevealSection>

          {portfolioHighlights.length === 0 ? (
            <div className="smoke-glass mt-12 rounded-3xl p-10 text-center">
              <p className="font-display text-xl font-bold text-[#F5F7FA]">
                Live Work Showcase Coming Soon
              </p>
              <p className="mx-auto mt-2 max-w-xl text-sm text-[#9299A3]">
                Our latest campaigns and reels are published on{" "}
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF3B30] underline underline-offset-4"
                >
                  {BRAND.instagramHandle}
                </a>{" "}
                and curated directly into our Portfolio.
              </p>
            </div>
          ) : (
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {portfolioHighlights.slice(0, 3).map((item, idx) => (
                <ImageReveal key={item.id} delay={idx * 0.06}>
                  <Link href={`/portfolio/${item.slug}`} className="group block h-full">
                    <TiltGlassCard className="h-full p-4">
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
                        <h3 className="font-display mt-1 text-lg font-bold text-[#F5F7FA]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-xs text-[#9299A3]">
                          {item.description}
                        </p>
                      </div>
                    </TiltGlassCard>
                  </Link>
                </ImageReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative border-t border-white/10 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#FF3B30] uppercase">
              How It Works
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#F5F7FA] sm:text-4xl">
              From First Brief To Cultural Momentum
            </h2>
          </RevealSection>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((item, idx) => (
              <RevealSection key={item.step} delay={idx * 0.06}>
                <div className="smoke-glass h-full rounded-2xl p-6">
                  <span className="font-display text-3xl font-bold text-[#FF3B30]">
                    {item.step}
                  </span>
                  <h3 className="font-display mt-4 text-lg font-bold text-[#F5F7FA]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9299A3]">
                    {item.detail}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="relative border-t border-white/10 py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="smoke-glass relative overflow-hidden rounded-3xl p-8 sm:p-12 lg:p-16">
              <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#FF3B30]/20 blur-[100px]" />
              <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#FF3B30] uppercase">
                    <Check className="h-4 w-4" />
                    Direct WhatsApp Campaign Desk
                  </span>
                  <h2 className="font-display mt-3 text-3xl font-bold text-[#F5F7FA] sm:text-4xl">
                    Ready To Make Your Next Release Unmissable?
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#C7CDD4] sm:text-base">
                    Build your campaign brief in under two minutes and send it
                    directly to our team at {BRAND.whatsappDisplay}.
                  </p>
                </div>
                <div className="flex flex-col gap-3 lg:col-span-4">
                  <Link
                    href="/book"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF3B30] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F5F7FA] uppercase shadow-[0_0_28px_rgba(255,59,48,0.4)] transition hover:bg-[#e23329]"
                  >
                    <span>Start a Campaign</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={quickWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F5F7FA] uppercase transition hover:bg-white/10"
                  >
                    <MessageCircle className="h-4 w-4 text-[#FF3B30]" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
