export interface ServiceItem {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  description: string;
  campaignCategoryName: string;
  idealFor: string[];
  whatWeDo: {
    title: string;
    detail: string;
  }[];
  deliverables: string[];
  platforms: string[];
  relatedCampaignSlug?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "movie-promotions",
    title: "Movie Promotions",
    tagline: "Theatrical & OTT Release Campaigns",
    summary:
      "End-to-end digital publicity for feature films—from first-look reveals and trailer drops to song trends and opening-week momentum.",
    description:
      "We build high-visibility digital campaigns that turn upcoming theatrical and OTT releases into sustained cultural conversations across entertainment pages, creator networks, and short-form video feeds.",
    campaignCategoryName: "Movie Promotions",
    idealFor: [
      "Feature film production houses",
      "OTT original releases",
      "Music labels & film soundtracks",
      "Regional & pan-India theatrical launches",
    ],
    whatWeDo: [
      {
        title: "Reveal & Trailer Amplification",
        detail: "Synchronized multi-page drops and vertical cutdowns designed for maximum feed discovery.",
      },
      {
        title: "Creator & Fan Network Mobilization",
        detail: "Coordinated seeding across cinema pages, reviewers, and regional entertainment creators.",
      },
      {
        title: "Soundtrack & Dialogue Trends",
        detail: "Audio hooks and meme templates engineered to spark organic audience participation.",
      },
    ],
    deliverables: [
      "Release-Week Digital Roadmap",
      "Motion Posters & Vertical Trailer Cuts",
      "Entertainment Page & Meme Distribution",
      "Influencer & Reviewer Seeding",
      "Ticket & Streaming Push Creatives",
    ],
    platforms: ["Instagram", "YouTube", "X (Twitter)", "Facebook", "Threads"],
    relatedCampaignSlug: "movie-promotions",
  },
  {
    slug: "short-film-promotions",
    title: "Short Film Promotions",
    tagline: "Indie Cinema & Digital Premiere Momentum",
    summary:
      "Dedicated launch campaigns for independent filmmakers—crafting vertical teasers, countdown art, and targeted premiere distribution.",
    description:
      "Great short films deserve to be seen beyond a filmmaker's immediate circle. We package your story with theatrical-grade posters, sharp vertical hooks, and curated cinema-community distribution.",
    campaignCategoryName: "Short Film Promotions",
    idealFor: [
      "Independent directors & producers",
      "YouTube & OTT short-film premieres",
      "Film festival official selections",
      "Student & debut filmmaker collectives",
    ],
    whatWeDo: [
      {
        title: "Hook-First Teaser Editing",
        detail: "Extracting gripping 15–30 second vertical moments that earn watch-throughs and click-throughs.",
      },
      {
        title: "Premiere Countdown Visuals",
        detail: "Cohesive posters, cast cards, and festival laurel graphics.",
      },
      {
        title: "Cinephile Community Seeding",
        detail: "Targeted sharing across short-film hubs and indie cinema pages.",
      },
    ],
    deliverables: [
      "Vertical Teaser & Dialogue Cuts",
      "Digital Poster & Laurel Suite",
      "Countdown Story Assets",
      "Indie Cinema Page Seeding",
    ],
    platforms: ["Instagram Reels", "YouTube", "YouTube Shorts", "X (Twitter)"],
    relatedCampaignSlug: "short-film-promotions",
  },
  {
    slug: "influencer-marketing",
    title: "Influencer Marketing",
    tagline: "Vetted Creator Casting & Campaign Execution",
    summary:
      "Strategic creator collaborations spanning casting, creative scripting, production alignment, and synchronized publishing.",
    description:
      "We connect your brand or entertainment release with creators whose audiences genuinely care. Every collaboration is scripted for native authenticity and timed for concentrated visibility.",
    campaignCategoryName: "Influencer Marketing",
    idealFor: [
      "Consumer & D2C brands",
      "Film, music & OTT launches",
      "App & tech product rollouts",
      "Regional market expansion",
    ],
    whatWeDo: [
      {
        title: "Audience-Aligned Casting",
        detail: "Selecting macro, mid-tier, and micro creators matched to your target demographic and language.",
      },
      {
        title: "Creative Scripting & Briefs",
        detail: "Crafting natural hooks and talking points that avoid stiff, scripted ad energy.",
      },
      {
        title: "End-to-End Coordination",
        detail: "Managing outreach, deliverables, revisions, and synchronized go-live schedules.",
      },
    ],
    deliverables: [
      "Curated Creator Shortlist",
      "Campaign Briefs & Hook Concepts",
      "Content Review & Approvals",
      "Coordinated Publishing & Wrap Summary",
    ],
    platforms: ["Instagram", "YouTube", "YouTube Shorts", "X (Twitter)"],
    relatedCampaignSlug: "influencer-marketing",
  },
  {
    slug: "meme-marketing",
    title: "Meme Marketing",
    tagline: "Shareable Pop-Culture & Entertainment Distribution",
    summary:
      "Culturally fluent meme campaigns distributed through active entertainment and youth-culture networks.",
    description:
      "Meme marketing turns your message into content people willingly share in group chats and stories. We create brand-safe, timely, and genuinely funny formats tailored to your audience.",
    campaignCategoryName: "Meme Marketing",
    idealFor: [
      "Movies, web series & music videos",
      "Youth-focused consumer brands",
      "App launches & gaming communities",
      "Topical brand awareness sprints",
    ],
    whatWeDo: [
      {
        title: "Custom Meme Ideation",
        detail: "Original visual jokes, dialogue templates, and video memes built around your core message.",
      },
      {
        title: "Multi-Page Distribution",
        detail: "Coordinated rollout across regional and national meme and pop-culture pages.",
      },
      {
        title: "Rapid Trend Response",
        detail: "Quick turnaround creatives capitalizing on live internet moments.",
      },
    ],
    deliverables: [
      "Static, Carousel & Video Memes",
      "Custom Reaction Templates",
      "Page Network Seeding",
      "Trend-Jacking Sprints",
    ],
    platforms: ["Instagram", "X (Twitter)", "Facebook", "Threads", "WhatsApp Channels"],
    relatedCampaignSlug: "meme-marketing",
  },
  {
    slug: "brand-promotions",
    title: "Brand Promotions",
    tagline: "Cinematic Identity & Omnichannel Brand Campaigns",
    summary:
      "High-impact promotional campaigns that elevate brand perception through sharp storytelling, key visuals, and digital reach.",
    description:
      "We help brands stand out in crowded categories with cohesive campaign narratives, cinematic video assets, and coordinated multi-channel promotion.",
    campaignCategoryName: "Brand Promotions",
    idealFor: [
      "Emerging & established consumer brands",
      "Hospitality, lifestyle & fashion labels",
      "Events, festivals & live experiences",
      "B2C & digital-first businesses",
    ],
    whatWeDo: [
      {
        title: "Campaign Narrative & Key Art",
        detail: "Defining the central visual and messaging hook for your promotional cycle.",
      },
      {
        title: "Hero Video & Social Cutdowns",
        detail: "Producing flagship brand reels alongside modular assets for feeds and stories.",
      },
      {
        title: "Amplification & Reach",
        detail: "Combining organic social, creator voices, and community pages for broad visibility.",
      },
    ],
    deliverables: [
      "Brand Campaign Concept",
      "Hero Promotional Video / Reel",
      "Digital Poster & Carousel Suite",
      "Multi-Channel Rollout Plan",
    ],
    platforms: ["Instagram", "YouTube", "LinkedIn", "Facebook", "X (Twitter)"],
    relatedCampaignSlug: "brand-promotions",
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    tagline: "Always-On Content Systems & Channel Growth",
    summary:
      "Monthly content strategy, reel production, visual design, and community engagement that keep your channels sharp and active.",
    description:
      "Consistent presence builds lasting brand equity. We manage your monthly social calendar from concept and design to editing, copywriting, and publishing.",
    campaignCategoryName: "Social Media Marketing",
    idealFor: [
      "Brands seeking consistent monthly presence",
      "Production houses & talent profiles",
      "Founders, artists & public figures",
      "Retail & hospitality businesses",
    ],
    whatWeDo: [
      {
        title: "Monthly Content Programming",
        detail: "Structured calendars balancing storytelling, showcase reels, and engagement posts.",
      },
      {
        title: "Design & Video Execution",
        detail: "Cohesive grid aesthetics, motion graphics, and short-form video editing.",
      },
      {
        title: "Community & Story Management",
        detail: "Active story sequences and audience interaction.",
      },
    ],
    deliverables: [
      "Monthly Content Calendar",
      "Reels & Short-Form Edits",
      "Carousels & Static Graphics",
      "Captions, Hooks & Publishing",
    ],
    platforms: ["Instagram", "YouTube Shorts", "LinkedIn", "X (Twitter)", "Threads"],
    relatedCampaignSlug: "social-media-marketing",
  },
  {
    slug: "product-launch-promotions",
    title: "Product Launch Promotions",
    tagline: "Teaser, Reveal & Conversion Launch Sprints",
    summary:
      "Structured launch campaigns engineered to build pre-launch curiosity, maximize reveal-day noise, and drive buyer inquiries.",
    description:
      "A product launch is a single high-leverage moment. We orchestrate pre-launch teasers, reveal-day hero visuals, creator unboxings/reviews, and conversion-focused follow-ups.",
    campaignCategoryName: "Brand Promotions",
    idealFor: [
      "New product & collection drops",
      "Tech, app & SaaS launches",
      "D2C flagship SKU releases",
      "Limited-edition collaborations",
    ],
    whatWeDo: [
      {
        title: "Pre-Launch Teaser Sequence",
        detail: "Building anticipation with mystery frames, countdowns, and waitlist prompts.",
      },
      {
        title: "Reveal-Day Asset Pack",
        detail: "High-impact launch reel, feature carousels, and announcement posters.",
      },
      {
        title: "Creator & Community Seeding",
        detail: "Synchronized creator hands-on reels and launch-week social proof.",
      },
    ],
    deliverables: [
      "3-Phase Launch Blueprint",
      "Teaser & Reveal Motion Reels",
      "Feature Breakdown Carousels",
      "Creator Launch Coordination",
    ],
    platforms: ["Instagram", "YouTube", "X (Twitter)", "LinkedIn", "WhatsApp Channels"],
    relatedCampaignSlug: "brand-promotions",
  },
  {
    slug: "content-creation",
    title: "Content Creation",
    tagline: "Cinematic Reels, Motion Posters & Visual Production",
    summary:
      "Studio-grade short-form videos, motion posters, campaign photography direction, and high-contrast editorial graphics.",
    description:
      "Strong distribution only works when the creative itself stops the thumb. Our production and post-production team crafts cinematic reels, dynamic typography edits, posters, and brand visuals built for modern screens.",
    campaignCategoryName: "Social Media Marketing",
    idealFor: [
      "Brands needing high-impact visual assets",
      "Film teams needing posters & vertical cuts",
      "Creators & artists upgrading production quality",
      "Agencies & event organizers",
    ],
    whatWeDo: [
      {
        title: "Short-Form Video & Reel Editing",
        detail: "Sound-designed, rhythm-edited vertical videos built for retention.",
      },
      {
        title: "Motion Posters & Key Art",
        detail: "Theatrical-grade typography, layered compositing, and animated poster loops.",
      },
      {
        title: "Editorial Carousels & Brand Kits",
        detail: "Clean, modern visual systems ready for immediate publishing.",
      },
    ],
    deliverables: [
      "Edited Reels & YouTube Shorts",
      "Static & Motion Posters",
      "Brand Visual Templates",
      "Platform-Ready Export Formats",
    ],
    platforms: ["Instagram", "YouTube Shorts", "YouTube", "LinkedIn", "X (Twitter)"],
    relatedCampaignSlug: "social-media-marketing",
  },
  {
    slug: "political-campaigns",
    title: "Political Campaigns",
    tagline: "Digital Voter Outreach & Leadership Communication",
    summary:
      "Structured digital war-room content, speech highlight reels, manifesto visuals, and WhatsApp broadcast packs for public leaders and campaigns.",
    description:
      "We help public leaders, parties, and constituency teams communicate clearly across modern digital channels—combining high-retention speech reels, regional-language infographics, and fast WhatsApp-ready outreach assets.",
    campaignCategoryName: "Political Campaigns",
    idealFor: [
      "Parliamentary & Assembly constituency campaigns",
      "Public leaders & officeholders",
      "Civic & municipal outreach teams",
      "Policy & manifesto awareness drives",
    ],
    whatWeDo: [
      {
        title: "Speech & Field Video Cutdowns",
        detail: "Editing rallies, town halls, and interviews into sharp, subtitled vertical reels.",
      },
      {
        title: "Manifesto & Work-Report Visuals",
        detail: "Clear, shareable carousels and infographics highlighting key initiatives.",
      },
      {
        title: "WhatsApp & Multi-Platform Distribution",
        detail: "Formatting mobile-first assets for WhatsApp Channels, Facebook, Instagram, YouTube, and X.",
      },
    ],
    deliverables: [
      "Campaign Communication Calendar",
      "Daily Vertical Speech & Field Reels",
      "Manifesto & Initiative Poster Suite",
      "WhatsApp-Ready Broadcast Assets",
    ],
    platforms: ["Instagram", "Facebook", "YouTube", "X (Twitter)", "WhatsApp Channels"],
    relatedCampaignSlug: "political-campaigns",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
