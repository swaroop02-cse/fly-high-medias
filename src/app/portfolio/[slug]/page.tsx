import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Instagram } from "lucide-react";
import { getPortfolioItemBySlug } from "@/lib/media-store";
import { RevealSection, ImageReveal } from "@/components/MotionPrimitives";
import { CinematicVisualFrame } from "@/components/CinematicVisualFrame";
import { WhatsAppBookingForm } from "@/components/WhatsAppBookingForm";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await getPortfolioItemBySlug(slug);
  if (!item) return { title: "Project Not Found" };
  return {
    title: item.title,
    description: item.description,
  };
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await getPortfolioItemBySlug(slug);
  if (!item) {
    notFound();
  }

  return (
    <div className="studio-vignette min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#9299A3] uppercase">
            <Link href="/portfolio" className="hover:text-[#F5F7FA]">
              Portfolio
            </Link>
            <span>/</span>
            <Link
              href={`/campaigns/${item.categorySlug}`}
              className="hover:text-[#F5F7FA]"
            >
              {item.category}
            </Link>
            <span>/</span>
            <span className="text-[#FF3B30]">{item.mediaType}</span>
          </div>

          <h1 className="font-display mt-5 text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl">
            {item.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#C7CDD4]">
            {item.description}
          </p>
        </RevealSection>

        <ImageReveal className="mt-10">
          <CinematicVisualFrame
            title={item.title}
            label={item.mediaType}
            mediaUrl={item.mediaUrl}
            mimeType={item.mimeType}
            aspect="wide"
          />
        </ImageReveal>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-white/10 py-6">
          <div className="flex flex-wrap gap-6 text-sm">
            <div>
              <span className="block text-[11px] font-semibold tracking-[0.16em] text-[#9299A3] uppercase">
                Category
              </span>
              <Link
                href={`/campaigns/${item.categorySlug}`}
                className="font-semibold text-[#F5F7FA] hover:text-[#FF3B30]"
              >
                {item.category}
              </Link>
            </div>
            <div>
              <span className="block text-[11px] font-semibold tracking-[0.16em] text-[#9299A3] uppercase">
                Format
              </span>
              <span className="font-semibold text-[#F5F7FA]">
                {item.mediaType}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={item.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-[#F5F7FA] transition hover:border-[#FF3B30]/60"
            >
              <Instagram className="h-4 w-4 text-[#FF3B30]" />
              <span>View on Instagram</span>
            </a>
            <a
              href="#portfolio-booking"
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF3B30] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#F5F7FA] uppercase transition hover:bg-[#e23329]"
            >
              <span>Book Similar Campaign</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <section id="portfolio-booking" className="mt-16 scroll-mt-28">
          <WhatsAppBookingForm
            defaultCategory={item.category}
            heading={`Book a ${item.category} Campaign`}
            subheading="Share your campaign brief below and send it directly to Fly High Media on WhatsApp."
          />
        </section>
      </div>
    </div>
  );
}
