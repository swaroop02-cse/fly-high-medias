import type { Metadata } from "next";
import { Instagram, MessageCircle, ArrowUpRight } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/data/brand";
import { RevealSection } from "@/components/MotionPrimitives";
import { WhatsAppBookingForm } from "@/components/WhatsAppBookingForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Fly High Media on WhatsApp (+91 9542147096) or Instagram (@flyhighmedia.in) to launch your next campaign.",
};

export default function ContactPage() {
  const directWhatsApp = buildWhatsAppUrl(
    "Hello Fly High Media, I would like to connect regarding a campaign."
  );

  return (
    <div className="studio-vignette min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealSection className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF3B30]/40 bg-[#FF3B30]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#FF3B30] uppercase">
            Contact Fly High Media
          </span>
          <h1 className="font-display mt-5 text-4xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-6xl">
            LET&apos;S BUILD SOMETHING IMPOSSIBLE TO IGNORE.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#C7CDD4] sm:text-lg">
            Reach our verified campaign desk directly on WhatsApp or explore our
            latest work on Instagram.
          </p>
        </RevealSection>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <a
            href={directWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="smoke-glass smoke-glass-hover group flex items-center justify-between rounded-2xl p-6"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FF3B30]/40 bg-[#FF3B30]/15 text-[#FF3B30]">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#9299A3] uppercase">
                  Official WhatsApp
                </p>
                <p className="font-display mt-1 text-xl font-bold text-[#F5F7FA]">
                  {BRAND.whatsappDisplay}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-5 w-5 text-[#FF3B30] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="smoke-glass smoke-glass-hover group flex items-center justify-between rounded-2xl p-6"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-[#F5F7FA]">
                <Instagram className="h-6 w-6 text-[#FF3B30]" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#9299A3] uppercase">
                  Official Instagram
                </p>
                <p className="font-display mt-1 text-xl font-bold text-[#F5F7FA]">
                  {BRAND.instagramHandle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-5 w-5 text-[#FF3B30] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="mt-14">
          <WhatsAppBookingForm
            heading="Send a Campaign Inquiry"
            subheading="Fill out the form below to generate a reference number and open WhatsApp with your structured brief."
          />
        </div>
      </div>
    </div>
  );
}
