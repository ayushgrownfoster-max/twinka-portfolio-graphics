export type CreativeCategory =
  | "All Works"
  | "Social Media Marketing"
  | "Graphic Design"
  | "Instagram & 9-Grid"
  | "Carousels & Infographics"
  | "Ad Creatives & Posters"
  | "Brand & UI Kits";

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  client: string;
  industry: string;
  year: string;
  primaryCategory: "Social Media Marketing" | "Graphic Design";
  categories: CreativeCategory[];
  tags: string[];
  summary: string;
  description: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  tools: string[];
  metrics: ProjectMetric[];
  image: string;
  secondaryImages: string[];
  socialHandle?: string;
  appreciations: number;
  views: string;
  viewsNumeric: number;
  featured: boolean;
  verified: boolean;
}

export interface CapabilityPillar {
  number: string;
  tag: string;
  title: string;
  description: string;
  metricValue: string;
  metricLabel: string;
  category: "Graphic Design" | "Social Media Marketing";
}

export interface WorkflowStage {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ClientPartner {
  name: string;
  region: string;
  sector: string;
}

export const PROFILE = {
  name: "Twinka Singhal",
  shortName: "Twinka",
  role: "Graphic Designer & Social Media Marketing Specialist",
  tagline:
    "I don't just post images. I engineer cohesive visual narratives that turn passive scrollers into passionate brand advocates.",
  heroHeadline: "Visual content engineered for scroll-stopping growth.",
  heroDescription:
    "I design high-converting visual brand identities, Instagram multi-slide carousels, aesthetic 9-grid feed layouts, and end-to-end social media marketing strategies that captivate audiences, foster organic community growth, and convert followers into loyal customers.",
  aboutHeadline: "Graphic design & social media engineered to captivate.",
  aboutLead:
    "I'm Twinka Singhal, a senior graphic designer and social media marketing specialist with 8+ years of experience shaping visual identities and social presence for lifestyle, D2C, luxury, and tech brands globally.",
  aboutBody:
    "I bridge the gap between world-class graphic design and ruthless social media algorithms. By combining magazine-grade editorial layouts, high-retention carousels, and strategic content planning, I help brands establish unmistakable prestige, grow organic followings, and drive direct customer conversions.",
  location: "India · Working with USA, UK, GCC & Global Clients",
  platforms: "Instagram · LinkedIn · Pinterest",
  formats: "Carousels · Feed Grids · Social Ads",
  email: "twinkasinghal8@gmail.com",
  upworkUrl:
    "https://www.upwork.com/freelancers/~01a3b32123f9eff361?mp_source=share",
  instagramUrl: "https://instagram.com",
  linkedinUrl: "https://linkedin.com",
  avatar: "/images/twinka-avatar.svg",
  heroStats: [
    { value: "500+", label: "Social posts & graphics designed" },
    { value: "12M+", label: "Organic social impressions" },
    { value: "4.8X", label: "Average engagement boost" },
    { value: "8+", label: "Years in graphic & social media" },
  ],
};

export const CATEGORY_STRIP: {
  id: CreativeCategory;
  label: string;
  countLabel: string;
  thumb: string;
}[] = [
  {
    id: "All Works",
    label: "All Creative Works",
    countLabel: "12 Projects",
    thumb: "/images/portfolio/aura-living.jpg",
  },
  {
    id: "Social Media Marketing",
    label: "Social Media Marketing",
    countLabel: "6 Case Studies",
    thumb: "/images/portfolio/matchasip.svg",
  },
  {
    id: "Graphic Design",
    label: "Graphic Design",
    countLabel: "6 Case Studies",
    thumb: "/images/portfolio/velvet-couture.jpg",
  },
  {
    id: "Instagram & 9-Grid",
    label: "Instagram 9-Grid",
    countLabel: "4 Visual Feeds",
    thumb: "/images/portfolio/luxe-interiors.svg",
  },
  {
    id: "Carousels & Infographics",
    label: "Carousels & Infographics",
    countLabel: "5 Decks",
    thumb: "/images/portfolio/neotech-saas.jpg",
  },
  {
    id: "Ad Creatives & Posters",
    label: "Ad Banners & Posters",
    countLabel: "4 Campaigns",
    thumb: "/images/portfolio/pulse-athletics.jpg",
  },
  {
    id: "Brand & UI Kits",
    label: "Brand & App UI Kits",
    countLabel: "4 Systems",
    thumb: "/images/portfolio/zenith-app.svg",
  },
];

export const PROJECTS: PortfolioProject[] = [
  {
    slug: "aura-living-instagram-branding",
    title: "Aura Living Aesthetic Instagram Grid & Brand Visuals",
    client: "Aura Living Goods",
    industry: "Home & Lifestyle",
    year: "2026",
    primaryCategory: "Social Media Marketing",
    categories: ["All Works", "Social Media Marketing", "Instagram & 9-Grid", "Carousels & Infographics"],
    tags: ["Instagram Marketing", "9-Grid Design", "Graphic Design"],
    summary:
      "Editorial 9-grid curation, warm minimalist lifestyle graphics, and multi-slide carousel guides driving 4.8x higher engagement.",
    description:
      "Complete social media aesthetic overhaul for a modern home and lifestyle brand. Designed a cohesive 9-grid Instagram feed, bespoke carousel templates for interior decor guides, and branded story highlight icons that elevated brand value.",
    challenge:
      "Aura Living Goods had strong physical products but an inconsistent Instagram feed that failed to communicate tactile warmth or drive saves from interior-curious shoppers.",
    solution:
      "Re-architected the Instagram profile around an intentional 9-grid visual rhythm, pairing sunlit lifestyle vignettes with high-save educational room styling carousels and cohesive typography.",
    deliverables: [
      "24 custom multi-slide educational carousels",
      "Cohesive 9-grid visual feed architecture",
      "Branded Story highlight covers & template kit",
      "Monthly content calendar & hashtag framework",
    ],
    tools: ["Figma", "Photoshop", "Illustrator", "Canva Pro", "Later", "Meta Creator Studio"],
    metrics: [
      { value: "4.8x", label: "Engagement Rate" },
      { value: "+320%", label: "Post Saves" },
      { value: "24", label: "Custom Carousel Sets" },
    ],
    image: "/images/portfolio/aura-living.jpg",
    secondaryImages: ["/images/portfolio/luxe-interiors.svg", "/images/portfolio/verde-living.jpg"],
    socialHandle: "instagram.com/auralivinggoods",
    appreciations: 684,
    views: "18.4k",
    viewsNumeric: 18400,
    featured: true,
    verified: true,
  },
  {
    slug: "velvet-couture-dubai-lookbook",
    title: "Velvet Couture Dubai Luxury Editorial & Social Launch",
    client: "Velvet Couture Dubai",
    industry: "Luxury Fashion",
    year: "2026",
    primaryCategory: "Graphic Design",
    categories: ["All Works", "Graphic Design", "Instagram & 9-Grid", "Ad Creatives & Posters"],
    tags: ["Graphic Design", "Luxury Fashion", "Editorial Lookbook"],
    summary:
      "Haute couture typographic lookbooks, moody video cover cards, and luxury carousel layouts across GCC markets.",
    description:
      "Designed a high-fashion digital lookbook and VIP social launch suite for Velvet Couture Dubai, blending Swiss magazine-grade serif typography with refined layout pacing for affluent GCC audiences.",
    challenge:
      "Luxury atelier launches require unmistakable restraint and prestige—standard promotional social banners dilute perceived couture value.",
    solution:
      "Crafted magazine-inspired multi-slide lookbook carousels, bespoke VIP invitation story cards, and moody Reel cover compositions calibrated for swipe-through storytelling.",
    deliverables: [
      "Haute couture editorial lookbook carousels",
      "VIP private showing Story invitation kit",
      "Moody Reel cover typography system",
      "GCC paid social creative variants",
    ],
    tools: ["Adobe InDesign", "Photoshop", "Illustrator"],
    metrics: [
      { value: "3.4M", label: "Impressions" },
      { value: "6.2%", label: "Swipe CTR" },
      { value: "140+", label: "VIP Bookings" },
    ],
    image: "/images/portfolio/velvet-couture.jpg",
    secondaryImages: ["/images/portfolio/aura-living.jpg", "/images/portfolio/glow-botanicals.svg"],
    appreciations: 592,
    views: "15.9k",
    viewsNumeric: 15900,
    featured: true,
    verified: true,
  },
  {
    slug: "matchasip-viral-carousel-growth",
    title: "MatchaSip Organics Viral D2C Social Growth & Carousel Graphics",
    client: "MatchaSip Organics",
    industry: "D2C Beverage",
    year: "2026",
    primaryCategory: "Social Media Marketing",
    categories: ["All Works", "Social Media Marketing", "Carousels & Infographics"],
    tags: ["Social Media Marketing", "Carousel Design", "D2C Growth"],
    summary:
      "Vibrant retro-pop recipe carousels, matcha benefits infographics, and Reel covers resulting in 1.4M organic views.",
    description:
      "Built a share-worthy visual engine for MatchaSip Organics centered on retro-pop recipe guides, botanical antioxidant infographics, and kinetic Reel cover thumbnails that sparked 10x community shares.",
    challenge:
      "Stand out in a crowded wellness beverage feed and turn casual beverage lovers into repeat D2C subscribers organically.",
    solution:
      "Paired punchy botanical color blocking with step-by-step iced matcha recipe carousels and interactive Story polls designed specifically for saves and DM forwards.",
    deliverables: [
      "Retro-pop visual recipe carousel series",
      "Ingredient & health benefit infographics",
      "Cohesive Reel cover & Story poll templates",
      "Organic D2C growth & launch calendar",
    ],
    tools: ["Figma", "Canva", "Photoshop"],
    metrics: [
      { value: "1.4M+", label: "Organic Views" },
      { value: "+38%", label: "Follower Growth" },
      { value: "1,200+", label: "Monthly Orders" },
    ],
    image: "/images/portfolio/matchasip.svg",
    secondaryImages: ["/images/portfolio/artisan-brew.jpg", "/images/portfolio/verde-living.jpg"],
    appreciations: 741,
    views: "22.1k",
    viewsNumeric: 22100,
    featured: true,
    verified: true,
  },
  {
    slug: "neotech-b2b-linkedin-infographics",
    title: "NeoTech B2B SaaS LinkedIn Carousels & Infographic Creatives",
    client: "NeoTech SaaS",
    industry: "Cloud & Data Software",
    year: "2026",
    primaryCategory: "Graphic Design",
    categories: ["All Works", "Graphic Design", "Carousels & Infographics", "Brand & UI Kits"],
    tags: ["Graphic Design", "B2B Infographics", "LinkedIn PDF"],
    summary:
      "Sleek high-contrast data infographics, tech framework slides, and executive thought-leadership carousels.",
    description:
      "Transformed dense cloud architecture whitepapers into crisp, executive-ready LinkedIn PDF slide decks and vector framework diagrams tailored for senior IT decision makers.",
    challenge:
      "Complex B2B data insights often get skipped on LinkedIn feeds due to text-heavy walls and uninspired stock graphics.",
    solution:
      "Established a modular infographic system with crisp geometric data visualizations, clear typographic hierarchy, and single-idea slide pacing.",
    deliverables: [
      "18 executive LinkedIn PDF carousel decks",
      "Vector cloud architecture & data diagrams",
      "Reusable Figma component slide library",
    ],
    tools: ["Figma", "Adobe Illustrator", "Notion"],
    metrics: [
      { value: "540+", label: "LinkedIn Shares" },
      { value: "8.4%", label: "Engagement Rate" },
      { value: "18", label: "Executive Carousels" },
    ],
    image: "/images/portfolio/neotech-saas.jpg",
    secondaryImages: ["/images/portfolio/digicomplish.svg", "/images/portfolio/zenith-app.svg"],
    appreciations: 468,
    views: "11.8k",
    viewsNumeric: 11800,
    featured: false,
    verified: true,
  },
  {
    slug: "glow-botanicals-skincare-feed",
    title: "Glow Botanicals Skincare Social Identity & Feed Design",
    client: "Glow Botanicals",
    industry: "Organic Skincare",
    year: "2025",
    primaryCategory: "Social Media Marketing",
    categories: ["All Works", "Social Media Marketing", "Instagram & 9-Grid", "Brand & UI Kits"],
    tags: ["Social Media Marketing", "Skincare", "Brand Kit"],
    summary:
      "Soft botanical aesthetic, custom line-art product spotlights, and customer before-after story templates.",
    description:
      "Crafted a serene botanical social identity kit for Glow Botanicals—combining custom leaf illustrations, ingredient education cards, and social proof story templates.",
    challenge:
      "Unify product launch graphics and user-generated skincare reviews under one cohesive, trustworthy visual standard.",
    solution:
      "Built 45 modular Figma and Photoshop templates pairing clean editorial margins with custom botanical line art and ritual spotlight carousels.",
    deliverables: [
      "45 editable brand social templates",
      "Custom botanical line-art & icon suite",
      "Ingredient spotlight & before-after story frames",
    ],
    tools: ["Figma", "Lightroom", "Photoshop"],
    metrics: [
      { value: "+240%", label: "Story Interactions" },
      { value: "45", label: "Custom Templates" },
      { value: "100%", label: "Brand Consistency" },
    ],
    image: "/images/portfolio/glow-botanicals.svg",
    secondaryImages: ["/images/portfolio/verde-living.jpg", "/images/portfolio/aura-living.jpg"],
    appreciations: 519,
    views: "13.6k",
    viewsNumeric: 13600,
    featured: false,
    verified: true,
  },
  {
    slug: "pulse-athletics-promo-posters",
    title: "Pulse Athletics High-Impact Social Ad Creatives & Banners",
    client: "Pulse Athletics",
    industry: "Fitness & Wellness",
    year: "2025",
    primaryCategory: "Graphic Design",
    categories: ["All Works", "Graphic Design", "Ad Creatives & Posters"],
    tags: ["Graphic Design", "Poster Design", "Paid Social Ads"],
    summary:
      "Dynamic athletic typography, high-contrast poster visuals, and motivational workout challenge story assets.",
    description:
      "Engineered a high-energy paid and organic social campaign for Pulse Athletics gym launches, pairing bold kinetic display type with direct-response callouts.",
    challenge:
      "Drive local trial pass signups across Meta and Instagram Stories in a saturated fitness ad landscape.",
    solution:
      "Created 35 high-contrast ad banner variants and workout challenge story assets optimized for 0.5-second thumb-stop readability.",
    deliverables: [
      "35 direct-response Meta & Story ad variants",
      "Kinetic poster & launch countdown graphics",
      "30-day workout challenge Story template pack",
    ],
    tools: ["Adobe Photoshop", "Illustrator", "After Effects"],
    metrics: [
      { value: "5.4%", label: "Ad CTR" },
      { value: "1,200+", label: "Pass Signups" },
      { value: "35", label: "Ad Banner Variants" },
    ],
    image: "/images/portfolio/pulse-athletics.jpg",
    secondaryImages: ["/images/portfolio/designcon-summit.svg", "/images/portfolio/zenith-app.svg"],
    appreciations: 435,
    views: "10.9k",
    viewsNumeric: 10900,
    featured: false,
    verified: true,
  },
  {
    slug: "luxe-interiors-social-strategy",
    title: "Luxe Interior Architecture Social Media Strategy & Lookbook",
    client: "Luxe Interiors",
    industry: "Architecture & Design",
    year: "2026",
    primaryCategory: "Social Media Marketing",
    categories: ["All Works", "Social Media Marketing", "Instagram & 9-Grid"],
    tags: ["Social Media Marketing", "Architecture", "Lookbook"],
    summary:
      "Architectural project showcase carousels, Pinterest moodboards, and client video testimonial cards.",
    description:
      "Positioned Luxe Interiors as an authority studio through curated 9-grid architectural storytelling, Pinterest visual moodboards, and refined testimonial highlight cards.",
    challenge:
      "Convert passive design admirers on Instagram and Pinterest into qualified high-ticket residential architecture inquiries.",
    solution:
      "Structured a 9-grid showcase alternating completed room reveals, material palette breakdowns, and client proof cards with clear consultation CTAs.",
    deliverables: [
      "9-grid architectural feed overhaul",
      "Pinterest moodboard & case study pins",
      "Video tour cover frames & testimonial cards",
    ],
    tools: ["Figma", "InDesign", "Photoshop"],
    metrics: [
      { value: "85+", label: "High-Ticket Leads" },
      { value: "4.2x", label: "Profile Clicks" },
      { value: "92K", label: "Monthly Reach" },
    ],
    image: "/images/portfolio/luxe-interiors.svg",
    secondaryImages: ["/images/portfolio/aura-living.jpg", "/images/portfolio/velvet-couture.jpg"],
    appreciations: 493,
    views: "12.4k",
    viewsNumeric: 12400,
    featured: false,
    verified: true,
  },
  {
    slug: "zenith-app-social-campaign",
    title: "Zenith Productivity Mobile App Social Media Launch & UI Cards",
    client: "Zenith App",
    industry: "Mobile Software",
    year: "2026",
    primaryCategory: "Graphic Design",
    categories: ["All Works", "Graphic Design", "Brand & UI Kits", "Carousels & Infographics"],
    tags: ["Graphic Design", "App UI Cards", "Launch Campaign"],
    summary:
      "3D device mockups, feature breakdown carousels, and animated social media teasers for app launch.",
    description:
      "Designed the visual launch campaign for Zenith Productivity App, showcasing floating 3D interface mockups, clean feature walkthrough carousels, and interactive countdown Story stickers.",
    challenge:
      "Explain multi-feature productivity workflows visually on social feeds before users ever reach the App Store.",
    solution:
      "Produced 12 crisp feature breakdown carousels with zoomed-in UI callouts and tactile 3D device renders.",
    deliverables: [
      "12 feature breakdown social carousels",
      "3D floating smartphone UI showcase graphics",
      "Launch countdown & teaser Story assets",
    ],
    tools: ["Figma", "Blender", "Photoshop"],
    metrics: [
      { value: "50K+", label: "Pre-Orders" },
      { value: "12", label: "Feature Carousels" },
      { value: "4.9%", label: "Profile Visit Rate" },
    ],
    image: "/images/portfolio/zenith-app.svg",
    secondaryImages: ["/images/portfolio/neotech-saas.jpg", "/images/portfolio/pulse-athletics.jpg"],
    appreciations: 615,
    views: "16.7k",
    viewsNumeric: 16700,
    featured: false,
    verified: true,
  },
  {
    slug: "verde-living-organics-community",
    title: "Verde Living Organics Community Story & Eco Feed Kit",
    client: "Verde Living Organics",
    industry: "Sustainable Lifestyle",
    year: "2025",
    primaryCategory: "Social Media Marketing",
    categories: ["All Works", "Social Media Marketing", "Instagram & 9-Grid"],
    tags: ["Community Growth", "Story Kits", "Eco Brand"],
    summary:
      "Daily story interaction series, user-generated content curation, and brand ambassador visual kits across Instagram.",
    description:
      "Built an interactive eco-lifestyle community program with tactile paper-inspired graphics, daily Story prompt stickers, and ambassador showcase frames.",
    challenge:
      "Turn one-time eco shoppers into an active, vocal community sharing daily sustainable swaps.",
    solution:
      "Created cohesive UGC framing templates and interactive Story poll templates that boosted daily replies and organic brand tags.",
    deliverables: [
      "Daily Story interaction & poll kit",
      "UGC curation & ambassador graphic frames",
      "Monthly community calendar",
    ],
    tools: ["Figma", "Canva Pro", "Later"],
    metrics: [
      { value: "18%", label: "Story Reply Rate" },
      { value: "+180%", label: "Organic Mentions" },
      { value: "22K+", label: "Community Members" },
    ],
    image: "/images/portfolio/verde-living.jpg",
    secondaryImages: ["/images/portfolio/glow-botanicals.svg", "/images/portfolio/matchasip.svg"],
    appreciations: 388,
    views: "9.4k",
    viewsNumeric: 9400,
    featured: false,
    verified: true,
  },
  {
    slug: "digicomplish-linkedin-leadership",
    title: "Digicomplish Executive LinkedIn Branding & Carousel System",
    client: "Digicomplish",
    industry: "Talent & Executive Search",
    year: "2025",
    primaryCategory: "Social Media Marketing",
    categories: ["All Works", "Social Media Marketing", "Carousels & Infographics"],
    tags: ["LinkedIn Growth", "Executive Branding", "B2B Strategy"],
    summary:
      "Personal branding for founders and corporate LinkedIn content strategy turning industry insights into inbound pipeline.",
    description:
      "Designed a unified executive LinkedIn identity and content design workflow for Digicomplish leadership across India and UK hiring markets.",
    challenge:
      "Establish founder authority and generate consistent inbound client meetings without relying on cold outreach.",
    solution:
      "Paired high-clarity LinkedIn insight carousels and quote graphics with a repeatable weekly editorial cadence.",
    deliverables: [
      "Founder LinkedIn visual identity & banners",
      "Weekly thought-leadership carousel templates",
      "Corporate hiring insight graphic series",
    ],
    tools: ["Figma", "Illustrator", "LinkedIn"],
    metrics: [
      { value: "240K+", label: "Post Impressions" },
      { value: "42", label: "Inbound Meetings" },
      { value: "4.6x", label: "Connection Growth" },
    ],
    image: "/images/portfolio/digicomplish.svg",
    secondaryImages: ["/images/portfolio/neotech-saas.jpg", "/images/portfolio/designcon-summit.svg"],
    appreciations: 356,
    views: "8.8k",
    viewsNumeric: 8800,
    featured: false,
    verified: true,
  },
  {
    slug: "artisan-brew-product-drop",
    title: "Artisan Brew Co. Specialty Coffee Drop Social Campaign",
    client: "Artisan Brew Co.",
    industry: "Specialty Coffee",
    year: "2025",
    primaryCategory: "Graphic Design",
    categories: ["All Works", "Graphic Design", "Ad Creatives & Posters", "Brand & UI Kits"],
    tags: ["Product Drop", "Packaging Graphics", "Social Ads"],
    summary:
      "Synchronized Instagram, TikTok, and Facebook product drop campaigns with teasers, packaging visuals, and launch countdowns.",
    description:
      "Crafted a limited-edition roast drop identity spanning minimalist packaging labels, teaser Story sequences, and high-converting social banners.",
    challenge:
      "Sell out a limited specialty coffee batch within the first week of release across multiple social channels.",
    solution:
      "Orchestrated a 7-day visual teaser countdown paired with origin storytelling cards and crisp product drop graphics.",
    deliverables: [
      "Product drop teaser & countdown graphics",
      "Roast origin storytelling carousels",
      "Cross-platform paid & organic ad banners",
    ],
    tools: ["Photoshop", "Illustrator", "Canva Pro"],
    metrics: [
      { value: "750K", label: "Reach in 7 Days" },
      { value: "100%", label: "Drop Sell-Out" },
      { value: "3.8x", label: "Traffic to Site" },
    ],
    image: "/images/portfolio/artisan-brew.jpg",
    secondaryImages: ["/images/portfolio/matchasip.svg", "/images/portfolio/aura-living.jpg"],
    appreciations: 412,
    views: "10.3k",
    viewsNumeric: 10300,
    featured: false,
    verified: true,
  },
  {
    slug: "designcon-annual-summit",
    title: "DesignCon Annual Summit Event Visual Kit & Speaker Posters",
    client: "DesignCon Annual Summit",
    industry: "Creative Events",
    year: "2026",
    primaryCategory: "Graphic Design",
    categories: ["All Works", "Graphic Design", "Ad Creatives & Posters"],
    tags: ["Event Branding", "Speaker Cards", "Swiss Grid"],
    summary:
      "Real-time social media publishing, speaker quote banners, keynote recap carousels, and attendee live stories.",
    description:
      "Created the modular Swiss-grid social identity for DesignCon Annual Summit, enabling rapid real-time speaker spotlights and live keynote recaps.",
    challenge:
      "Maintain consistent, bold visual design across dozens of live event announcements and real-time speaker recaps.",
    solution:
      "Built a dynamic typographic poster and quote-card system that scaled effortlessly across speaker lineups and live recap carousels.",
    deliverables: [
      "Speaker spotlight & quote banner templates",
      "Keynote recap carousel visual system",
      "Live attendee Story frame kit",
    ],
    tools: ["Figma", "Illustrator", "After Effects"],
    metrics: [
      { value: "1.8M", label: "Event Impressions" },
      { value: "3,200+", label: "Attendee Mentions" },
      { value: "#1", label: "Trending on X" },
    ],
    image: "/images/portfolio/designcon-summit.svg",
    secondaryImages: ["/images/portfolio/pulse-athletics.jpg", "/images/portfolio/digicomplish.svg"],
    appreciations: 527,
    views: "14.1k",
    viewsNumeric: 14100,
    featured: false,
    verified: true,
  },
];

export const CAPABILITIES: CapabilityPillar[] = [
  {
    number: "01",
    tag: "CAROUSELS & FEED GRAPHICS",
    title: "Graphic Design for Social",
    description:
      "Bespoke multi-slide educational carousels, typographic quote cards, infographics, and promotional assets built to stop the scroll.",
    metricValue: "+510%",
    metricLabel: "Post Saves & Bookmarks",
    category: "Graphic Design",
  },
  {
    number: "02",
    tag: "ORGANIC GROWTH & STRATEGY",
    title: "Social Media Marketing",
    description:
      "Cross-platform growth strategies across Instagram, LinkedIn, and Facebook—driving authentic follower acquisition and community engagement.",
    metricValue: "12M+",
    metricLabel: "Organic Impressions",
    category: "Social Media Marketing",
  },
  {
    number: "03",
    tag: "9-GRID HARMONY & MOOD",
    title: "Instagram Grid & Aesthetic",
    description:
      "Curated multi-post feed architectures, harmonious color transitions, and editorial typography that make your profile unforgettable.",
    metricValue: "4.8x",
    metricLabel: "Average Engagement Boost",
    category: "Social Media Marketing",
  },
  {
    number: "04",
    tag: "HIGH-CTR PAID ASSETS",
    title: "Social Media Ad Creatives",
    description:
      "Direct-response static and motion ad creatives for Meta, Pinterest, and TikTok ads engineered to convert viewers into paying buyers.",
    metricValue: "6.2%",
    metricLabel: "Peak Ad Click-Through",
    category: "Graphic Design",
  },
  {
    number: "05",
    tag: "INTERACTIVE ASSETS & COVERS",
    title: "Story & Reel Visual Kits",
    description:
      "Cohesive story highlight icons, animated countdown stickers, question prompts, and aesthetic Reel cover thumbnails.",
    metricValue: "38%",
    metricLabel: "Story Completion Rate",
    category: "Social Media Marketing",
  },
  {
    number: "06",
    tag: "CANVA & FIGMA TEMPLATES",
    title: "Brand Social Identity Kits",
    description:
      "Comprehensive social style guides, bespoke font pairings, mood palettes, and editable template systems for frictionless team publishing.",
    metricValue: "100%",
    metricLabel: "Visual Consistency",
    category: "Graphic Design",
  },
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: "01",
    title: "Brand aesthetic & visual discovery",
    description:
      "We dissect your target audience, competitors, color psychology, and tone of voice to define a distinctive signature aesthetic.",
    deliverable: "Moodboard & visual direction",
  },
  {
    step: "02",
    title: "Content strategy & social calendar",
    description:
      "We map out a structured 30-day content mix: educational carousels, aesthetic lifestyle showcases, social proof, and product drops.",
    deliverable: "Monthly content architecture",
  },
  {
    step: "03",
    title: "Graphic production & carousel design",
    description:
      "I craft bespoke multi-slide carousels, 9-grid feed layouts, infographics, and Story templates using Figma and Adobe Suite.",
    deliverable: "High-resolution visual assets",
  },
  {
    step: "04",
    title: "Viral hook & caption copywriting",
    description:
      "Compelling slide-one headlines, storytelling captions, engagement triggers, and curated hashtag sets that maximize reach.",
    deliverable: "High-retention copy & hashtags",
  },
  {
    step: "05",
    title: "Publishing & community growth",
    description:
      "Strategic scheduling at peak audience times, active story interactions, DM engagement, and community building.",
    deliverable: "Active audience expansion",
  },
  {
    step: "06",
    title: "Analytics & creative iteration",
    description:
      "Continuous review of saves, shares, profile visits, and CTR to double down on winning creative formats and scale engagement.",
    deliverable: "Monthly visual performance report",
  },
];

export const PHILOSOPHY = [
  {
    number: "01",
    title: "Visual-first brand storytelling",
    description:
      "Every post must command attention in the first 0.5 seconds. Great design isn't decoration—it's how modern brands earn trust and respect.",
  },
  {
    number: "02",
    title: "Save & share optimization",
    description:
      "Likes are vanity, saves and shares are growth. I structure carousels and graphics around actionable value that people bookmark and forward.",
  },
  {
    number: "03",
    title: "Harmonious feed architecture",
    description:
      "Your profile is your digital storefront. I create seamless 9-grid color flows and typography systems that make visitors immediately hit Follow.",
  },
  {
    number: "04",
    title: "Design backed by metrics",
    description:
      "Creative decisions informed by real data: testing font weights, color contrasts, hook phrasing, and slide pacing to continually maximize CTR.",
  },
];

export const CLIENT_PARTNERS: ClientPartner[] = [
  { name: "ThoughtSpot", region: "Global / USA", sector: "AI & Search Analytics" },
  { name: "Numeric", region: "USA", sector: "Financial Tech & Accounting" },
  { name: "Riot Platforms", region: "USA", sector: "Infrastructure & Energy Tech" },
  { name: "UNA Fitness", region: "India", sector: "Health & Fitness Chain" },
  { name: "Digicomplish", region: "India / UK", sector: "RPO & Recruitment" },
  { name: "Netciples", region: "Global", sector: "IT & Cloud Solutions" },
  { name: "Primrose School", region: "USA", sector: "Education & Academics" },
  { name: "Aptibit", region: "India", sector: "Software & Technology" },
  { name: "Bootz To Heelz", region: "USA", sector: "Apparel & Retail" },
  { name: "MPME Abrasives", region: "India / GCC", sector: "Industrial Manufacturing" },
  { name: "Munshi OS", region: "India", sector: "B2B SaaS & Productivity" },
  { name: "Belt Conveyor Guarding", region: "North America", sector: "Industrial Safety" },
  { name: "Table Tutor", region: "Global", sector: "EdTech & Learning" },
  { name: "Bell", region: "Canada", sector: "Telecommunications" },
  { name: "Check Point", region: "Global", sector: "Cybersecurity & Network" },
  { name: "Sparx Digital", region: "UK", sector: "Digital Services" },
  { name: "Baruni Solutions", region: "Dubai / GCC", sector: "Enterprise Services" },
  { name: "Slatt Capital", region: "USA", sector: "Commercial Capital" },
  { name: "Swopelees", region: "USA", sector: "B2B Services" },
  { name: "Hypertel Group", region: "Global", sector: "Telecom Infrastructure" },
  { name: "The Gate PM Management", region: "GCC", sector: "Property & Real Estate" },
];

export const TESTIMONIAL = {
  quote:
    "Twinka completely transformed our Instagram presence. Our post engagement jumped 4.8x within 60 days, and our carousel graphics get shared by thousands regularly.",
  author: "Siddharth Rao",
  role: "Founder & Creative Director",
  company: "Aura Living Goods",
};

export const FAQS = [
  {
    question: "What platforms do you design graphics and manage social media for?",
    answer:
      "I specialize in Instagram (feed posts, 9-grid layouts, multi-slide carousels, Stories, and Reel covers), LinkedIn (PDF slide decks, infographics, and executive branding), Pinterest, and Facebook. All designs are optimized for each platform's exact dimensions and audience psychology.",
  },
  {
    question: "Do you provide both graphic design and social media strategy?",
    answer:
      "Yes. You can engage me solely for bespoke graphic design deliverables (carousels, ad creatives, 9-grid kits) or full-cycle social media marketing combining visual direction, 30-day content calendars, hook copywriting, scheduling, and monthly analytics.",
  },
  {
    question: "Can you provide editable Canva or Figma templates for my team?",
    answer:
      "Absolutely. Every Brand Social Identity Kit can be delivered as a fully organized, reusable Figma component library or Canva Pro template workspace along with font pairings, color tokens, and usage guidelines so your internal team can publish effortlessly.",
  },
  {
    question: "What is your typical turnaround time for social media creatives?",
    answer:
      "Initial moodboards and visual direction are delivered within 3–4 business days. A full monthly suite of carousels, feed posts, and Story templates is typically completed within 7–10 business days, with rapid 48-hour iterations for campaign launches.",
  },
];
