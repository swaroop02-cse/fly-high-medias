import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, Instagram } from "lucide-react";
import { CAMPAIGN_CATEGORIES, getProjectBySlugs } from "@/data/campaigns";
import { RevealSection, ImageReveal } from "@/components/MotionPrimitives";
import { CinematicVisualFrame } from "@/components/CinematicVisualFrame";
import { WhatsAppBookingForm } from "@/components/WhatsAppBookingForm";

export function generateStaticParams() {
  return CAMPAIGN_CATEGORIES.flatMap((cat) =>
    cat.projects.map((p) => ({ category: cat.slug, slug: p.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const result = getProjectBySlugs(category, slug);
  if (!result) return { title: "Campaign Project Not Found" };
  return {
    title: `${result.project.title} | ${result.category.title}`,
    description: result.project.summary,
  };
}

export default async function CampaignProjectDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category: categorySlug, slug } = await params;
  const result = getProjectBySlugs(categorySlug, slug);
  if (!result) {
    notFound();
  }

  const { category, project } = result;

  return (
    <div className="studio-vignette min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#9299A3] uppercase">
            <Link href="/campaigns" className="hover:text-[#F5F7FA]">
              Campaigns
            </Link>
            <span>/</span>
            <Link
              href={`/campaigns/${category.slug}`}
              className="hover:text-[#F5F7FA]"
            >
              {category.title}
            </Link>
            <span>/</span>
            <span className="text-[#FF3B30]">{project.title}</span>
          </div>

          <h1 className="font-display mt-5 text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 text-base text-[#C7CDD4] sm:text-lg">
            {project.subtitle}
          </p>
        </RevealSection>

        <ImageReveal className="mt-10">
          <CinematicVisualFrame
            title={project.title}
            label={project.accentLabel}
            styleVariant={project.mediaKind}
            mediaUrl={category.heroImage}
            aspect="wide"
          />
        </ImageReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <RevealSection className="space-y-8 lg:col-span-7">
            <div className="smoke-glass rounded-2xl p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#FF3B30] uppercase">
                Campaign Blueprint
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#C7CDD4]">
                {project.summary}
              </p>

              <h2 className="font-display mt-8 text-xl font-bold text-[#F5F7FA]">
                Execution Approach
              </h2>
              <ul className="mt-4 space-y-3">
                {project.approach.map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm text-[#C7CDD4]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF3B30]" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealSection>

          <RevealSection delay={0.08} className="space-y-6 lg:col-span-5">
            <div className="smoke-glass rounded-2xl p-6">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#FF3B30] uppercase">
                Format &amp; Platforms
              </p>
              <p className="mt-2 text-sm font-semibold text-[#F5F7FA]">
                {project.format}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.platforms.map((p) => (
                  <span
                    key={p}
                    className="rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs text-[#C7CDD4]"
                  >
                    {p}
                  </span>
                ))}
              </div>

              <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-[#FF3B30] uppercase">
                Deliverables
              </p>
              <ul className="mt-3 space-y-2">
                {project.deliverables.map((d) => (
                  <li key={d} className="text-sm text-[#C7CDD4]">
                    &bull; {d}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5">
                <a
                  href="#project-booking"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF3B30] px-4 py-3 text-xs font-semibold tracking-[0.14em] text-[#F5F7FA] uppercase transition hover:bg-[#e23329]"
                >
                  <span>Book Similar Campaign</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={project.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-medium text-[#C7CDD4] transition hover:text-[#F5F7FA]"
                >
                  <Instagram className="h-4 w-4 text-[#FF3B30]" />
                  <span>View @flyhighmedia.in</span>
                </a>
              </div>
            </div>
          </RevealSection>
        </div>

        <section id="project-booking" className="mt-20 scroll-mt-28">
          <WhatsAppBookingForm
            defaultCategory={category.title}
            heading={`Book a Campaign Like "${project.title}"`}
            subheading="Customize your requirements below and send your inquiry directly to our WhatsApp desk."
          />
        </section>
      </div>
    </div>
  );
}
