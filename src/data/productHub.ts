import { gameCatalog } from './gameCatalog';

export const hubPlans = gameCatalog.plans.map((plan) => ({
  ...plan,
  price: plan.priceUsd != null ? `$${plan.priceUsd}` : '',
  note: plan.priceNote,
  blurb:
    plan.id === 'monthly'
      ? '31-day access to the main EVRIMA ESP package — same feature list as lifetime.'
      : 'Unlimited access to the main EVRIMA ESP package on supported Windows builds.',
  popular: plan.id === 'monthly',
}));

export const hubModules = [
  {
    title: 'Player & dinosaur ESP',
    desc: 'Name, distance, health, stamina, growth, species, and direction labels for players and creatures.',
    icon: 'eye',
  },
  {
    title: 'World markers',
    desc: 'NPC, animal, corpse, gore, fruit, and water information with adjustable max distance.',
    icon: 'lootEsp',
  },
  {
    title: 'HUD & profiles',
    desc: 'Crosshair, Fullbright, FPS/resolution/time readouts, custom keys, and saveable colour profiles.',
    icon: 'radar',
  },
] as const;

export const hubBuyUrl = gameCatalog.buyUrl;

export const hubSeoBlocks = [
  {
    title: 'The Isle EVRIMA catalog on IsleHacks',
    paragraphs: [gameCatalog.description, gameCatalog.overview],
  },
];