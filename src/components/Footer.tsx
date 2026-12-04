import Link from "next/link";
import { Instagram, MessageCircle, ArrowUpRight, Upload } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { BRAND, buildWhatsAppUrl } from "@/data/brand";
import { CAMPAIGN_CATEGORIES } from "@/data/campaigns";

export function Footer() {
  const quickWhatsApp = buildWhatsAppUrl(
    "Hello Fly High Media, I would like to discuss a new campaign."
  );

  return (
    <footer className="relative border-t border-white/10 bg-[#090A0D] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo showTagline size="md" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#9299A3]">
              {BRAND.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#C7CDD4] transition hover:border-[#FF3B30]/60 hover:text-[#F5F7FA]"
              >
                <Instagram className="h-4 w-4 text-[#FF3B30]" />
                <span>{BRAND.instagramHandle}</span>
              </a>
              <a
                href={quickWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#C7CDD4] transition hover:border-[#FF3B30]/60 hover:text-[#F5F7FA]"
              >
                <MessageCircle className="h-4 w-4 text-[#FF3B30]" />
                <span>{BRAND.whatsappDisplay}</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#F5F7FA] uppercase">
              Studio
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9299A3]">
              <li>
                <Link href="/" className="transition hover:text-[#F5F7FA]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-[#F5F7FA]">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/campaigns" className="transition hover:text-[#F5F7FA]">
                  Campaigns
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="transition hover:text-[#F5F7FA]">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-[#F5F7FA]">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/book" className="transition hover:text-[#FF3B30]">
                  Start a Campaign
                </Link>
              </li>
            </ul>
          </div>

          {/* Campaign Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#F5F7FA] uppercase">
              Campaigns
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9299A3]">
              {CAMPAIGN_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/campaigns/${cat.slug}`}
                    className="transition hover:text-[#F5F7FA]"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Admin & Booking CTA */}
          <div className="lg:col-span-3">
            <div className="smoke-glass rounded-2xl p-5">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#FF3B30] uppercase">
                Ready to Launch?
              </p>
              <p className="mt-2 text-sm text-[#C7CDD4]">
                Send your campaign brief directly to our team on WhatsApp.
              </p>
              <Link
                href="/book"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF3B30] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#F5F7FA] uppercase transition hover:bg-[#e23329]"
              >
                <span>Book a Campaign</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/admin/media"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-medium text-[#9299A3] transition hover:border-white/30 hover:text-[#F5F7FA]"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Admin Media Upload</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#9299A3] sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p>
            Official Instagram:{" "}
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C7CDD4] hover:text-[#FF3B30]"
            >
              {BRAND.instagramHandle}
            </a>{" "}
            &middot; WhatsApp: {BRAND.whatsappDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
