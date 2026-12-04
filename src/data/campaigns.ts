export type HeroVisualStyle =
  | "spotlight-reel"
  | "theatrical-widescreen"
  | "creator-grid"
  | "viral-pulse"
  | "brand-monolith"
  | "social-matrix";

export interface CampaignProject {
  slug: string;
  categorySlug: string;
  title: string;
  subtitle: string;
  format: string;
  summary: string;
  approach: string[];
  platforms: string[];
  deliverables: string[];
  instagramUrl: string;
  mediaKind: "video" | "poster" | "reel" | "campaign";
  accentLabel: string;
}

export interface CampaignCategory {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  heroHeadline: string;
  heroDescription: string;
  heroStyle: HeroVisualStyle;
  heroImage?: string;
  description: string;
  marketingMethods: {
    title: string;
    detail: string;
  }[];
  platforms: string[];
  deliverables: string[];
  relatedSlugs: string[];
  projects: CampaignProject[];
}

export const CAMPAIGN_CATEGORIES: CampaignCategory[] = [
  {
    slug: "short-film-promotions",
    title: "Short Film Promotions",
    shortTitle: "Short Films",
    eyebrow: "INDIE & DIGITAL CINEMA",
    heroHeadline: "TURN INDEPENDENT STORIES INTO MUST-WATCH PREMIERES.",
    heroDescription:
      "Targeted teaser rollouts, reel cuts, creator reactions, and digital premiere momentum built for independent filmmakers.",
    heroStyle: "spotlight-reel",
    heroImage: "/images/campaigns/short-film-promotions.jpg",
    description:
      "Independent cinema deserves theatrical-grade anticipation. We craft structured pre-release, premiere-day, and post-release digital campaigns that put your short film in front of cinephiles, OTT curators, and engaged social audiences.",
    marketingMethods: [
      {
        title: "Teaser & Trailer Cutdowns",
        detail: "Vertical 9:16 hooks, dialogue teasers, and atmospheric motion posters tailored for rapid discovery.",
      },
      {
        title: "Creator & Cinephile Seeding",
        detail: "Coordinated sharing with film pages, short-film communities, and review creators.",
      },
      {
        title: "Premiere Countdown Architecture",
        detail: "Daily countdown assets, cast spotlight reels, and premiere reminder stories.",
      },
      {
        title: "Comment & Community Amplification",
        detail: "Organic conversation starters and meme/dialogue clips that keep the film circulating after release.",
      },
    ],
    platforms: ["Instagram Reels", "YouTube Shorts", "YouTube", "X (Twitter)", "Facebook"],
    deliverables: [
      "Campaign Launch Roadmap",
      "Vertical Reel & Short Cutdowns",
      "Digital Poster & Title Motion Suite",
      "Film Page & Community Distribution",
      "Cast & Crew Spotlight Edits",
      "Release-Day Watch-Link Push",
    ],
    relatedSlugs: ["movie-promotions", "influencer-marketing", "meme-marketing"],
    projects: [
      {
        slug: "indie-premiere-reel-launch",
        categorySlug: "short-film-promotions",
        title: "Indie Premiere Reel Launch",
        subtitle: "Pre-release anticipation & vertical hook rollout",
        format: "Reels + YouTube Premiere",
        summary:
          "A multi-phase digital release blueprint designed to build curiosity around an independent short film before its YouTube premiere.",
        approach: [
          "Structured 10-day countdown with character mood cards and atmospheric audio teasers.",
          "Edited high-retention 15-second and 30-second vertical hooks for Instagram Reels and YouTube Shorts.",
          "Coordinated release-day watch-now push across regional cinema pages.",
        ],
        platforms: ["Instagram Reels", "YouTube Shorts", "YouTube"],
        deliverables: [
          "3 Vertical Teaser Cuts",
          "Key Art & Countdown Posters",
          "Premiere Day Distribution",
        ],
        instagramUrl: "https://www.instagram.com/flyhighmedia.in/",
        mediaKind: "reel",
        accentLabel: "PREMIERE ROLLOUT",
      },
      {
        slug: "festival-selection-spotlight",
        categorySlug: "short-film-promotions",
        title: "Festival Selection Spotlight",
        subtitle: "Official selection & audience awareness campaign",
        format: "Posters + Creator Edits",
        summary:
          "Visual identity and social storytelling package highlighting festival laurels, director vision, and behind-the-scenes craft.",
        approach: [
          "Designed metallic dark-tone laurel posters and director note carousels.",
          "Cut behind-the-scenes micro-documentary clips for Instagram.",
          "Amplified screening announcements through targeted film communities.",
        ],
        platforms: ["Instagram", "X (Twitter)", "YouTube"],
        deliverables: [
          "Laurel Poster System",
          "BTS Story & Reel Series",
          "Community Screening Push",
        ],
        instagramUrl: "https://www.instagram.com/flyhighmedia.in/",
        mediaKind: "poster",
        accentLabel: "FESTIVAL CAMPAIGN",
      },
    ],
  },
  {
    slug: "movie-promotions",
    title: "Movie Promotions",
    shortTitle: "Movies",
    eyebrow: "THEATRICAL & OTT RELEASES",
    heroHeadline: "COMMAND ATTENTION FROM FIRST LOOK TO OPENING WEEKEND.",
    heroDescription:
      "Full-scale digital film marketing spanning first-look drops, lyrical & trailer buzz, meme waves, and creator collaborations.",
    heroStyle: "theatrical-widescreen",
    heroImage: "/images/campaigns/movie-promotions.jpg",
    description:
      "From title reveal to theatrical and OTT release, Fly High Media builds sustained cultural momentum. We align meme networks, entertainment pages, influencers, and high-impact video edits so your film stays part of daily feeds.",
    marketingMethods: [
      {
        title: "First-Look & Trailer Amplification",
        detail: "Synchronized multi-page drops, reaction triggers, and high-impact vertical cutdowns.",
      },
      {
        title: "Music & Hook Reel Trends",
        detail: "Audio-first reel seeding with creators and dance/lifestyle pages to spark organic user remakes.",
      },
      {
        title: "Pan-Regional Meme & Fan Networks",
        detail: "Relatable dialogue templates and reaction formats distributed across high-engagement entertainment hubs.",
      },
      {
        title: "Book-Now & OTT Stream Pushes",
        detail: "Release-week urgency creatives engineered for ticket booking and streaming link clicks.",
      },
    ],
    platforms: ["Instagram", "YouTube", "X (Twitter)", "Facebook", "Threads", "WhatsApp Channels"],
    deliverables: [
      "Pre-Release to Post-Release Calendar",
      "Trailer & Song Vertical Cutdowns",
      "Entertainment Page & Fan Club Seeding",
      "Influencer & Reviewer Coordination",
      "Meme Trend Templates & Rollout",
      "Theatrical / OTT Conversion Creatives",
    ],
    relatedSlugs: ["short-film-promotions", "meme-marketing", "influencer-marketing"],
    projects: [
      {
        slug: "theatrical-first-look-takeover",
        categorySlug: "movie-promotions",
        title: "Theatrical First-Look Takeover",
        subtitle: "Synchronized reveal across entertainment & film pages",
        format: "Motion Posters + Page Network",
        summary:
          "Coordinated digital reveal designed to turn a film's first-look poster and title motion into a unified timeline event.",
        approach: [
          "Prepared aspect-ratio-native motion assets for Reels, Stories, and X feeds.",
          "Synchronized posting windows across curated cinema and pop-culture pages.",
          "Followed up with dialogue-hook edits and cast introduction cards.",
        ],
        platforms: ["Instagram", "X (Twitter)", "YouTube"],
        deliverables: [
          "Title Motion Reveal",
          "Multi-Page Synchronized Drop",
          "Cast Spotlight Carousels",
        ],
        instagramUrl: "https://www.instagram.com/flyhighmedia.in/",
        mediaKind: "video",
        accentLabel: "FIRST LOOK DROP",
      },
      {
        slug: "soundtrack-reel-wave",
        categorySlug: "movie-promotions",
        title: "Soundtrack Reel Wave",
        subtitle: "Song hook seeding & creator audio adoption",
        format: "Audio Reels + Creator Seeding",
        summary:
          "Music-driven promotional sprint built around the signature hook of a film track to drive repeat listens and reel creations.",
        approach: [
          "Isolated 12-second and 20-second musical hooks optimized for short-form pacing.",
          "Briefed lifestyle, dance, and cinema creators with adaptable visual concepts.",
          "Paired creator reels with lyrical motion snippets on official channels.",
        ],
        platforms: ["Instagram Reels", "YouTube Shorts"],
        deliverables: [
          "Hook Audio Cutdowns",
          "Creator Concept Briefs",
          "Lyrical Motion Snippets",
        ],
        instagramUrl: "https://www.instagram.com/flyhighmedia.in/",
        mediaKind: "reel",
        accentLabel: "MUSIC PROMOTION",
      },
    ],
  },
  {
    slug: "influencer-marketing",
    title: "Influencer Marketing",
    shortTitle: "Influencers",
    eyebrow: "CREATOR COLLABORATIONS",
    heroHeadline: "AUTHENTIC VOICES THAT MOVE CULTURE AND CONVERSATION.",
    heroDescription:
      "End-to-end creator discovery, creative scripting, production coordination, and multi-tier influencer campaigns.",
    heroStyle: "creator-grid",
    heroImage: "/images/campaigns/influencer-marketing.jpg",
    description:
      "Audiences trust creators who speak their language. We match brands, films, and launches with vetted regional and national creators—handling outreach, creative direction, scripting, approvals, and synchronized publishing.",
    marketingMethods: [
      {
        title: "Tiered Creator Casting",
        detail: "Balanced mix of macro reach voices and high-trust niche micro-creators.",
      },
      {
        title: "Native Storytelling Scripts",
        detail: "Concepts that feel natural to each creator's style rather than rigid ad reads.",
      },
      {
        title: "Coordinated Wave Publishing",
        detail: "Staggered or simultaneous posting schedules for sustained feed presence.",
      },
      {
        title: "Usage & Whitelisting Readiness",
        detail: "Clean deliverables structured for brand reposting and paid amplification.",
      },
    ],
    platforms: ["Instagram Reels", "Instagram Stories", "YouTube", "YouTube Shorts", "X (Twitter)"],
    deliverables: [
      "Curated Creator Shortlist",
      "Creative Briefs & Hook Scripts",
      "Contracting & Timeline Management",
      "Draft Review & Brand Alignment",
      "Coordinated Go-Live Execution",
      "Campaign Wrap Summary",
    ],
    relatedSlugs: ["brand-promotions", "social-media-marketing", "movie-promotions"],
    projects: [
      {
        slug: "regional-creator-collab-wave",
        categorySlug: "influencer-marketing",
        title: "Regional Creator Collab Wave",
        subtitle: "Multi-creator storytelling for entertainment & lifestyle",
        format: "Creator Reels + Story Tags",
        summary:
          "Structured creator collaboration bringing together entertainment, lifestyle, and commentary voices around a unified campaign hook.",
        approach: [
          "Shortlisted creators based on audience relevance and content tone.",
          "Provided flexible hook prompts so each reel retained authentic creator personality.",
          "Managed review cycles and synchronized publishing across launch week.",
        ],
        platforms: ["Instagram Reels", "Instagram Stories", "YouTube Shorts"],
        deliverables: [
          "Creator Roster & Briefs",
          "Native Reel Productions",
          "Launch-Week Publishing",
        ],
        instagramUrl: "https://www.instagram.com/flyhighmedia.in/",
        mediaKind: "campaign",
        accentLabel: "CREATOR WAVE",
      },
      {
        slug: "founder-and-talent-podcasts",
        categorySlug: "influencer-marketing",
        title: "Creator Interview & Clipping",
        subtitle: "Long-form conversations cut for high-retention feeds",
        format: "YouTube + Short-Form Clips",
        summary:
          "Collaborative video conversations repurposed into crisp vertical clips for maximum cross-platform visibility.",
        approach: [
          "Planned conversation topics around high-curiosity audience questions.",
          "Extracted punchy 30–45 second vertical clips with dynamic captions.",
          "Cross-posted across creator and brand channels.",
        ],
        platforms: ["YouTube", "Instagram Reels", "YouTube Shorts"],
        deliverables: [
          "Conversation Structure",
          "Vertical Clip Package",
          "Cross-Channel Distribution",
        ],
        instagramUrl: "https://www.instagram.com/flyhighmedia.in/",
        mediaKind: "video",
        accentLabel: "TALENT COLLAB",
      },
    ],
  },
  {
    slug: "meme-marketing",
    title: "Meme Marketing",
    shortTitle: "Memes",
    eyebrow: "CULTURAL VELOCITY",
    heroHeadline: "TURN BRAND MESSAGES INTO SHAREABLE INTERNET CULTURE.",
    heroDescription:
      "Fast, culturally sharp meme formats and entertainment page networks that earn organic shares and conversation.",
    heroStyle: "viral-pulse",
    heroImage: "/images/campaigns/meme-marketing.jpg",
    description:
      "People skip ads, but they share memes. Fly High Media designs brand-safe, culturally fluent meme campaigns distributed through active entertainment, cinema, and youth-culture networks—turning passive scrollers into active sharers.",
    marketingMethods: [
      {
        title: "Trend-Jacking & Format Adaptation",
        detail: "Rapid-response creative formats built around current pop-culture and cinema templates.",
      },
      {
        title: "Original Template Creation",
        detail: "Custom reaction frames and dialogue cuts engineered specifically for your film or brand.",
      },
      {
        title: "Multi-Page Network Seeding",
        detail: "Coordinated drops across regional and national meme hubs for broad organic reach.",
      },
      {
        title: "Brand-Safe Humor Guardrails",
        detail: "Sharp, witty concepts vetted to protect brand reputation while staying genuinely funny.",
      },
    ],
    platforms: ["Instagram", "X (Twitter)", "Facebook", "Threads", "WhatsApp Channels"],
    deliverables: [
      "Meme Concept & Copy Bank",
      "Static, Carousel & Video Meme Assets",
      "Entertainment Page Distribution",
      "Trend-Response Creative Sprints",
      "Comment-Section Engagement Support",
    ],
    relatedSlugs: ["movie-promotions", "social-media-marketing", "brand-promotions"],
    projects: [
      {
        slug: "cinema-dialogue-meme-sprint",
        categorySlug: "meme-marketing",
        title: "Cinema Dialogue Meme Sprint",
        subtitle: "Relatable pop-culture templates for release buzz",
        format: "Static + Video Memes",
        summary:
          "High-frequency meme sprint transforming film moments and relatable everyday scenarios into shareable feed posts.",
        approach: [
          "Developed multiple humor angles—fan nostalgia, weekend plans, and friend-group banter.",
          "Formatted assets for square feeds, carousels, and short video memes.",
          "Distributed across curated entertainment pages in staggered waves.",
        ],
        platforms: ["Instagram", "X (Twitter)", "Facebook"],
        deliverables: [
          "Custom Meme Templates",
          "Video Meme Edits",
          "Multi-Page Rollout",
        ],
        instagramUrl: "https://www.instagram.com/flyhighmedia.in/",
        mediaKind: "campaign",
        accentLabel: "MEME NETWORK",
      },
      {
        slug: "brand-relatability-series",
        categorySlug: "meme-marketing",
        title: "Brand Relatability Series",
        subtitle: "Topical humor connecting products with daily life",
        format: "Carousel + Reel Memes",
        summary:
          "Ongoing meme series designed to keep a consumer brand top-of-mind without sounding like a traditional advertisement.",
        approach: [
          "Mapped audience pain points into lighthearted, relatable visual jokes.",
          "Blended subtle product integration into trending audio and static formats.",
          "Maintained consistent visual polish while keeping native meme energy.",
        ],
        platforms: ["Instagram", "Threads", "X (Twitter)"],
        deliverables: [
          "Monthly Meme Calendar",
          "Native Visual & Reel Memes",
          "Trend Adaptation",
        ],
        instagramUrl: "https://www.instagram.com/flyhighmedia.in/",
        mediaKind: "reel",
        accentLabel: "CULTURE SERIES",
      },
    ],
  },
  {
    slug: "brand-promotions",
    title: "Brand Promotions",
    shortTitle: "Brands",
    eyebrow: "BRAND EXPERIENCES & LAUNCHES",
    heroHeadline: "ELEVATE YOUR BRAND WITH CINEMATIC PRESENCE.",
    heroDescription:
      "Launch films, visual campaigns, digital activations, and omnichannel brand storytelling built for modern audiences.",
    heroStyle: "brand-monolith",
    description:
      "We help ambitious brands break through digital noise with high-contrast visual identity, launch films, creator partnerships, and cohesive promotional campaigns that command respect and recall.",
    marketingMethods: [
      {
        title: "Campaign Positioning & Narrative",
        detail: "Sharp messaging frameworks that give every visual and video asset a clear purpose.",
      },
      {
        title: "Cinematic Brand Films & Reels",
        detail: "High-production vertical and widescreen storytelling tailored for digital-first attention.",
      },
      {
        title: "Launch & Activation Blueprints",
        detail: "Coordinated teaser, reveal, and post-launch momentum across social and creator channels.",
      },
      {
        title: "Visual Consistency Systems",
        detail: "Unified typography, motion language, and campaign key art across every touchpoint.",
      },
    ],
    platforms: ["Instagram", "YouTube", "LinkedIn", "X (Twitter)", "Facebook"],
    deliverables: [
      "Brand Campaign Strategy",
      "Hero Brand Video / Reel Suite",
      "Key Visuals & Digital Posters",
      "Launch Rollout Calendar",
      "Creator & Page Amplification",
    ],
    relatedSlugs: ["social-media-marketing", "influencer-marketing", "meme-marketing"],
    projects: [
      {
        slug: "signature-brand-launch-film",
        categorySlug: "brand-promotions",
        title: "Signature Brand Launch Film",
        subtitle: "High-contrast visual storytelling for brand positioning",
        format: "Hero Film + Social Cutdowns",
        summary:
          "A cinematic brand introduction package pairing a flagship launch video with modular social cutdowns and key art.",
        approach: [
          "Crafted a tight narrative script focused on brand differentiation.",
          "Delivered widescreen master edits alongside vertical social-first cutdowns.",
          "Supported launch week with coordinated story sequences and posters.",
        ],
        platforms: ["Instagram", "YouTube", "LinkedIn"],
        deliverables: [
          "Flagship Brand Film",
          "Vertical Social Cutdowns",
          "Launch Key Visuals",
        ],
        instagramUrl: "https://www.instagram.com/flyhighmedia.in/",
        mediaKind: "video",
        accentLabel: "BRAND LAUNCH",
      },
      {
        slug: "retail-and-product-spotlight",
        categorySlug: "brand-promotions",
        title: "Product Spotlight Campaign",
        subtitle: "Multi-format promotional assets for new offerings",
        format: "Posters + Motion Reels",
        summary:
          "Focused product promotion system built to showcase features, aesthetic appeal, and real-world use cases.",
        approach: [
          "Designed dark-studio product visual frames with crisp typography.",
          "Produced fast-paced feature highlight reels for Instagram and YouTube Shorts.",
          "Aligned messaging for direct WhatsApp and website inquiry flows.",
        ],
        platforms: ["Instagram", "YouTube Shorts", "Facebook"],
        deliverables: [
          "Product Visual Suite",
          "Feature Highlight Reels",
          "Conversion Story Frames",
        ],
        instagramUrl: "https://www.instagram.com/flyhighmedia.in/",
        mediaKind: "poster",
        accentLabel: "PRODUCT PUSH",
      },
    ],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    shortTitle: "Social Media",
    eyebrow: "ALWAYS-ON GROWTH SYSTEMS",
    heroHeadline: "CONSISTENT CREATIVE MOMENTUM THAT BUILDS REAL EQUITY.",
    heroDescription:
      "Content calendars, reel production, visual design systems, and active community management for brands and creators.",
    heroStyle: "social-matrix",
    heroImage: "/images/campaigns/social-media-marketing.jpg",
    description:
      "Great social channels don't happen by accident. We run end-to-end social media ecosystems—combining editorial calendars, cinematic reels, carousel design, and community engagement so your brand stays relevant every week.",
    marketingMethods: [
      {
        title: "Content Pillar Architecture",
        detail: "Balanced monthly programming across authority, entertainment, product, and culture.",
      },
      {
        title: "Reel-First Production Cadence",
        detail: "Short-form video concepts edited for hook retention, pacing, and shareability.",
      },
      {
        title: "Editorial Carousels & Grid Curation",
        detail: "Cohesive dark-luxury or brand-native grid aesthetics that elevate perceived value.",
      },
      {
        title: "Community & Story Engagement",
        detail: "Interactive story sequences, polls, and timely comment responses.",
      },
    ],
    platforms: ["Instagram", "YouTube Shorts", "LinkedIn", "X (Twitter)", "Facebook", "Threads"],
    deliverables: [
      "Monthly Content Calendar",
      "Reels & Short-Form Video Edits",
      "Static & Carousel Graphic Suite",
      "Copywriting & Hashtag Architecture",
      "Story Sequences & Community Engagement",
    ],
    relatedSlugs: ["brand-promotions", "meme-marketing", "influencer-marketing"],
    projects: [
      {
        slug: "always-on-instagram-engine",
        categorySlug: "social-media-marketing",
        title: "Always-On Instagram Engine",
        subtitle: "Cohesive grid design, reels cadence & story engagement",
        format: "Reels + Carousels + Stories",
        summary:
          "Structured monthly social media management system designed to turn an Instagram profile into a high-trust digital storefront.",
        approach: [
          "Established visual templates and typography rules for instant brand recognition.",
          "Produced weekly reels mixing storytelling, behind-the-scenes, and showcase cuts.",
          "Implemented story sequences to drive direct profile inquiries.",
        ],
        platforms: ["Instagram", "Threads"],
        deliverables: [
          "Monthly Grid & Reel System",
          "Brand Typography Templates",
          "Story & DM Funnel",
        ],
        instagramUrl: "https://www.instagram.com/flyhighmedia.in/",
        mediaKind: "reel",
        accentLabel: "SOCIAL ENGINE",
      },
      {
        slug: "cross-platform-content-sync",
        categorySlug: "social-media-marketing",
        title: "Cross-Platform Content Sync",
        subtitle: "Unified distribution across Instagram, YouTube & X",
        format: "Multi-Channel Content",
        summary:
          "Repurposing and native formatting workflow that keeps brand messaging sharp across every major social feed.",
        approach: [
          "Adapted core hero assets into platform-native ratios and copy tones.",
          "Scheduled consistent weekly drops aligned with peak audience hours.",
          "Maintained unified campaign narratives across video and text platforms.",
        ],
        platforms: ["Instagram", "YouTube Shorts", "X (Twitter)", "LinkedIn"],
        deliverables: [
          "Platform Adaptation Matrix",
          "Weekly Publishing Schedule",
          "Cross-Channel Copywriting",
        ],
        instagramUrl: "https://www.instagram.com/flyhighmedia.in/",
        mediaKind: "campaign",
        accentLabel: "OMNICHANNEL",
      },
    ],
  },
  {
    slug: "political-campaigns",
    title: "Political Campaigns",
    shortTitle: "Political",
    eyebrow: "CIVIC & LEADERSHIP OUTREACH",
    heroHeadline: "CLEAR LEADERSHIP MESSAGING THAT REACHES EVERY VOTER.",
    heroDescription:
      "Strategic digital outreach, constituency-focused reels, speech highlights, manifesto visuals, and rapid-response social communication.",
    heroStyle: "brand-monolith",
    heroImage: "/images/campaigns/political-campaigns.jpg",
    description:
      "Modern public campaigns are won through clarity, consistency, and hyper-local trust. Fly High Media builds structured digital campaign rooms—translating speeches, grassroots initiatives, and public vision into high-retention regional reels, WhatsApp-ready graphics, and multi-platform voter communication.",
    marketingMethods: [
      {
        title: "Constituency & Booth-Level Content",
        detail: "Hyper-local language creatives, ward/constituency updates, and community-focused storytelling.",
      },
      {
        title: "Speech & Rally Reel Cutdowns",
        detail: "Crisp vertical highlights from public addresses with clear subtitles and key policy takeaways.",
      },
      {
        title: "WhatsApp & Grassroots Broadcast Packs",
        detail: "Share-ready vertical videos, manifesto cards, and event invites formatted for fast community forwarding.",
      },
      {
        title: "Rapid-Response & Narrative Desk",
        detail: "Timely, fact-based visual clarifications and daily campaign momentum updates.",
      },
    ],
    platforms: ["Instagram", "YouTube", "YouTube Shorts", "Facebook", "X (Twitter)", "WhatsApp Channels"],
    deliverables: [
      "Digital Campaign Communication Roadmap",
      "Daily Speech & Rally Vertical Reels",
      "Manifesto & Initiative Infographic Suite",
      "WhatsApp Broadcast Visual & Video Packs",
      "Regional Language Subtitling & Voiceover Edits",
      "Multi-Platform Publishing & Coordination",
    ],
    relatedSlugs: ["social-media-marketing", "influencer-marketing", "meme-marketing"],
    projects: [
      {
        slug: "constituency-digital-war-room",
        categorySlug: "political-campaigns",
        title: "Constituency Digital Outreach System",
        subtitle: "Daily grassroots storytelling, WhatsApp packs & local reels",
        format: "Reels + WhatsApp Broadcasts",
        summary:
          "Structured digital communication engine designed to keep constituency outreach visible, organized, and consistent across Instagram, Facebook, YouTube, and WhatsApp.",
        approach: [
          "Organized daily field visits and public interactions into crisp 30-second vertical story reels.",
          "Created regional-language manifesto and development cards optimized for WhatsApp sharing.",
          "Maintained a unified visual identity across banners, thumbnails, and social feeds.",
        ],
        platforms: ["Instagram", "Facebook", "YouTube Shorts", "WhatsApp Channels"],
        deliverables: [
          "Daily Field & Rally Reels",
          "WhatsApp Shareable Visuals",
          "Constituency Update Carousels",
        ],
        instagramUrl: "https://www.instagram.com/flyhighmedia.in/",
        mediaKind: "video",
        accentLabel: "CONSTITUENCY DESK",
      },
      {
        slug: "leadership-vision-reel-series",
        categorySlug: "political-campaigns",
        title: "Leadership Vision & Speech Highlights",
        subtitle: "High-retention speech cutdowns & policy explainers",
        format: "YouTube + Short-Form Video",
        summary:
          "Editorial video series turning long-form speeches and town-hall conversations into clear, subtitled vertical clips for younger and mobile-first voters.",
        approach: [
          "Extracted the strongest 20–45 second policy and vision moments from longer addresses.",
          "Added bold readable captions in regional and English scripts for sound-off viewing.",
          "Distributed synchronized clips across YouTube Shorts, Instagram Reels, and X.",
        ],
        platforms: ["YouTube Shorts", "Instagram Reels", "X (Twitter)"],
        deliverables: [
          "Subtitled Speech Cutdowns",
          "Policy Explainer Graphics",
          "Cross-Platform Distribution",
        ],
        instagramUrl: "https://www.instagram.com/flyhighmedia.in/",
        mediaKind: "reel",
        accentLabel: "VISION SERIES",
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): CampaignCategory | undefined {
  return CAMPAIGN_CATEGORIES.find((cat) => cat.slug === slug);
}

export function getProjectBySlugs(
  categorySlug: string,
  projectSlug: string
): { category: CampaignCategory; project: CampaignProject } | undefined {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return undefined;
  const project = category.projects.find((p) => p.slug === projectSlug);
  if (!project) return undefined;
  return { category, project };
}
