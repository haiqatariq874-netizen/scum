import type { SystemRequirement } from './products';

const AFFILIATE = 'https://zadeyo.com/go/ZOBIA';
const partnerTo = (path: string) => `${AFFILIATE}?to=${encodeURIComponent(path)}`;

const BUY_URL = partnerTo('/products/the-isle-novaxware');

export const gameCatalog = {
  source: BUY_URL,
  verifiedOn: '2026-11-20',
  buyUrl: BUY_URL,
  hwidBuyUrl: partnerTo('/products/hwid-spoofer'),
  ugcBuyUrl: partnerTo('/products/ugc'),
  cloudBuyUrl: partnerTo('/products/cloud-dma'),
  detailsUrl: '/products/cheats/featured-package/',
  headline: 'The Isle Cheats',
  tagline: 'Player labels, dinosaur ESP, and overlay profiles for EVRIMA on Windows 10 and 11.',
  summary: 'Verified partner checkout · live status on this site · ESP and utilities built for The Isle on PC.',
  description:
    'Buy The Isle cheats with player ESP, NPC and animal ESP, visual options, and combat utilities per vendor documentation. Cloud DMA required for full functionality.',
  overview:
    'Enhancement suite for The Isle dinosaur survival: player and world ESP, radar-style awareness, visual customization, and saveable configs. Always check live status before launch, especially after game or Easy Anti-Cheat updates.',
  cardHighlights: [
    'Player and dinosaur labels',
    'Distance and growth readouts',
    'Nest and carcass markers',
    'Saveable overlay profiles',
    'Windows 10 and 11',
  ],
  featureGroups: {
    playerInformation: ['Player ESP', 'Box', 'Snapline', 'Name', 'Distance', 'Health', 'Stamina', 'Growth', 'Species', 'Player Direction', 'Head Dot', 'Visible Check'],
    worldInformation: ['NPC ESP', 'Animal ESP', 'Corpse', 'Gore', 'Fruit', 'Water', 'Max Distance'],
    hudUtilities: ['Crosshair', 'Fullbright', 'Show FPS', 'Show Resolution', 'Show Time'],
    displayControls: ['Custom Menu Key', 'Custom Panic Key', 'Custom ESP Colors'],
  },
  get features() { return Object.values(this.featureGroups).flat(); },
  get allFeatures() { return Object.values(this.featureGroups).flat(); },
  plans: [
    { id: 'monthly' as const, label: 'Monthly', priceUsd: 35, priceNote: '31 days of access' },
    { id: 'lifetime' as const, label: 'Lifetime', priceUsd: 150, priceNote: 'Unlimited access' },
  ],
  utilityPlans: {
    'hwid-spoofer': [{ id: 'lifetime' as const, label: 'Lifetime', priceUsd: 150, priceNote: 'Unlimited access' }],
    ugc: [
      { id: 'monthly' as const, label: 'Monthly', priceUsd: 35, priceNote: '31 days of access' },
      { id: 'lifetime' as const, label: 'Lifetime', priceUsd: 150, priceNote: 'Unlimited access' },
    ],
    'cloud-dma': [{ id: 'lifetime' as const, label: 'Lifetime', priceUsd: 50, priceNote: 'Unlimited access' }],
  },
  requirements: [
    { icon: 'reqWindows', text: 'Windows 10 or Windows 11' },
    { icon: 'reqSettings', text: 'HVCI, Core Isolation, TPM, and Secure Boot enabled' },
    { icon: 'reqShieldGuide', text: 'Cloud DMA required for full functionality on supported builds' },
  ] satisfies SystemRequirement[],
  cloudDma: {
    title: 'Cloud DMA requirement',
    description: 'Cloud DMA is required for full functionality on supported builds.',
    buyUrl: partnerTo('/products/cloud-dma'),
  },
  awsOption: { title: 'System preparation', description: 'Confirm the listed Windows security requirements before checkout.', buyUrl: BUY_URL },
};
