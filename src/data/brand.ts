export const BRAND = {
  name: "Fly High Media",
  shortName: "FHM",
  tagline: "Grow. Inspire. Engage.",
  heroHeadline: "We Make Ideas Impossible To Ignore.",
  description:
    "Creative campaigns, film promotions, influencer collaborations and brand experiences that capture attention.",
  logoPath: "/images/fly-high-media-logo.jpg",
  instagramUrl: "https://www.instagram.com/flyhighmedia.in/",
  instagramHandle: "@flyhighmedia.in",
  whatsappDisplay: "+91 9542147096",
  whatsappNumber: "919542147096",
  siteUrl: "https://flyhighmedia.in",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
