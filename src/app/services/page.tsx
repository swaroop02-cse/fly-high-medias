import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/services";
import { RevealSection, TiltGlassCard } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Fly High Media services: Movie Promotions, Short Film Promotions, Influencer Marketing, Meme Marketing, Brand Promotions, Social Media Marketing, Product Launch Promotions, and Content Creation.",
};

export default function ServicesPage() {
  return (
    <div className="studio-vignette min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealSection className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF3B30]/40 bg-[#FF3B30]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#FF3B30] uppercase">
            Agency Services
          </span>
          <h1 className="font-display mt-5 text-4xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-6xl">
            CREATIVE &amp; ENTERTAINMENT SERVICES.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#C7CDD4] sm:text-lg">
            Eight focused capabilities designed to launch films, grow brands,
            mobilize creators, and build cultural momentum.
          </p>
        </RevealSection>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service, idx) => (
            <RevealSection key={service.slug} delay={idx * 0.04}>
              <TiltGlassCard className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.18em] text-[#FF3B30] uppercase">
                      0{idx + 1} &middot; {service.tagline}
                    </span>
                  </div>
                  <h2 className="font-display mt-3 text-2xl font-bold text-[#F5F7FA]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#C7CDD4]">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {service.deliverables.slice(0, 3).map((d) => (
                      <li
                        key={d}
                        className="flex items-center gap-2.5 text-xs text-[#9299A3]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#FF3B30]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#F5F7FA] uppercase transition hover:bg-white/15"
                  >
                    <span>Service Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#FF3B30]" />
                  </Link>
                  <Link
                    href={`/book?category=${encodeURIComponent(service.campaignCategoryName)}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FF3B30] px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#F5F7FA] uppercase transition hover:bg-[#e23329]"
                  >
                    <span>Book Now</span>
                  </Link>
                </div>
              </TiltGlassCard>
            </RevealSection>
          ))}
        </div>
      </div>
    </div>
  );
}
