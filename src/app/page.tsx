import { HomeClient } from "@/components/HomeClient";
import { getAllPortfolioItems } from "@/lib/media-store";

export const revalidate = 60;

export default async function HomePage() {
  const portfolioItems = await getAllPortfolioItems();
  return <HomeClient portfolioHighlights={portfolioItems} />;
}
