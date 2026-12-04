import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import fs from "fs/promises";
import path from "path";
import {
  readUploadedItems,
  writeUploadedItems,
  UPLOAD_DIR,
  type PortfolioMediaType,
} from "@/lib/media-store";
import { CAMPAIGN_CATEGORIES } from "@/data/campaigns";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const isAdmin = await isAdminAuthenticated();
    if (!isAdmin) {
      return NextResponse.json(
        { error: "Unauthorized. Admin sign-in is required." },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    const body = await request.json();
    const items = await readUploadedItems();
    const index = items.findIndex((item) => item.id === id);

    if (index === -1) {
      return NextResponse.json(
        { error: "Uploaded media item not found." },
        { status: 404 }
      );
    }

    const current = items[index];
    const nextTitle = String(body?.title ?? current.title).trim();
    const nextCategorySlug = String(
      body?.categorySlug ?? current.categorySlug
    ).trim();
    const matchedCategory = CAMPAIGN_CATEGORIES.find(
      (c) => c.slug === nextCategorySlug
    );

    if (!nextTitle || nextTitle.length < 2) {
      return NextResponse.json(
        { error: "Title must be at least 2 characters." },
        { status: 400 }
      );
    }

    if (!matchedCategory) {
      return NextResponse.json(
        { error: "Invalid campaign category." },
        { status: 400 }
      );
    }

    const updated = {
      ...current,
      title: nextTitle,
      category: matchedCategory.title,
      categorySlug: matchedCategory.slug,
      mediaType: (String(
        body?.mediaType ?? current.mediaType
      ).trim() || current.mediaType) as PortfolioMediaType,
      description: String(
        body?.description ?? current.description
      ).trim(),
      instagramUrl:
        String(body?.instagramUrl ?? current.instagramUrl).trim() ||
        current.instagramUrl,
    };

    items[index] = updated;
    await writeUploadedItems(items);

    revalidatePath("/");
    revalidatePath("/portfolio");
    revalidatePath(`/campaigns/${updated.categorySlug}`);

    return NextResponse.json({ item: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to update media item." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const isAdmin = await isAdminAuthenticated();
    if (!isAdmin) {
      return NextResponse.json(
        { error: "Unauthorized. Admin sign-in is required." },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    const items = await readUploadedItems();
    const target = items.find((item) => item.id === id);

    if (!target) {
      return NextResponse.json(
        { error: "Uploaded media item not found." },
        { status: 404 }
      );
    }

    if (target.mediaUrl && target.mediaUrl.startsWith("/uploads/")) {
      const fileName = path.basename(target.mediaUrl);
      const filePath = path.join(UPLOAD_DIR, fileName);
      await fs.unlink(filePath).catch(() => undefined);
    }

    const remaining = items.filter((item) => item.id !== id);
    await writeUploadedItems(remaining);

    revalidatePath("/");
    revalidatePath("/portfolio");
    revalidatePath(`/campaigns/${target.categorySlug}`);

    return NextResponse.json({ deleted: id });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete media item." },
      { status: 500 }
    );
  }
}
