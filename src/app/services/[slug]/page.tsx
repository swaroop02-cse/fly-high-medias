import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { RevealSection } from "@/components/MotionPrimitives";
import { WhatsAppBookingForm } from "@/components/WhatsAppBookingForm";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  return (
    <div className="studio-vignette min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <Link
            href="/services"
            className="text-xs font-semibold tracking-[0.18em] text-[#9299A3] uppercase transition hover:text-[#F5F7FA]"
          >
            &larr; All Services
          </Link>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#FF3B30]/40 bg-[#FF3B30]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#FF3B30] uppercase">
            {service.tagline}
          </div>
          <h1 className="font-display mt-5 text-4xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-6xl">
            {service.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#C7CDD4] sm:text-lg">
            {service.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#service-booking"
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF3B30] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F5F7FA] uppercase shadow-[0_0_28px_rgba(255,59,48,0.35)] transition hover:bg-[#e23329]"
            >
              <span>Book {service.title}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            {service.relatedCampaignSlug && (
              <Link
                href={`/campaigns/${service.relatedCampaignSlug}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F5F7FA] uppercase transition hover:bg-white/[0.12]"
              >
                <span>View Campaign Blueprint</span>
              </Link>
            )}
          </div>
        </RevealSection>

        <div className="mt-16 grid gap-8 lg:grid-cols-12">
          <RevealSection className="space-y-6 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-[#F5F7FA]">
              What We Execute
            </h2>
            <div className="space-y-4">
              {service.whatWeDo.map((item, idx) => (
                <div key={item.title} className="smoke-glass rounded-2xl p-6">
                  <span className="text-xs font-bold text-[#FF3B30]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display mt-1.5 text-lg font-bold text-[#F5F7FA]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9299A3]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection delay={0.08} className="space-y-6 lg:col-span-5">
            <div className="smoke-glass rounded-2xl p-6">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#FF3B30] uppercase">
                Ideal For
              </p>
              <ul className="mt-4 space-y-2.5">
                {service.idealFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#C7CDD4]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF3B30]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-7 text-xs font-semibold tracking-[0.18em] text-[#FF3B30] uppercase">
                Key Deliverables
              </p>
              <ul className="mt-4 space-y-2">
                {service.deliverables.map((d) => (
                  <li key={d} className="text-sm text-[#C7CDD4]">
                    &bull; {d}
                  </li>
                ))}
              </ul>

              <p className="mt-7 text-xs font-semibold tracking-[0.18em] text-[#FF3B30] uppercase">
                Platforms Covered
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {service.platforms.map((p) => (
                  <span
                    key={p}
                    className="rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1 text-xs text-[#C7CDD4]"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </RevealSection>
        </div>

        <section id="service-booking" className="mt-20 scroll-mt-28">
          <WhatsAppBookingForm
            defaultCategory={service.campaignCategoryName}
            heading={`Book ${service.title}`}
            subheading="Fill out your campaign details below and send your inquiry directly to our WhatsApp desk."
          />
        </section>
      </div>
    </div>
  );
}
