export type ServiceOption =
  | "Tree Removal"
  | "Tree Trimming"
  | "Tree Pruning"
  | "Emergency Tree Service"
  | "Tree Cleanup & Hauling"
  | "Other";

export interface ServiceItem {
  id: string;
  title: string;
  heading: string;
  paragraphs: string[];
  ctaLabel: string;
  ctaType: "estimate" | "call";
  serviceValue: ServiceOption;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  badge: string;
}

export interface ProjectImage {
  id: string;
  title: string;
  category: "Tree Removal" | "Trimming & Rigging" | "Cleanup & Wood Chips";
  locationLabel: string;
  description: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  quote: string;
  projectType: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ServiceAreaCity {
  name: string;
  region: string;
  x: number;
  y: number;
  isHub?: boolean;
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://allterraintreeserviceinc.com";

export const BUSINESS_INFO = {
  name: "All Terrain Tree Service Inc.",
  shortName: "All Terrain",
  tagline:
    "Professional Tree Removal, Tree Trimming, Pruning and Cleanup Services.",
  phoneDisplay: "(510) 500-2651",
  phoneHref: "tel:+15105002651",
  smsHref: "sms:+15105002651",
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/[^\d]/g, "") ||
    "15105002651",
  whatsappPrefill:
    "Hello All Terrain Tree Service, I would like to get a free estimate for a tree service project. Please let me know how I can proceed.",
  verifiedEmail: process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim() || "",
  licenseLabel: "CSLB Lic #1118520",
  credentials: "Licensed, Insured, and Bonded",
  availability: "24/7 Emergency Service Available",
  market: "Sacramento, California, USA",
  googleReviewsUrl: "https://g.page/r/CZNm4CKL-5p2EAE/review",
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage || BUSINESS_INFO.whatsappPrefill
  );
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${message}`;
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#our-work" },
  { label: "Service Areas", href: "#service-areas" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
] as const;

export const TRUST_BAR_ITEMS = [
  {
    id: "free-estimates",
    label: "FREE ESTIMATES",
    sublabel: "No initial visit fee",
  },
  {
    id: "emergency-24-7",
    label: "24/7 EMERGENCY SERVICE",
    sublabel: "Storm & hazard response",
  },
  {
    id: "pro-tree-care",
    label: "PROFESSIONAL TREE CARE",
    sublabel: "CSLB Lic #1118520",
  },
  {
    id: "complete-cleanup",
    label: "COMPLETE CLEANUP",
    sublabel: "On-site chipping & hauling",
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "tree-removal",
    title: "TREE REMOVAL",
    heading: "Professional Tree Removal in Sacramento, CA",
    paragraphs: [
      "Need to remove an unwanted or potentially hazardous tree?",
      "We handle large and small tree removal projects, with attention to careful planning, professional execution and protecting surrounding property.",
      "Whether the tree is damaged, unwanted or creating concerns around your property, contact us to discuss your requirements.",
    ],
    ctaLabel: "GET A TREE REMOVAL ESTIMATE",
    ctaType: "estimate",
    serviceValue: "Tree Removal",
    image: "/images/service-tree-removal.webp",
    imageAlt:
      "Tree removal specialist making a precision trunk cut in protective gear in Sacramento, CA",
    width: 1024,
    height: 680,
    badge: "Large & Small Trees",
  },
  {
    id: "tree-trimming",
    title: "TREE TRIMMING",
    heading: "Professional Tree Trimming Services",
    paragraphs: [
      "Overgrown branches can affect the appearance and maintenance of your property.",
      "Our tree trimming services help maintain attractive, manageable tree canopies while addressing branches that may interfere with roofs, structures and surrounding areas.",
    ],
    ctaLabel: "SCHEDULE TREE TRIMMING",
    ctaType: "estimate",
    serviceValue: "Tree Trimming",
    image: "/images/service-tree-trimming.webp",
    imageAlt:
      "Tree trimming crew member setting climbing lines in Sacramento residential canopy",
    width: 800,
    height: 800,
    badge: "Roof & Clearance",
  },
  {
    id: "tree-pruning",
    title: "TREE PRUNING",
    heading: "Expert Tree Pruning Services",
    paragraphs: [
      "Proper pruning helps maintain tree structure, manage unwanted growth and improve the appearance of your landscape.",
      "Let us help you determine the right pruning approach for your trees.",
    ],
    ctaLabel: "REQUEST A FREE ESTIMATE",
    ctaType: "estimate",
    serviceValue: "Tree Pruning",
    image: "/images/service-tree-pruning.webp",
    imageAlt:
      "Climber using safety harness and chainsaw for selective pine tree pruning in California",
    width: 1200,
    height: 800,
    badge: "Canopy Structure",
  },
  {
    id: "emergency-tree-services",
    title: "EMERGENCY TREE SERVICES",
    heading: "24/7 Emergency Tree Service",
    paragraphs: [
      "Unexpected tree damage can create stressful and potentially dangerous situations.",
      "Contact us when you need assistance with fallen trees, storm-damaged branches or potentially hazardous trees.",
    ],
    ctaLabel: "CALL FOR EMERGENCY SERVICE",
    ctaType: "call",
    serviceValue: "Emergency Tree Service",
    image: "/images/hero-climber-spar.webp",
    imageAlt:
      "Climber dismantling a high tree spar directly above a residential roof in California",
    width: 960,
    height: 1280,
    badge: "24/7 Dispatch",
  },
  {
    id: "tree-cleanup-hauling",
    title: "TREE CLEANUP & HAULING",
    heading: "Complete Tree Debris Cleanup & Hauling",
    paragraphs: [
      "Tree work should not leave your property covered in branches and debris.",
      "We provide cleanup and hauling after our tree service projects, helping leave your property neat and presentable.",
    ],
    ctaLabel: "GET A CLEANUP QUOTE",
    ctaType: "estimate",
    serviceValue: "Tree Cleanup & Hauling",
    image: "/images/service-cleanup-hauling.webp",
    imageAlt:
      "All Terrain Tree Service crew feeding branches into Vermeer chipper and dump truck",
    width: 900,
    height: 1200,
    badge: "Full Site Sweep",
  },
  {
    id: "wood-chips",
    title: "WOOD CHIPS",
    heading: "Fresh Wood Chips Available",
    paragraphs: [
      "We offer freshly produced wood chips from our tree removal projects at no cost, subject to availability and collection arrangements.",
    ],
    ctaLabel: "ASK ABOUT WOOD CHIPS",
    ctaType: "estimate",
    serviceValue: "Other",
    image: "/images/service-wood-chips.webp",
    imageAlt:
      "All Terrain Tree Service Inc. dump truck unloading fresh wood chips from tree service work",
    width: 900,
    height: 1200,
    badge: "Free When Available",
  },
];

export const WHY_CHOOSE_BENEFITS = [
  {
    id: "free-estimates",
    title: "FREE ESTIMATES",
    description:
      "Discuss your tree service requirements and arrange an estimate without an initial estimate visit charge.",
    icon: "clipboard",
  },
  {
    id: "large-small",
    title: "LARGE & SMALL TREE PROJECTS",
    description:
      "We handle a variety of tree removal and maintenance requirements.",
    icon: "trees",
  },
  {
    id: "emergency-24-7",
    title: "24/7 EMERGENCY AVAILABILITY",
    description: "Emergency tree service assistance is available around the clock.",
    icon: "clock",
  },
  {
    id: "complete-cleanup",
    title: "COMPLETE CLEANUP",
    description:
      "We clean up after our tree service projects and haul away debris.",
    icon: "sparkles",
  },
  {
    id: "res-comm",
    title: "RESIDENTIAL & COMMERCIAL",
    description:
      "Tree service solutions for homeowners and commercial property owners.",
    icon: "building",
  },
  {
    id: "satisfaction",
    title: "CUSTOMER SATISFACTION",
    description:
      "Our focus is on quality workmanship and a positive customer experience.",
    icon: "award",
  },
] as const;

export const PROJECT_GALLERY: ProjectImage[] = [
  {
    id: "proj-spar-climber",
    title: "Sectional Spar Removal Over Roofline",
    category: "Tree Removal",
    locationLabel: "Greater Sacramento Area, CA",
    description:
      "Climber using full harness, climbing spikes, and rigging rope to section a tall conifer spar cleanly adjacent to a residential shingle roof.",
    image: "/images/hero-climber-spar.webp",
    alt: "Tree removal project in Sacramento CA showing climber dismantling spar near roofline",
    width: 960,
    height: 1280,
  },
  {
    id: "proj-chipper-cleanup",
    title: "On-Site Brush Chipping & Debris Bagging",
    category: "Cleanup & Wood Chips",
    locationLabel: "Northern California Service Region",
    description:
      "All Terrain crew feeding cut branches through our Vermeer BC1800XL wood chipper directly into the enclosed dump truck.",
    image: "/images/service-cleanup-hauling.webp",
    alt: "Tree debris hauling project in California with Vermeer chipper and dump truck",
    width: 900,
    height: 1200,
  },
  {
    id: "proj-trunk-bucking",
    title: "Controlled Ground Sectioning Near Structures",
    category: "Tree Removal",
    locationLabel: "Residential Property, CA",
    description:
      "Crew technician in full Protos safety helmet and chainsaw chaps cutting heavy trunk sections safely clear of deck railings and fencing.",
    image: "/images/project-chainsaw-bucking.webp",
    alt: "Residential tree cleanup and trunk cutting project near yard fence in California",
    width: 825,
    height: 1100,
  },
  {
    id: "proj-pine-pruning",
    title: "High-Canopy Pine Trimming & Rigging",
    category: "Trimming & Rigging",
    locationLabel: "Folsom & Foothills Region, CA",
    description:
      "Expert climbing arborist managing elevated pine limbs with dual rigging ropes to protect roofs, fences, and surrounding landscape.",
    image: "/images/service-tree-pruning.webp",
    alt: "Professional tree trimming in Folsom CA canopy with climbing ropes",
    width: 1200,
    height: 800,
  },
  {
    id: "proj-wood-chips",
    title: "Fresh Wood Chip Unloading & Haul-Away",
    category: "Cleanup & Wood Chips",
    locationLabel: "California Property Cleanup",
    description:
      "All Terrain Tree Service Inc. commercial dump truck unloading freshly chipped mulch processed on-site during tree care operations.",
    image: "/images/service-wood-chips.webp",
    alt: "Residential tree cleanup in Roseville CA with All Terrain dump truck unloading fresh wood chips",
    width: 900,
    height: 1200,
  },
  {
    id: "proj-crew-fleet",
    title: "Licensed Crew & Commercial Chipping Fleet",
    category: "Cleanup & Wood Chips",
    locationLabel: "CSLB Lic #1118520 Crew",
    description:
      "Our uniformed crew alongside our Vermeer chipper and branded dump truck preparing for final driveway sweep and debris haul.",
    image: "/images/about-crew-truck.webp",
    alt: "All Terrain Tree Service Inc. licensed crew and Vermeer chipper during residential cleanup",
    width: 1050,
    height: 1400,
  },
  {
    id: "proj-precision-fell",
    title: "Base Notch & Precision Trunk Cut",
    category: "Tree Removal",
    locationLabel: "Greater Sacramento, CA",
    description:
      "Controlled base cut with full head protection, face shield, gloves, and Stihl equipment during selective tree removal.",
    image: "/images/service-tree-removal.webp",
    alt: "Tree removal specialist making precision base cut in Sacramento CA",
    width: 1024,
    height: 680,
  },
  {
    id: "proj-rigging-prep",
    title: "Rope Rigging & Canopy Assessment",
    category: "Trimming & Rigging",
    locationLabel: "Sacramento Communities, CA",
    description:
      "Two-person rigging team inspecting tie-in lines before trimming overhanging canopy branches cleanly without property disruption.",
    image: "/images/service-tree-trimming.webp",
    alt: "Tree trimming crew inspecting rigging ropes before canopy maintenance in Sacramento CA",
    width: 800,
    height: 800,
  },
];

export const SERVICE_AREA_CITIES: ServiceAreaCity[] = [
  { name: "Sacramento", region: "Sacramento County", x: 118, y: 215, isHub: true },
  { name: "Carmichael", region: "Sacramento Metro", x: 168, y: 194 },
  { name: "Citrus Heights", region: "Sacramento Metro", x: 196, y: 158 },
  { name: "Fair Oaks", region: "Sacramento Metro", x: 218, y: 192 },
  { name: "Roseville", region: "Placer County", x: 222, y: 126 },
  { name: "Folsom", region: "Sacramento County", x: 274, y: 186 },
  { name: "Auburn", region: "Sierra Foothills", x: 294, y: 106 },
  { name: "Grass Valley", region: "Nevada County", x: 306, y: 44 },
  { name: "Placerville", region: "El Dorado County", x: 356, y: 192 },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "review-tim",
    author: "Tim Geistlinger",
    location: "Oakland Hills, CA, USA",
    quote:
      "Solid team, very hard working, and nice crew. It was a tough ask and they were professionals all the way. We are very happy with the results and we’ll be calling them again",
    projectType: "Complex Tree Work",
  },
  {
    id: "review-armel",
    author: "Armel Agbodjan",
    location: "Oakland Hills, CA, USA",
    quote:
      "Kenny and his crew did a fabulous job trimming several trees on our property, and cleaning up afterwards. At the end of the day, they even added a small trim for free. The trees now look beautiful, and no longer pose a danger for overhead cables and roofs. I highly recommend them!",
    projectType: "Tree Trimming & Cleanup",
  },
  {
    id: "review-dominic",
    author: "Dominic Sison",
    location: "Pittsburgh, CA, USA",
    quote:
      "I contacted All Terrain Tree Service to remove a large Monterey Pine Tree near my home. After getting a few quotes , some cheaper and some more expensive , I went with them because they were referred and I found them fair. These guys quickly showed their experience as soon as they started gearing up. I was impressed with how efficient they were and what I liked most was that they chipped everything on sight and hauled it away . Super professional ,great work, and fair price. Can’t ask for more really .",
    projectType: "Large Pine Tree Removal",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Do you offer free tree service estimates?",
    answer:
      "Yes. All Terrain Tree Service Inc. offers free estimate visits. Contact us to discuss your project and arrange an estimate.",
  },
  {
    id: "faq-2",
    question: "Do you provide emergency tree services?",
    answer:
      "Yes. We offer 24/7 emergency tree service availability. Call (510) 500-2651 for urgent enquiries.",
  },
  {
    id: "faq-3",
    question: "What areas do you serve?",
    answer:
      "We serve Sacramento, Folsom, Roseville, Fair Oaks, Carmichael, Citrus Heights, Auburn, Grass Valley and Placerville.",
  },
  {
    id: "faq-4",
    question: "Do you handle large tree removal projects?",
    answer:
      "Yes. We handle large and small tree removal projects. Contact us to discuss the size, location and condition of your tree.",
  },
  {
    id: "faq-5",
    question: "Do you offer tree trimming and pruning?",
    answer:
      "Yes. We provide tree trimming and pruning services to help maintain tree appearance and manage unwanted growth.",
  },
  {
    id: "faq-6",
    question: "Do you clean up after tree removal?",
    answer:
      "Yes. We clean up after our projects and haul away tree debris and waste.",
  },
  {
    id: "faq-7",
    question: "Do you offer free wood chips?",
    answer:
      "We offer freshly produced wood chips from our tree removal projects at no cost, subject to availability and collection arrangements.",
  },
  {
    id: "faq-8",
    question: "How can I get a tree service estimate?",
    answer:
      "Call or text (510) 500-2651 or complete our online estimate request form.",
  },
];
