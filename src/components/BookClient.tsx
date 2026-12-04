"use client";

import { useSearchParams } from "next/navigation";
import { WhatsAppBookingForm } from "@/components/WhatsAppBookingForm";

export function BookClient() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || "Movie Promotions";

  return <WhatsAppBookingForm defaultCategory={category} />;
}
