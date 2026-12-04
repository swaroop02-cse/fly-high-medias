"use client";

import Image from "next/image";
import { Film, Clapperboard, Play, Sparkles, Layers, Share2 } from "lucide-react";
import type { HeroVisualStyle } from "@/data/campaigns";

interface CinematicVisualFrameProps {
  title: string;
  label: string;
  styleVariant?: HeroVisualStyle | "video" | "poster" | "reel" | "campaign";
  mediaUrl?: string;
  mimeType?: string;
  aspect?: "video" | "portrait" | "wide";
}

export function CinematicVisualFrame({
  title,
  label,
  styleVariant = "spotlight-reel",
  mediaUrl,
  mimeType,
  aspect = "video",
}: CinematicVisualFrameProps) {
  const aspectClass =
    aspect === "portrait"
      ? "aspect-[4/5]"
      : aspect === "wide"
        ? "aspect-[16/8]"
        : "aspect-video";

  if (mediaUrl) {
    const isVideo =
      mimeType?.startsWith("video/") ||
      /\.(mp4|webm|mov)$/i.test(mediaUrl);

    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-white/15 bg-[#090A0D] ${aspectClass}`}
      >
        {isVideo ? (
          <video
            src={mediaUrl}
            controls
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
        ) : (
          <Image
            src={mediaUrl}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A0D]/80 via-transparent to-transparent" />
        <span className="pointer-events-none absolute top-3 left-3 rounded-full border border-white/20 bg-[#090A0D]/75 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#F5F7FA] uppercase backdrop-blur-md">
          {label}
        </span>
      </div>
    );
  }

  const Icon =
    styleVariant === "theatrical-widescreen" || styleVariant === "video"
      ? Clapperboard
      : styleVariant === "spotlight-reel" || styleVariant === "reel"
        ? Film
        : styleVariant === "creator-grid"
          ? Sparkles
          : styleVariant === "viral-pulse"
            ? Share2
            : styleVariant === "brand-monolith" || styleVariant === "poster"
              ? Layers
              : Play;

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#111318] p-5 ${aspectClass}`}
    >
      {/* Procedural dark-studio lighting */}
      <div
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          background:
            styleVariant === "theatrical-widescreen"
              ? "radial-gradient(circle at 20% 20%, rgba(255,59,48,0.22), transparent 50%), radial-gradient(circle at 85% 80%, rgba(199,205,212,0.12), transparent 45%), linear-gradient(135deg, #090A0D 0%, #15171C 100%)"
              : styleVariant === "creator-grid"
                ? "radial-gradient(circle at 80% 20%, rgba(255,59,48,0.18), transparent 48%), radial-gradient(circle at 15% 85%, rgba(199,205,212,0.14), transparent 50%), linear-gradient(160deg, #0B0D12 0%, #15171C 100%)"
                : "radial-gradient(circle at 50% 15%, rgba(255,59,48,0.2), transparent 52%), linear-gradient(145deg, #090A0D 0%, #15171C 100%)",
        }}
      />
      <div className="film-grain pointer-events-none absolute inset-0 opacity-45" />

      {/* Camera framing corner brackets */}
      <div className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l border-[#C7CDD4]/35" />
      <div className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t border-r border-[#C7CDD4]/35" />
      <div className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-[#C7CDD4]/35" />
      <div className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r border-b border-[#C7CDD4]/35" />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#C7CDD4] uppercase">
          {label}
        </span>
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#FF3B30]">
          <Icon className="h-4 w-4" />
        </div>
      </div>

      <div className="relative z-10 mt-auto pt-6">
        <div className="h-px w-10 bg-[#FF3B30]" />
        <p className="font-display mt-3 line-clamp-2 text-base font-semibold tracking-tight text-[#F5F7FA] sm:text-lg">
          {title}
        </p>
        <p className="mt-1 text-[11px] tracking-[0.14em] text-[#9299A3] uppercase">
          Fly High Media Studio Frame
        </p>
      </div>
    </div>
  );
}
