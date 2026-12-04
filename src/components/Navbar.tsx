"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { CAMPAIGN_CATEGORIES } from "@/data/campaigns";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCampaignsOpen, setMobileCampaignsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isCampaignsActive = pathname.startsWith("/campaigns");

  return (
    <header className="fixed top-0 right-0 left-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between rounded-2xl border border-[#C7CDD4]/18 bg-[#0B0D12]/95 px-4 py-3 shadow-[0_16px_48px_rgba(0,0,0,0.78)] backdrop-blur-xl sm:px-6"
        >
          <BrandLogo size="sm" />

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            <Link
              href="/"
              className={`rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                pathname === "/"
                  ? "bg-white/10 text-[#F5F7FA]"
                  : "text-[#C7CDD4] hover:bg-white/5 hover:text-[#F5F7FA]"
              }`}
            >
              Home
            </Link>

            <Link
              href="/services"
              className={`rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                pathname.startsWith("/services")
                  ? "bg-white/10 text-[#F5F7FA]"
                  : "text-[#C7CDD4] hover:bg-white/5 hover:text-[#F5F7FA]"
              }`}
            >
              Services
            </Link>

            {/* Campaigns Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                  isCampaignsActive
                    ? "bg-white/10 text-[#F5F7FA]"
                    : "text-[#C7CDD4] hover:bg-white/5 hover:text-[#F5F7FA]"
                }`}
              >
                <span>Campaigns</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180 text-[#FF3B30]" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute top-full left-0 mt-2 w-80 rounded-2xl border border-[#C7CDD4]/20 bg-[#0D0F14]/96 p-2 shadow-[0_24px_64px_rgba(0,0,0,0.88)] backdrop-blur-2xl"
                  >
                    <Link
                      href="/campaigns"
                      className="mb-1 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold tracking-wider text-[#F5F7FA] uppercase transition hover:border-[#FF3B30]/50 hover:bg-white/[0.08]"
                    >
                      <span>All Campaign Categories</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#FF3B30]" />
                    </Link>

                    <div className="space-y-0.5">
                      {CAMPAIGN_CATEGORIES.map((cat) => {
                        const active = pathname === `/campaigns/${cat.slug}`;
                        return (
                          <Link
                            key={cat.slug}
                            href={`/campaigns/${cat.slug}`}
                            className={`block rounded-xl px-3.5 py-2.5 transition ${
                              active
                                ? "bg-[#FF3B30]/15 text-[#F5F7FA]"
                                : "text-[#C7CDD4] hover:bg-white/[0.06] hover:text-[#F5F7FA]"
                            }`}
                          >
                            <div className="text-sm font-medium">{cat.title}</div>
                            <div className="text-[11px] text-[#9299A3]">
                              {cat.eyebrow}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {NAV_LINKS.slice(2).map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-white/10 text-[#F5F7FA]"
                      : "text-[#C7CDD4] hover:bg-white/5 hover:text-[#F5F7FA]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/book"
              className="hidden items-center gap-2 rounded-xl bg-[#FF3B30] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#F5F7FA] uppercase shadow-[0_0_24px_rgba(255,59,48,0.35)] transition hover:bg-[#e23329] sm:inline-flex"
            >
              <span>Start a Campaign</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#F5F7FA] transition hover:bg-white/10 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="mt-2 rounded-2xl border border-[#C7CDD4]/20 bg-[#0D0F14]/96 p-4 shadow-[0_24px_64px_rgba(0,0,0,0.88)] backdrop-blur-2xl lg:hidden"
            >
              <div className="flex flex-col gap-1">
                <Link
                  href="/"
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#F5F7FA] hover:bg-white/5"
                >
                  Home
                </Link>
                <Link
                  href="/services"
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#F5F7FA] hover:bg-white/5"
                >
                  Services
                </Link>

                <button
                  type="button"
                  onClick={() => setMobileCampaignsOpen((prev) => !prev)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#F5F7FA] hover:bg-white/5"
                >
                  <span>Campaigns</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileCampaignsOpen ? "rotate-180 text-[#FF3B30]" : ""
                    }`}
                  />
                </button>

                {mobileCampaignsOpen && (
                  <div className="ml-3 flex flex-col gap-1 border-l border-white/15 pl-3">
                    <Link
                      href="/campaigns"
                      className="rounded-lg px-3 py-2 text-xs font-semibold tracking-wider text-[#FF3B30] uppercase hover:bg-white/5"
                    >
                      All Campaigns
                    </Link>
                    {CAMPAIGN_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/campaigns/${cat.slug}`}
                        className="rounded-lg px-3 py-2 text-sm text-[#C7CDD4] hover:bg-white/5 hover:text-[#F5F7FA]"
                      >
                        {cat.title}
                      </Link>
                    ))}
                  </div>
                )}

                <Link
                  href="/portfolio"
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#F5F7FA] hover:bg-white/5"
                >
                  Portfolio
                </Link>
                <Link
                  href="/contact"
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#F5F7FA] hover:bg-white/5"
                >
                  Contact
                </Link>

                <Link
                  href="/book"
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF3B30] px-4 py-3 text-xs font-semibold tracking-wider text-[#F5F7FA] uppercase"
                >
                  <span>Start a Campaign</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
