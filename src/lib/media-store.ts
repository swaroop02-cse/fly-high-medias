import fs from "fs/promises";
import path from "path";

export type PortfolioMediaType =
  | "Promotional Image"
  | "Video Preview"
  | "Reel / Short"
  | "Campaign Poster"
  | "Instagram Content";

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  mediaType: PortfolioMediaType;
  description: string;
  instagramUrl: string;
  mediaUrl?: string;
  mimeType?: string;
  isUploaded: boolean;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "portfolio-media.json");
export const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

export const DEFAULT_PORTFOLIO_ITEMS: PortfolioItem[] = [];

async function ensureStorage(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
}

export async function readUploadedItems(): Promise<PortfolioItem[]> {
  try {
    await ensureStorage();
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function writeUploadedItems(items: PortfolioItem[]): Promise<void> {
  await ensureStorage();
  await fs.writeFile(DATA_FILE, JSON.stringify(items, null, 2), "utf-8");
}

export async function getAllPortfolioItems(): Promise<PortfolioItem[]> {
  return readUploadedItems();
}

export async function getPortfolioItemBySlug(
  slug: string
): Promise<PortfolioItem | undefined> {
  const all = await getAllPortfolioItems();
  return all.find((item) => item.slug === slug);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}
