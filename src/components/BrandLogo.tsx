import Link from "next/link";
import Image from "next/image";
import { BRAND } from "@/data/brand";

interface BrandLogoProps {
  showTagline?: boolean;
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({ showTagline = false, size = "md" }: BrandLogoProps) {
  const boxClass =
    size === "sm"
      ? "h-10 w-10"
      : size === "lg"
        ? "h-14 w-14"
        : "h-11 w-11";

  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 focus:outline-none"
      aria-label={`${BRAND.name} — ${BRAND.tagline}`}
    >
      <div
        className={`relative shrink-0 overflow-hidden rounded-xl border border-white/15 bg-black shadow-md transition-transform duration-300 group-hover:scale-105 ${boxClass}`}
      >
        <Image
          src={BRAND.logoPath}
          alt={`${BRAND.name} Logo`}
          width={56}
          height={56}
          priority
          className="h-full w-full scale-[1.55] object-cover object-[50%_46%]"
        />
      </div>

      <div className="flex flex-col leading-none">
        <span className="font-display text-sm font-bold tracking-[0.18em] text-[#F5F7FA] sm:text-base">
          FLY HIGH <span className="text-[#FF3B30]">MEDIA</span>
        </span>
        {showTagline ? (
          <span className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#C7CDD4] uppercase">
            GROW &middot; INSPIRE &middot; ENGAGE
          </span>
        ) : (
          <span className="mt-0.5 text-[9px] tracking-[0.2em] text-[#9299A3] uppercase">
            Grow &middot; Inspire &middot; Engage
          </span>
        )}
      </div>
    </Link>
  );
}
