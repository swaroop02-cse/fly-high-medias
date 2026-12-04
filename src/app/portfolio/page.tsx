import type { Metadata } from "next";
import { getAllPortfolioItems } from "@/lib/media-store";
import { PortfolioClient } from "@/components/PortfolioClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore Fly High Media's promotional images, video previews, reels, campaign posters, and official Instagram content.",
};

export default async function PortfolioPage() {
  const items = await getAllPortfolioItems();
  return <PortfolioClient items={items} />;
}
