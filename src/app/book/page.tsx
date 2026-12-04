import type { Metadata } from "next";
import { Suspense } from "react";
import { BookClient } from "@/components/BookClient";
import { WhatsAppBookingForm } from "@/components/WhatsAppBookingForm";
import { RevealSection } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Start a Campaign",
  description:
    "Book a movie promotion, short film campaign, influencer collaboration, meme marketing, political campaign, or brand promotion with Fly High Media.",
};

export default function BookCampaignPage() {
  return (
    <div className="studio-vignette min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <RevealSection className="mb-10 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF3B30]/40 bg-[#FF3B30]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#FF3B30] uppercase">
            Campaign Booking Desk
          </span>
          <h1 className="font-display mt-5 text-4xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl">
            START A CAMPAIGN.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#C7CDD4]">
            Share your requirements below. Your brief is validated and sent
            directly from our website without leaving this page.
          </p>
        </RevealSection>

        <Suspense fallback={<WhatsAppBookingForm defaultCategory="Movie Promotions" />}>
          <BookClient />
        </Suspense>
      </div>
    </div>
  );
}
