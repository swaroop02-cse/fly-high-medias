import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import {
  getAllPortfolioItems,
  readUploadedItems,
  writeUploadedItems,
  UPLOAD_DIR,
  slugify,
  type PortfolioItem,
  type PortfolioMediaType,
} from "@/lib/media-store";
import { CAMPAIGN_CATEGORIES } from "@/data/campaigns";
import { isAdminAuthenticated } from "@/lib/admin-auth";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024; // 50MB

export async function GET() {
  try {
    const items = await getAllPortfolioItems();
    return NextResponse.json({ items });
  } catch {
    return NextResponse.json(
      { error: "Failed to load portfolio items." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const isAdmin = await isAdminAuthenticated();
    if (!isAdmin) {
      return NextResponse.json(
        { error: "Unauthorized. Admin sign-in is required." },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const title = String(formData.get("title") ?? "").trim();
    const categorySlug = String(formData.get("categorySlug") ?? "").trim();
    const mediaType = String(formData.get("mediaType") ?? "Promotional Image").trim() as PortfolioMediaType;
    const description = String(formData.get("description") ?? "").trim();
    const instagramUrlRaw = String(formData.get("instagramUrl") ?? "").trim();
    const file = formData.get("file");

    if (!title || title.length < 2) {
      return NextResponse.json(
        { error: "Please provide a valid title (at least 2 characters)." },
        { status: 400 }
      );
    }

    const matchedCategory = CAMPAIGN_CATEGORIES.find(
      (c) => c.slug === categorySlug
    );
    if (!matchedCategory) {
      return NextResponse.json(
        { error: "Please select a valid campaign category." },
        { status: 400 }
      );
    }

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json(
        { error: "Please select an image or video file to upload." },
        { status: 400 }
      );
    }

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json(
        {
          error:
            "Unsupported file type. Allowed formats: JPG, PNG, WEBP, GIF, MP4, WEBM, MOV.",
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: "File size exceeds the 50MB limit." },
        { status: 400 }
      );
    }

    let instagramUrl = "https://www.instagram.com/flyhighmedia.in/";
    if (instagramUrlRaw) {
      try {
        const parsed = new URL(instagramUrlRaw);
        if (parsed.protocol === "https:" || parsed.protocol === "http:") {
          instagramUrl = parsed.toString();
        }
      } catch {
        return NextResponse.json(
          { error: "Instagram URL must be a valid http/https URL." },
          { status: 400 }
        );
      }
    }

    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const ext = path.extname(file.name).toLowerCase().replace(/[^a-z0-9.]/g, "") || ".bin";
    const id = crypto.randomUUID();
    const safeFileName = `${Date.now()}-${slugify(title) || "media"}-${id.slice(0, 6)}${ext}`;
    const targetPath = path.join(UPLOAD_DIR, safeFileName);

    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(targetPath, buffer);

    const newItem: PortfolioItem = {
      id,
      slug: `${slugify(title) || "project"}-${id.slice(0, 6)}`,
      title,
      category: matchedCategory.title,
      categorySlug: matchedCategory.slug,
      mediaType,
      description:
        description ||
        `${matchedCategory.title} showcase uploaded to the Fly High Media portfolio.`,
      instagramUrl,
      mediaUrl: `/uploads/${safeFileName}`,
      mimeType: file.type,
      isUploaded: true,
      createdAt: new Date().toISOString(),
    };

    const existing = await readUploadedItems();
    await writeUploadedItems([newItem, ...existing]);

    revalidatePath("/");
    revalidatePath("/portfolio");
    revalidatePath(`/campaigns/${matchedCategory.slug}`);

    return NextResponse.json({ item: newItem }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to upload media file." },
      { status: 500 }
    );
  }
}
