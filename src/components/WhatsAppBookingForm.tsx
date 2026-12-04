"use client";

import { useState, useRef, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  CheckCircle2,
  Copy,
  AlertCircle,
  ExternalLink,
  Send,
} from "lucide-react";
import { BRAND } from "@/data/brand";

const CATEGORY_OPTIONS = [
  "Short Film Promotions",
  "Movie Promotions",
  "Influencer Marketing",
  "Meme Marketing",
  "Brand Promotions",
  "Social Media Marketing",
  "Political Campaigns",
  "Product Launch Promotions",
  "Content Creation",
];

const PLATFORM_OPTIONS = [
  "Instagram",
  "YouTube",
  "YouTube Shorts",
  "X (Twitter)",
  "Facebook",
  "LinkedIn",
  "Threads",
  "WhatsApp Channels",
];

const DURATION_OPTIONS = [
  "1 Week Sprint",
  "2 Weeks Launch",
  "1 Month Campaign",
  "2–3 Months Retainer",
  "Ongoing / Custom",
];

const BUDGET_OPTIONS = [
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹2,00,000",
  "₹2,00,000 – ₹3,00,000",
  "Custom / Above ₹3,00,000",
];

interface WhatsAppBookingFormProps {
  defaultCategory?: string;
  heading?: string;
  subheading?: string;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  companyName: string;
  campaignCategory: string;
  requirements: string;
  preferredDate: string;
  duration: string;
  targetAudience: string;
  platforms: string[];
  budget: string;
  additionalInfo: string;
}

export function WhatsAppBookingForm({
  defaultCategory = "Movie Promotions",
  heading = "Start Your Campaign",
  subheading = "Complete the brief below to send your campaign inquiry directly from our website.",
}: WhatsAppBookingFormProps) {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    companyName: "",
    campaignCategory: CATEGORY_OPTIONS.includes(defaultCategory)
      ? defaultCategory
      : "Movie Promotions",
    requirements: "",
    preferredDate: "",
    duration: DURATION_OPTIONS[1],
    targetAudience: "",
    platforms: ["Instagram"],
    budget: BUDGET_OPTIONS[1],
    additionalInfo: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [preparedData, setPreparedData] = useState<{
    reference: string;
    message: string;
    whatsappUrl: string;
    whatsappDelivered: boolean;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  function togglePlatform(platform: string) {
    setForm((prev) => {
      const exists = prev.platforms.includes(platform);
      const next = exists
        ? prev.platforms.filter((p) => p !== platform)
        : [...prev.platforms, platform];
      return { ...prev, platforms: next };
    });
    if (errors.platforms) {
      setErrors((prev) => ({ ...prev, platforms: undefined }));
    }
  }

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }

    const digitsOnly = form.phone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      nextErrors.phone = "Please enter a valid 10+ digit phone number.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!form.campaignCategory) {
      nextErrors.campaignCategory = "Please select a campaign category.";
    }

    if (!form.requirements.trim() || form.requirements.trim().length < 10) {
      nextErrors.requirements =
        "Please describe your campaign requirements (at least 10 characters).";
    }

    if (form.platforms.length === 0) {
      nextErrors.platforms = "Select at least one target platform.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    // Open a tab synchronously during the user gesture so popup blockers don't block WhatsApp fallback
    const pendingTab = window.open("", "_blank");

    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        pendingTab?.close();
        setSubmitError(data.error || "Unable to submit your inquiry.");
        return;
      }

      const delivered = Boolean(data.whatsappDelivered);
      setPreparedData({
        reference: data.reference,
        message: data.message,
        whatsappUrl: data.whatsappUrl,
        whatsappDelivered: delivered,
      });
      setCopied(false);
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

      if (delivered) {
        pendingTab?.close();
      } else if (pendingTab) {
        pendingTab.location.href = data.whatsappUrl;
      } else {
        window.location.assign(data.whatsappUrl);
      }
    } catch {
      pendingTab?.close();
      setSubmitError("Network error while sending your inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopy() {
    if (!preparedData) return;
    try {
      await navigator.clipboard.writeText(preparedData.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/15 bg-[#090A0D]/80 px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#9299A3]/60 transition focus:border-[#FF3B30] focus:outline-none";

  const labelClass =
    "mb-1.5 block text-xs font-semibold tracking-[0.14em] text-[#C7CDD4] uppercase";

  return (
    <div ref={topRef} className="smoke-glass scroll-mt-28 rounded-3xl p-6 sm:p-8 lg:p-10">
      <div className="mb-8 border-b border-white/10 pb-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FF3B30]/40 bg-[#FF3B30]/10 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#FF3B30] uppercase">
          <MessageCircle className="h-3.5 w-3.5" />
          WhatsApp Direct Booking ({BRAND.whatsappDisplay})
        </span>
        <h2 className="font-display mt-4 text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
          {heading}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[#9299A3]">{subheading}</p>
      </div>

      {submitError && (
        <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-[#FF3B30]/50 bg-[#FF3B30]/15 px-4 py-3 text-sm text-[#F5F7FA]">
          <AlertCircle className="h-4 w-4 shrink-0 text-[#FF3B30]" />
          <span>{submitError}</span>
        </div>
      )}

      {preparedData && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 rounded-2xl border border-[#C7CDD4]/30 bg-white/[0.05] p-5"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF3B30]" />
              <div>
                <p className="text-sm font-semibold text-[#F5F7FA]">
                  {preparedData.whatsappDelivered
                    ? "Inquiry Sent to WhatsApp"
                    : "Inquiry Received by Fly High Media"}{" "}
                  &middot; Ref:{" "}
                  <span className="text-[#FF3B30]">{preparedData.reference}</span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#9299A3]">
                  {preparedData.whatsappDelivered
                    ? `Your campaign brief has been delivered directly to our WhatsApp desk (${BRAND.whatsappDisplay}) without leaving the website.`
                    : `Your campaign brief has been saved with our team. You can stay on the site, or optionally open WhatsApp below to send a direct copy.`}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2">
              <a
                href={preparedData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#FF3B30]/50 bg-[#FF3B30]/15 px-4 py-2 text-xs font-semibold tracking-wider text-[#F5F7FA] uppercase transition hover:bg-[#FF3B30]"
              >
                <span>Open WhatsApp</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-medium text-[#C7CDD4] transition hover:bg-white/10"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>{copied ? "Copied" : "Copy Brief"}</span>
              </button>
            </div>
          </div>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fhm-name" className={labelClass}>
              Name *
            </label>
            <input
              id="fhm-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your full name"
              className={inputClass}
              required
            />
            {errors.name && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-[#FF3B30]">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="fhm-phone" className={labelClass}>
              Phone Number *
            </label>
            <input
              id="fhm-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91 98XXXXXXXX"
              className={inputClass}
              required
            />
            {errors.phone && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-[#FF3B30]">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="fhm-email" className={labelClass}>
              Email *
            </label>
            <input
              id="fhm-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@company.com"
              className={inputClass}
              required
            />
            {errors.email && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-[#FF3B30]">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="fhm-company" className={labelClass}>
              Company / Production House
            </label>
            <input
              id="fhm-company"
              type="text"
              value={form.companyName}
              onChange={(e) => setForm({ ...form, companyName: e.target.value })}
              placeholder="Brand, studio, or independent"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="fhm-category" className={labelClass}>
              Campaign Category *
            </label>
            <select
              id="fhm-category"
              value={form.campaignCategory}
              onChange={(e) =>
                setForm({ ...form, campaignCategory: e.target.value })
              }
              className={inputClass}
            >
              {CATEGORY_OPTIONS.map((cat) => (
                <option key={cat} value={cat} className="bg-[#15171C]">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="fhm-date" className={labelClass}>
              Preferred Start Date
            </label>
            <input
              id="fhm-date"
              type="date"
              value={form.preferredDate}
              onChange={(e) =>
                setForm({ ...form, preferredDate: e.target.value })
              }
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="fhm-duration" className={labelClass}>
              Duration
            </label>
            <select
              id="fhm-duration"
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
              className={inputClass}
            >
              {DURATION_OPTIONS.map((dur) => (
                <option key={dur} value={dur} className="bg-[#15171C]">
                  {dur}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="fhm-budget" className={labelClass}>
              Budget Range
            </label>
            <select
              id="fhm-budget"
              value={form.budget}
              onChange={(e) => setForm({ ...form, budget: e.target.value })}
              className={inputClass}
            >
              {BUDGET_OPTIONS.map((b) => (
                <option key={b} value={b} className="bg-[#15171C]">
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="fhm-audience" className={labelClass}>
            Target Audience
          </label>
          <input
            id="fhm-audience"
            type="text"
            value={form.targetAudience}
            onChange={(e) =>
              setForm({ ...form, targetAudience: e.target.value })
            }
            placeholder="e.g., Pan-India cinema lovers, Gen-Z urban audience, regional youth..."
            className={inputClass}
          />
        </div>

        <div>
          <span className={labelClass}>Platforms *</span>
          <div className="flex flex-wrap gap-2.5">
            {PLATFORM_OPTIONS.map((platform) => {
              const selected = form.platforms.includes(platform);
              return (
                <button
                  key={platform}
                  type="button"
                  onClick={() => togglePlatform(platform)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                    selected
                      ? "border-[#FF3B30] bg-[#FF3B30]/20 text-[#F5F7FA]"
                      : "border-white/15 bg-white/[0.03] text-[#9299A3] hover:border-white/30 hover:text-[#F5F7FA]"
                  }`}
                >
                  {platform}
                </button>
              );
            })}
          </div>
          {errors.platforms && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-[#FF3B30]">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.platforms}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="fhm-requirements" className={labelClass}>
            Campaign Requirements *
          </label>
          <textarea
            id="fhm-requirements"
            rows={4}
            value={form.requirements}
            onChange={(e) => setForm({ ...form, requirements: e.target.value })}
            placeholder="Tell us about your film, brand, launch goals, and what deliverables you need..."
            className={inputClass}
            required
          />
          {errors.requirements && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-[#FF3B30]">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.requirements}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="fhm-additional" className={labelClass}>
            Additional Information
          </label>
          <textarea
            id="fhm-additional"
            rows={2}
            value={form.additionalInfo}
            onChange={(e) =>
              setForm({ ...form, additionalInfo: e.target.value })
            }
            placeholder="Links to trailers, Instagram handles, reference decks, or specific notes..."
            className={inputClass}
          />
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#9299A3]">
            Submitted directly from our website to Fly High Media ({BRAND.whatsappDisplay}) without leaving this page.
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#FF3B30] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F5F7FA] uppercase shadow-[0_0_28px_rgba(255,59,48,0.35)] transition hover:bg-[#e23329] disabled:opacity-60 sm:w-auto"
          >
            <Send className="h-4 w-4" />
            <span>{submitting ? "Sending Inquiry..." : "Send Campaign Inquiry"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
