import type { IconName } from '../components/icons/types';
import { checkoutForSlug } from '../config/checkout';
import { game } from '../game';
import { gameCatalog } from './gameCatalog';
import { heroGallery } from './media';

export interface ProductSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

export interface ProductOverview {
  title: string;
  paragraphs: string[];
}

export interface AcquisitionStep {
  num: string;
  title: string;
  desc: string;
}

export interface ProductAcquisition {
  title: string;
  steps: AcquisitionStep[];
}

export interface SystemRequirement {
  icon: IconName;
  text: string;
}

export interface ProductAddOn {
  title: string;
  description: string;
}

export interface ProductPage {
  slug: string;
  kind: 'tier' | 'utility';
  badge: string;
  category?: string;
  tier?: string;
  gameLabel?: string;
  name: string;
  title: string;
  subtitle: string;
  /** Shorter line for hub/home product cards; falls back to `subtitle` when omitted. */
  cardSummary?: string;
  desc: string;
  features: string[];
  more: number;
  variant?: 'essential' | 'popular' | 'limited';
  buyUrl: string;
  images: ProductSlide[];
  overview: ProductOverview;
  acquisition: ProductAcquisition;
  goodToKnow: string;
  limitations: string;
  fullFeatures: string[];
  systemRequirements: SystemRequirement[];
  addOns?: ProductAddOn[];
  about?: { type: 'h2' | 'p'; text: string }[];
  body: { type: 'h2' | 'p'; text: string }[];
  relatedBlogSlugs: string[];
}

const defaultSlug = game.site.defaultProductSlug;

const mainSuiteFeatures = [
  'Player ESP',
  'NPC ESP',
  'Animal ESP',
  'Box',
  'Snapline',
  'Name',
  'Distance',
  'Corpse',
  'Health',
  'Stamina',
  'Growth',
  'Species',
  'Player Direction',
  'Head Dot',
  'Visible Check',
  'Gore',
  'Fruit',
  'Water',
  'Max Distance',
  'Crosshair',
  'Fullbright',
  'Show FPS',
  'Custom Menu Key',
  'Custom Panic Key',
  'Custom ESP Colors',
];

const product: ProductPage = {
  slug: defaultSlug,
  kind: 'tier',
  badge: 'Popular',
  category: 'PC · Best seller',
  tier: 'The Isle',
  gameLabel: 'The Isle EVRIMA',
  name: 'The Isle Cheats',
  title: 'The Isle Cheats',
  subtitle: gameCatalog.description,
  cardSummary: 'EVRIMA ESP for players, NPCs, and animals — Cloud DMA required for the full suite.',
  desc: 'THE ISLE CHEATS for PC survival: player labels, dinosaur ESP, and overlay profiles for EVRIMA.',
  features: gameCatalog.cardHighlights,
  more: Math.max(0, mainSuiteFeatures.length - 6),
  variant: 'popular',
  buyUrl: checkoutForSlug(defaultSlug),
  images: [
    {
      src: '/images/isle/updated-showcase-the-isle-evrima-cheat-hack-vlone-undetected-0-14-screenshot.webp',
      alt: 'The Isle EVRIMA player and dinosaur ESP view',
      caption: 'The Isle ESP suite',
      captionDesc: 'Player and world visual layers for EVRIMA.',
    },
    {
      src: '/images/isle/updated-showcase-the-isle-evrima-cheat-hack-vlone-undetected-1-57-screenshot.webp',
      alt: 'The Isle EVRIMA feature configuration view',
      caption: 'Feature configuration',
      captionDesc: 'Overlay profiles and module toggles.',
    },
    {
      src: '/images/isle/updated-showcase-the-isle-evrima-cheat-hack-vlone-undetected-2-27-screenshot.webp',
      alt: 'The Isle EVRIMA HUD utilities view',
      caption: 'HUD utilities',
      captionDesc: 'Crosshair, FPS, and display controls.',
    },
  ],
  overview: {
    title: 'Buy The Isle: The Isle Cheats',
    paragraphs: [
      gameCatalog.overview,
      'Typical modules include player ESP, dinosaur ESP, distance and species labels, stamina and growth readouts, and overlay tuning for Evrima on Windows 10/11.',
      'Checkout redirects to the partner store for the Isle cheat license. You complete payment and portal access there; this site lists features and verified plan prices for comparison.',
    ],
  },
  acquisition: {
    title: 'Before you configure',
    steps: [
      { num: '01', title: 'Confirm EVRIMA', desc: 'This product is listed for The Isle EVRIMA on Windows 10 or 11.' },
      { num: '02', title: 'Review Cloud DMA', desc: 'Cloud DMA is required for full functionality on supported builds.' },
      { num: '03', title: 'Check Windows security', desc: 'Confirm HVCI, Core Isolation, TPM, and Secure Boot when the vendor lists them.' },
      { num: '04', title: 'Verify live status', desc: 'Check product status on the partner page before launch, especially after patches.' },
    ],
  },
  goodToKnow: 'Start with a small, readable configuration and save a working profile.',
  limitations:
    'Feature scope, pricing, and requirements should be confirmed on the current partner listing before checkout.',
  fullFeatures: mainSuiteFeatures,
  systemRequirements: gameCatalog.requirements,
  addOns: [
    { title: gameCatalog.cloudDma.title, description: gameCatalog.cloudDma.description },
    { title: gameCatalog.awsOption.title, description: gameCatalog.awsOption.description },
  ],
  body: [
    { type: 'h2', text: 'Visual information' },
    {
      type: 'p',
      text: 'Player, NPC, and animal layers include box, snapline, name, distance, health, stamina, growth, species, direction, head dot, and visible check. World resources cover corpse, gore, fruit, and water with max distance controls.',
    },
    { type: 'h2', text: 'HUD and display controls' },
    {
      type: 'p',
      text: 'Utilities include crosshair, Fullbright, FPS display, custom menu and panic keys, and custom ESP colours. Saveable overlay profiles help you switch between readable setups.',
    },
    { type: 'h2', text: 'Plans and pricing' },
    {
      type: 'p',
      text: 'Verified partner plans at time of catalog sync: Monthly $35 (31 days of access) and Lifetime $150. Prices are shown again on the partner checkout page.',
    },
  ],
  relatedBlogSlugs: ['best-cheats', 'aimbot', 'esp'],
};

const hwidSpooferProduct: ProductPage = {
  slug: 'hwid-spoofer',
  kind: 'utility',
  badge: 'Available',
  category: 'System utility',
  tier: 'HWID Spoofer',
  gameLabel: 'The Isle EVRIMA',
  name: 'HWID Spoofer',
  title: 'THE ISLE HWID SPOOFER',
  subtitle: 'Hardware ban recovery alongside the main Isle suite.',
  desc: 'THE ISLE HWID SPOOFER — separate PC utility on the Isle catalog with partner checkout.',
  features: [
    'Sold separately from the main suite',
    'For hardware-level PC recovery alongside the main suite',
    'Separate lifetime checkout on the partner page',
    'Restore point recommended first',
    'You accept the risk of the tool',
  ],
  more: 0,
  buyUrl: checkoutForSlug('hwid-spoofer'),
  images: [
    {
      src: '/images/isle/the-isle-screenshot-3.webp',
      alt: 'HWID Spoofer utility overview',
      caption: 'HWID utility',
      captionDesc: 'Listed separately from the main ESP suite.',
    },
    {
      src: '/images/isle/isle2.webp',
      alt: 'The Isle PC utility context',
      caption: 'PC recovery path',
      captionDesc: 'Use only when hardware-level enforcement is suspected.',
    },
  ],
  overview: {
    title: 'HWID Spoofer',
    paragraphs: [
      'A separate PC utility listed beside THE ISLE CHEATS — the partner page covers scope and checkout.',
      'Pair with the main suite when you need hardware-level recovery tools on the same catalog.',
      'HWID Spoofer is sold separately from The Isle cheats. Use it only when hardware-level bans require a clean identifier profile.',
    ],
  },
  acquisition: {
    title: 'Before you buy',
    steps: [
      { num: '01', title: 'Confirm the use case', desc: 'Choose HWID tools when fresh accounts fail on one PC but work elsewhere — hardware enforcement.' },
      { num: '02', title: 'Create a restore point', desc: 'A system restore point is recommended before running hardware-level utilities.' },
      { num: '03', title: 'Read partner scope', desc: 'Review what the partner listing includes before lifetime checkout.' },
      { num: '04', title: 'Account-only cases', desc: 'For account-only enforcement, review UGC Tools instead of HWID recovery.' },
    ],
  },
  goodToKnow: 'Hardware utilities carry risk. Read the partner terms and only proceed when you understand the workflow.',
  limitations: 'This listing is informational. Scope, support, and eligibility are defined on the partner product page.',
  fullFeatures: [
    'Sold as its own product',
    'Separate from the main suite',
    'Hardware recovery utility',
    'Partner checkout',
    'Lifetime plan on the product page',
  ],
  systemRequirements: [
    { icon: 'reqWindows', text: 'Windows 10 or Windows 11' },
    { icon: 'reqShieldGuide', text: 'System restore point recommended before use' },
    { icon: 'reqSettings', text: 'Sold separately from the main ESP suite' },
  ],
  body: [
    { type: 'h2', text: 'How it fits the catalog' },
    {
      type: 'p',
      text: 'HWID Spoofer is a standalone utility with its own lifetime checkout. It does not replace the main Isle ESP suite and is not required for normal product access.',
    },
    { type: 'h2', text: 'Plans and pricing' },
    {
      type: 'p',
      text: 'Verified partner listing: Lifetime $150 at time of catalog sync. Confirm the current price on the partner page before purchase.',
    },
  ],
  relatedBlogSlugs: ['hardware-change', 'safety', 'access'],
};

const ugcToolsProduct: ProductPage = {
  slug: 'ugc',
  kind: 'utility',
  badge: 'Available',
  category: 'Appeals & disputes',
  tier: 'UGC Tools',
  gameLabel: 'The Isle EVRIMA',
  name: 'UGC Tools',
  title: 'UGC Account recovery',
  subtitle: 'Appeal notes and workflows for THE ISLE CHEATS customers.',
  desc: 'UGC Account recovery — appeal notes and workflows for THE ISLE CHEATS customers.',
  features: [
    'Appeal checklist and case notes',
    'Account recovery workflows',
    'Pairs with THE ISLE CHEATS support path',
    'Pairs with the main product page',
    'Checkout stays on the partner link',
  ],
  more: 0,
  buyUrl: checkoutForSlug('ugc'),
  images: [
    {
      src: '/images/isle/screenshot-4.webp',
      alt: 'UGC Tools account recovery workspace',
      caption: 'UGC Tools',
      captionDesc: 'Appeals and dispute workflows.',
    },
    {
      src: '/images/isle/isle3.webp',
      alt: 'The Isle account recovery context',
      caption: 'Case documentation',
      captionDesc: 'Organize appeals outside in-game advantages.',
    },
  ],
  overview: {
    title: 'UGC Tools',
    paragraphs: [
      'Account recovery workspace for building custom appeal workflows and automating restriction disputes on supported platforms (vendor description).',
      'Check live product status before purchase. Checkout uses the partner store linked from this page.',
      'UGC Tools helps organize appeals and disputes. It is not a cheat module for in-game advantages.',
    ],
  },
  acquisition: {
    title: 'Before you buy',
    steps: [
      { num: '01', title: 'Match the problem', desc: 'Use UGC Tools for account and restriction disputes — not for in-game ESP features.' },
      { num: '02', title: 'Gather case notes', desc: 'Collect timelines, identifiers, and screenshots before opening a workflow.' },
      { num: '03', title: 'Review support path', desc: 'Pair with IsleHacks Support if checkout or access needs clarification.' },
      { num: '04', title: 'Confirm live status', desc: 'Verify availability on the partner page before subscribing.' },
    ],
  },
  goodToKnow: 'Document each appeal step so you can reuse the workflow if a case is reopened.',
  limitations: 'Outcomes depend on platform policy. This site does not guarantee appeal success.',
  fullFeatures: [
    'Custom appeal workflows',
    'Dispute automation',
    'Case documentation',
    'Status tracking',
  ],
  systemRequirements: [
    { icon: 'reqWindows', text: 'Windows 10 or Windows 11' },
    { icon: 'reqSettings', text: 'Separate from the main ESP suite' },
    { icon: 'reqShieldGuide', text: 'Requires active partner portal access after checkout' },
  ],
  body: [
    { type: 'h2', text: 'What UGC Tools covers' },
    {
      type: 'p',
      text: 'Modules focus on appeal workflows, dispute automation, case documentation, and status tracking — built for account recovery rather than gameplay overlays.',
    },
    { type: 'h2', text: 'Plans and pricing' },
    {
      type: 'p',
      text: 'Verified partner plans at time of catalog sync: Monthly $35 (31 days of access) and Lifetime $150. Confirm current pricing on the partner checkout page.',
    },
  ],
  relatedBlogSlugs: ['access', 'safety', 'buying'],
};

const cloudDmaProduct: ProductPage = {
  slug: 'cloud-dma',
  kind: 'utility',
  badge: 'Required',
  category: 'Infrastructure',
  tier: 'Cloud DMA',
  gameLabel: 'The Isle EVRIMA',
  name: 'Cloud DMA',
  title: 'CLOUD DMA',
  subtitle: 'Lifetime access — required for full Isle cheat functionality per vendor requirements.',
  desc: 'CLOUD DMA is the add-on listed with THE ISLE CHEATS. Confirm it is required for your license before you buy.',
  features: [
    'Listed as required for the full suite',
    'One purchase, separate from ESP',
    'Does not change game rules',
    'Check status before you launch',
    'Lifetime price listed on the partner page',
  ],
  more: 0,
  buyUrl: checkoutForSlug('cloud-dma'),
  images: [
    {
      src: '/images/isle/updated-showcase-the-isle-evrima-cheat-hack-vlone-undetected-1-57-screenshot.webp',
      alt: 'Cloud DMA infrastructure requirement for The Isle',
      caption: 'Infrastructure layer',
      captionDesc: 'Required add-on for the full vendor suite.',
    },
    {
      src: '/images/isle/updated-showcase-the-isle-evrima-cheat-hack-vlone-undetected-2-27-screenshot.webp',
      alt: 'The Isle Cloud DMA configuration context',
      caption: 'Vendor requirement',
      captionDesc: 'Purchase once before or with the main license.',
    },
  ],
  overview: {
    title: 'Cloud DMA',
    paragraphs: [
      'Mandatory infrastructure layer for the vendor cheat ecosystem. One lifetime purchase — no renewals on the vendor FAQ at time of verification.',
      'Required for full The Isle cheat functionality per vendor system requirements.',
      'Cloud DMA is required for full cheat functionality on the vendor The Isle product page. Purchase it once before or with your game cheat license.',
    ],
  },
  acquisition: {
    title: 'Preparation checklist',
    steps: [
      { num: '01', title: 'Confirm requirement', desc: 'Review the main Isle product page — Cloud DMA is listed as required for full functionality.' },
      { num: '02', title: 'Buy separately', desc: 'DMA is a separate checkout from ESP — add it before first launch if you need the full module set.' },
      { num: '03', title: 'Confirm Windows', desc: 'Keep HVCI, Core Isolation, TPM, and Secure Boot aligned with the vendor system requirements.' },
      { num: '04', title: 'Verify status', desc: 'Check live DMA status on the partner portal before patching days.' },
    ],
  },
  goodToKnow: 'Cloud DMA is an infrastructure add-on — it does not unlock ESP modules without the main Isle license.',
  limitations: 'Firmware, support windows, and compatibility are defined on the partner Cloud DMA listing.',
  fullFeatures: [
    'DMA hardware access',
    'Lifetime license',
    'Firmware updates',
    'Vendor support',
    'Add-on listed with the main suite',
    'Sold separately from ESP',
    'Confirm requirement before purchase',
    'Checkout on the partner link',
  ],
  systemRequirements: gameCatalog.requirements,
  body: [
    { type: 'h2', text: 'What to confirm first' },
    {
      type: 'p',
      text: 'The Isle product lists Cloud DMA as required for full functionality on supported builds. Confirm this prerequisite before completing checkout.',
    },
    { type: 'h2', text: 'Plans and pricing' },
    {
      type: 'p',
      text: 'Verified partner listing: Lifetime $50 for unlimited access at time of catalog sync. Confirm pricing on the partner page before purchase.',
    },
  ],
  relatedBlogSlugs: ['dma', 'windows', 'requirements-check'],
};

export const productPages: ProductPage[] = [product, hwidSpooferProduct, ugcToolsProduct, cloudDmaProduct];
export const cheatPages = productPages;
export const productRelatedBlogSlugs: Record<string, string[]> = Object.fromEntries(
  productPages.map((p) => [p.slug, p.relatedBlogSlugs]),
);
export function getProductPage(slug: string) {
  return productPages.find((p) => p.slug === slug);
}
export const getCheatPage = getProductPage;
export function getAllProductSlugs() {
  return productPages.map((p) => p.slug);
}
export const getAllCheatSlugs = getAllProductSlugs;
export const heroSlides = heroGallery.map((image) => ({ ...image }));
export const productHub = {
  path: game.routes.productBase,
  title: 'THE ISLE CHEATS — Products',
  subtitle: 'Four PC products for the Isle cheat stack — each card has its own checkout.',
  description:
    'Main ESP suite, HWID Spoofer, Cloud DMA, and UGC Tools. Review player labels, hardware recovery, infrastructure, and appeal workflows before you buy.',
  buyUrl: gameCatalog.buyUrl,
};