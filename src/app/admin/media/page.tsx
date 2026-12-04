"use client";

import { useState, useEffect, useCallback, type FormEvent } from "react";
import Link from "next/link";
import {
  Upload,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ArrowUpRight,
  Lock,
  LogOut,
  Pencil,
  X,
} from "lucide-react";
import { CAMPAIGN_CATEGORIES } from "@/data/campaigns";
import { BRAND } from "@/data/brand";
import type { PortfolioItem, PortfolioMediaType } from "@/lib/media-store";
import type { BookingRecord } from "@/app/api/bookings/route";
import { CinematicVisualFrame } from "@/components/CinematicVisualFrame";

const MEDIA_TYPES: PortfolioMediaType[] = [
  "Promotional Image",
  "Video Preview",
  "Reel / Short",
  "Campaign Poster",
  "Instagram Content",
];

export default function AdminMediaPage() {
  const [authChecking, setAuthChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [accessKey, setAccessKey] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [categorySlug, setCategorySlug] = useState(CAMPAIGN_CATEGORIES[0].slug);
  const [mediaType, setMediaType] =
    useState<PortfolioMediaType>("Promotional Image");
  const [description, setDescription] = useState("");
  const [instagramUrl, setInstagramUrl] = useState<string>(BRAND.instagramUrl);
  const [file, setFile] = useState<File | null>(null);

  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editCategorySlug, setEditCategorySlug] = useState("");
  const [editMediaType, setEditMediaType] =
    useState<PortfolioMediaType>("Promotional Image");
  const [editDescription, setEditDescription] = useState("");
  const [editInstagramUrl, setEditInstagramUrl] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  const loadMedia = useCallback(async () => {
    setLoading(true);
    try {
      const [mediaRes, bookingsRes] = await Promise.all([
        fetch("/api/media"),
        fetch("/api/bookings"),
      ]);
      const mediaData = await mediaRes.json();
      if (Array.isArray(mediaData.items)) {
        setItems(mediaData.items);
      }
      if (bookingsRes.ok) {
        const bookingsData = await bookingsRes.json();
        if (Array.isArray(bookingsData.bookings)) {
          setBookings(bookingsData.bookings);
        }
      }
    } catch {
      setError("Could not load uploaded media.");
    } finally {
      setLoading(false);
    }
  }, []);

  const checkAuth = useCallback(async () => {
    setAuthChecking(true);
    try {
      const res = await fetch("/api/admin/auth");
      const data = await res.json();
      setAuthenticated(Boolean(data.authenticated));
      if (data.authenticated) {
        await loadMedia();
      }
    } catch {
      setAuthenticated(false);
    } finally {
      setAuthChecking(false);
    }
  }, [loadMedia]);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAuthError(null);
    setSigningIn(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessKey }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Invalid admin access key.");
        return;
      }
      setAuthenticated(true);
      setAccessKey("");
      await loadMedia();
    } catch {
      setAuthError("Unable to verify admin access key.");
    } finally {
      setSigningIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setItems([]);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!file) {
      setError("Please select an image or video file to upload.");
      return;
    }

    if (file.size > 1024 * 1024 * 1024) {
      setError("File size exceeds the 1GB limit.");
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("categorySlug", categorySlug);
      formData.append("mediaType", mediaType);
      formData.append("description", description);
      formData.append("instagramUrl", instagramUrl);
      formData.append("file", file);

      const res = await fetch("/api/media", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401) {
          setAuthenticated(false);
        }
        setError(data.error || "Upload failed.");
        return;
      }

      setSuccess(`Uploaded "${data.item.title}" to Portfolio.`);
      setTitle("");
      setDescription("");
      setFile(null);
      await loadMedia();
    } catch {
      setError("Network error while uploading media.");
    } finally {
      setSubmitting(false);
    }
  }

  function startEdit(item: PortfolioItem) {
    setEditingItem(item);
    setEditTitle(item.title);
    setEditCategorySlug(item.categorySlug);
    setEditMediaType(item.mediaType);
    setEditDescription(item.description);
    setEditInstagramUrl(item.instagramUrl);
    setError(null);
    setSuccess(null);
  }

  async function handleSaveEdit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editingItem) return;
    setSavingEdit(true);
    setError(null);
    try {
      const res = await fetch(`/api/media/${editingItem.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editTitle,
          categorySlug: editCategorySlug,
          mediaType: editMediaType,
          description: editDescription,
          instagramUrl: editInstagramUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to update item.");
        return;
      }
      setItems((prev) =>
        prev.map((i) => (i.id === editingItem.id ? data.item : i))
      );
      setEditingItem(null);
      setSuccess(`Updated "${data.item.title}".`);
    } catch {
      setError("Network error while saving changes.");
    } finally {
      setSavingEdit(false);
    }
  }

  async function handleDelete(id: string) {
    setError(null);
    setSuccess(null);
    try {
      const res = await fetch(`/api/media/${id}`, { method: "DELETE" });
      if (!res.ok) {
        if (res.status === 401) setAuthenticated(false);
        setError("Failed to delete item.");
        return;
      }
      setItems((prev) => prev.filter((item) => item.id !== id));
      setSuccess("Deleted item from Portfolio.");
    } catch {
      setError("Network error while deleting item.");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/15 bg-[#090A0D]/80 px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#9299A3]/60 transition focus:border-[#FF3B30] focus:outline-none";

  if (authChecking) {
    return (
      <div className="studio-vignette flex min-h-screen items-center justify-center pt-24">
        <p className="text-sm text-[#9299A3]">Verifying admin access...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="studio-vignette flex min-h-screen items-center justify-center px-4 pt-28 pb-20">
        <div className="smoke-glass w-full max-w-md rounded-3xl p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FF3B30]/40 bg-[#FF3B30]/15 text-[#FF3B30]">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="font-display mt-5 text-2xl font-bold text-[#F5F7FA]">
            Admin Portfolio Access
          </h1>
          <p className="mt-2 text-sm text-[#9299A3]">
            Only authorized Fly High Media administrators can upload, edit, or
            remove portfolio work.
          </p>

          {authError && (
            <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#FF3B30]/50 bg-[#FF3B30]/15 px-3.5 py-2.5 text-xs text-[#F5F7FA]">
              <AlertCircle className="h-4 w-4 shrink-0 text-[#FF3B30]" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-[#C7CDD4] uppercase">
                Admin Access Key
              </label>
              <input
                type="password"
                value={accessKey}
                onChange={(e) => setAccessKey(e.target.value)}
                placeholder="Enter admin access key"
                className={inputClass}
                required
              />
            </div>

            <button
              type="submit"
              disabled={signingIn}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF3B30] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#F5F7FA] uppercase transition hover:bg-[#e23329] disabled:opacity-60"
            >
              <Lock className="h-4 w-4" />
              <span>{signingIn ? "Signing In..." : "Unlock Admin Studio"}</span>
            </button>
          </form>

          <div className="mt-6 border-t border-white/10 pt-4 text-center">
            <Link
              href="/portfolio"
              className="text-xs font-medium text-[#9299A3] hover:text-[#F5F7FA]"
            >
              &larr; Back to Public Portfolio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="studio-vignette min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF3B30]/40 bg-[#FF3B30]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#FF3B30] uppercase">
              Admin Only &middot; Portfolio Manager
            </span>
            <h1 className="font-display mt-4 text-3xl font-bold text-[#F5F7FA] sm:text-4xl">
              Upload &amp; Manage Portfolio Work
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#9299A3]">
              Upload your completed work across sectors (films, influencers,
              memes, brands, social media, and political campaigns). Visitors
              see these in read-only mode on the Portfolio.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-[#F5F7FA] transition hover:border-[#FF3B30]/60"
            >
              <span>View Portfolio</span>
              <ArrowUpRight className="h-4 w-4 text-[#FF3B30]" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-[#C7CDD4] transition hover:border-[#FF3B30]/60 hover:text-[#F5F7FA]"
            >
              <LogOut className="h-4 w-4 text-[#FF3B30]" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Upload Form */}
        <div className="smoke-glass mt-10 rounded-3xl p-6 sm:p-8">
          {error && (
            <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-[#FF3B30]/50 bg-[#FF3B30]/15 px-4 py-3 text-sm text-[#F5F7FA]">
              <AlertCircle className="h-4 w-4 shrink-0 text-[#FF3B30]" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm text-[#F5F7FA]">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF3B30]" />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-[#C7CDD4] uppercase">
                  Project / Work Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Film Title Motion Poster"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-[#C7CDD4] uppercase">
                  Sector / Campaign Category *
                </label>
                <select
                  value={categorySlug}
                  onChange={(e) => setCategorySlug(e.target.value)}
                  className={inputClass}
                >
                  {CAMPAIGN_CATEGORIES.map((cat) => (
                    <option
                      key={cat.slug}
                      value={cat.slug}
                      className="bg-[#15171C]"
                    >
                      {cat.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-[#C7CDD4] uppercase">
                  Media Format *
                </label>
                <select
                  value={mediaType}
                  onChange={(e) =>
                    setMediaType(e.target.value as PortfolioMediaType)
                  }
                  className={inputClass}
                >
                  {MEDIA_TYPES.map((type) => (
                    <option key={type} value={type} className="bg-[#15171C]">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-[#C7CDD4] uppercase">
                  Instagram Post / Reel URL
                </label>
                <input
                  type="url"
                  value={instagramUrl}
                  onChange={(e) => setInstagramUrl(e.target.value)}
                  placeholder="https://www.instagram.com/flyhighmedia.in/"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-[#C7CDD4] uppercase">
                Description
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the work done for this campaign..."
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-[#C7CDD4] uppercase">
                Image or Video File (JPG, PNG, WEBP, GIF, MP4, WEBM, MOV &middot; Max 1GB) *
              </label>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                className="block w-full cursor-pointer rounded-xl border border-dashed border-white/25 bg-white/[0.03] px-4 py-4 text-xs text-[#C7CDD4] file:mr-4 file:rounded-lg file:border-0 file:bg-[#FF3B30] file:px-4 file:py-2 file:text-xs file:font-semibold file:text-[#F5F7FA]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF3B30] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F5F7FA] uppercase transition hover:bg-[#e23329] disabled:opacity-60"
            >
              <Upload className="h-4 w-4" />
              <span>{submitting ? "Uploading..." : "Upload to Portfolio"}</span>
            </button>
          </form>
        </div>

        {/* Edit Modal */}
        {editingItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-md">
            <div className="smoke-glass w-full max-w-lg rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
                  Edit Portfolio Item
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="rounded-lg p-1.5 text-[#9299A3] hover:bg-white/10 hover:text-[#F5F7FA]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <form onSubmit={handleSaveEdit} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#C7CDD4] uppercase">
                    Title
                  </label>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className={inputClass}
                    required
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#C7CDD4] uppercase">
                      Sector / Category
                    </label>
                    <select
                      value={editCategorySlug}
                      onChange={(e) => setEditCategorySlug(e.target.value)}
                      className={inputClass}
                    >
                      {CAMPAIGN_CATEGORIES.map((cat) => (
                        <option
                          key={cat.slug}
                          value={cat.slug}
                          className="bg-[#15171C]"
                        >
                          {cat.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#C7CDD4] uppercase">
                      Format
                    </label>
                    <select
                      value={editMediaType}
                      onChange={(e) =>
                        setEditMediaType(e.target.value as PortfolioMediaType)
                      }
                      className={inputClass}
                    >
                      {MEDIA_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-[#15171C]">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#C7CDD4] uppercase">
                    Instagram URL
                  </label>
                  <input
                    type="url"
                    value={editInstagramUrl}
                    onChange={(e) => setEditInstagramUrl(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#C7CDD4] uppercase">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingItem(null)}
                    className="rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-[#C7CDD4]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingEdit}
                    className="rounded-xl bg-[#FF3B30] px-5 py-2.5 text-xs font-semibold text-[#F5F7FA] uppercase"
                  >
                    {savingEdit ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Uploaded Items List */}
        <div className="mt-14">
          <h2 className="font-display text-2xl font-bold text-[#F5F7FA]">
            Uploaded Portfolio Works ({items.length})
          </h2>

          {loading ? (
            <p className="mt-4 text-sm text-[#9299A3]">Loading uploads...</p>
          ) : items.length === 0 ? (
            <div className="smoke-glass mt-6 rounded-2xl p-8 text-center text-sm text-[#9299A3]">
              No portfolio work uploaded yet. Use the form above to upload your
              images or videos.
            </div>
          ) : (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="smoke-glass flex flex-col justify-between rounded-2xl p-4"
                >
                  <div>
                    <CinematicVisualFrame
                      title={item.title}
                      label={item.mediaType}
                      mediaUrl={item.mediaUrl}
                      mimeType={item.mimeType}
                    />
                    <div className="mt-4">
                      <span className="text-[11px] font-semibold tracking-[0.14em] text-[#FF3B30] uppercase">
                        {item.category}
                      </span>
                      <h3 className="font-display mt-1 text-lg font-bold text-[#F5F7FA]">
                        {item.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-[#9299A3]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                    <Link
                      href={`/portfolio/${item.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#C7CDD4] hover:text-[#F5F7FA]"
                    >
                      <span>View</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(item)}
                        className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-[#C7CDD4] transition hover:text-[#F5F7FA]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#FF3B30]/40 bg-[#FF3B30]/10 px-2.5 py-1.5 text-xs font-medium text-[#FF3B30] transition hover:bg-[#FF3B30] hover:text-[#F5F7FA]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Campaign Inquiries */}
        <div className="mt-16 border-t border-white/10 pt-12">
          <h2 className="font-display text-2xl font-bold text-[#F5F7FA]">
            Campaign Inquiries ({bookings.length})
          </h2>
          {bookings.length === 0 ? (
            <div className="smoke-glass mt-6 rounded-2xl p-8 text-center text-sm text-[#9299A3]">
              No campaign inquiries submitted yet.
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {bookings.map((b) => (
                <div
                  key={b.reference}
                  className="smoke-glass rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold tracking-[0.14em] text-[#FF3B30] uppercase">
                      {b.reference} &middot; {b.campaignCategory}
                    </span>
                    <span className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-[#C7CDD4]">
                      {b.whatsappDelivered
                        ? "Sent via WhatsApp API"
                        : "Saved in Backend"}
                    </span>
                  </div>
                  <div className="mt-3 grid gap-2 text-xs text-[#C7CDD4] sm:grid-cols-3">
                    <p>
                      <strong className="text-[#F5F7FA]">Name:</strong> {b.name}
                    </p>
                    <p>
                      <strong className="text-[#F5F7FA]">Phone:</strong> {b.phone}
                    </p>
                    <p>
                      <strong className="text-[#F5F7FA]">Email:</strong> {b.email}
                    </p>
                    <p>
                      <strong className="text-[#F5F7FA]">Budget:</strong> {b.budget}
                    </p>
                    <p>
                      <strong className="text-[#F5F7FA]">Duration:</strong> {b.duration}
                    </p>
                    <p>
                      <strong className="text-[#F5F7FA]">Platforms:</strong>{" "}
                      {b.platforms.join(", ")}
                    </p>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#9299A3]">
                    {b.requirements}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
