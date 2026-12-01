import type { SystemRequirement } from './products';

const BUY_URL = 'https://zadeyo.com/go/ZOBIA?to=%2Fproducts%2Fscum&sf=zadeyo';

export const gameCatalog = {
  source: 'https://zadeyo.com/products/scum',
  verifiedOn: '2026-11-29',
  buyUrl: BUY_URL,
  hwidBuyUrl: BUY_URL,
  ugcBuyUrl: BUY_URL,
  cloudBuyUrl: BUY_URL,
  detailsUrl: '/products/cheats/featured-package/',
  headline: 'SCUM Cheats',
  tagline:
    'Undetected SCUM ESP and aimbot: player, zombie, loot, and vehicle awareness with config save/load on Windows 10 and 11.',
  summary:
    'Verified partner checkout · live status on this site · ESP, aim tools, and utilities built for SCUM on PC.',
  description:
    'Buy SCUM cheats with player ESP, zombie and sentry labels, item and vehicle ESP, aim assistance, and overlay profiles per the partner listing. Cloud DMA is required for full functionality on supported builds.',
  overview:
    'Enhancement suite for SCUM survival on PC: player and world ESP, loot filtering, vehicle tracking, combat utilities, and saveable configs. Check live status before launch, especially after game or BattlEye updates.',
  cardHighlights: [
    'Player and zombie ESP',
    'Loot and vehicle labels',
    'Aim tools with bone selection',
    'Saveable overlay configs',
    'Windows 10 and 11',
  ],
  featureGroups: {
    playerInformation: [
      'Player Aimbot',
      'Box 2D (Box, Corner)',
      'Skeleton',
      'Nickname',
      'Item in Hands',
      'Rendering Distance',
      'Visible Check',
      'Show Drone',
    ],
    worldInformation: [
      'Zombie ESP',
      'Sentry ESP',
      'Animals ESP',
      'Item ESP categories',
      'Vehicle ESP',
      'Show Distance',
      'Battle Mode',
    ],
    hudUtilities: [
      'Draw FOV Border',
      'Bone Selection (Head, Neck, Body, Pelvis)',
      'Smooth',
      'FOV Radius',
      'Crosshair',
      'FPS Limit',
      'Menu Language',
    ],
    displayControls: [
      'Menu Keybind',
      'Unload Keybind',
      'Create Config',
      'Save Config',
      'Load Config',
      'Delete Config',
    ],
  },
  get features() {
    return Object.values(this.featureGroups).flat();
  },
  get allFeatures() {
    return Object.values(this.featureGroups).flat();
  },
  plans: [
    { id: 'monthly' as const, label: 'Monthly', priceUsd: 35, priceNote: '30 days of access' },
    { id: 'lifetime' as const, label: 'Lifetime', priceUsd: 150, priceNote: 'One-time payment' },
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
    buyUrl: BUY_URL,
  },
  awsOption: {
    title: 'System preparation',
    description: 'Confirm the listed Windows security requirements before checkout.',
    buyUrl: BUY_URL,
  },
};