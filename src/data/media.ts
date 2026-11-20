import { game } from '../game';

export const brandLogo = '/images/isle/favicon.jpg';

/** Primary hero / LCP image path for above-the-fold rendering. */
export const heroLcpImage = '/images/placeholders/hero.svg';

export const heroGallery = [
  {
    src: '/images/isle/dinosaur-valley-with-tactical-esp-hud.webp',
    alt: 'The Isle EVRIMA dinosaur valley gameplay view',
    caption: 'Dinosaur valley',
    captionDesc: 'The Isle EVRIMA gameplay image supplied by IsleHacks.',
  },
  {
    src: '/images/isle/hidden-raptor-in-dense-jungle-grass.webp',
    alt: 'Raptor in dense jungle grass in The Isle',
    caption: 'Jungle encounter',
    captionDesc: 'The Isle EVRIMA gameplay image supplied by IsleHacks.',
  },
  {
    src: '/images/isle/tropical-dinosaur-shoreline-adventure.webp',
    alt: 'Tropical shoreline gameplay in The Isle',
    caption: 'Tropical shoreline',
    captionDesc: 'The Isle EVRIMA gameplay image supplied by IsleHacks.',
  },
  {
    src: '/images/isle/jungle-root-hunter-hud.webp',
    alt: 'The Isle jungle gameplay HUD view',
    caption: 'Jungle HUD view',
    captionDesc: 'The Isle EVRIMA gameplay image supplied by IsleHacks.',
  },
  {
    src: '/images/isle/tropical-dinosaur-survival-beach-gameplay.webp',
    alt: 'Dinosaur survival gameplay on a tropical beach in The Isle',
    caption: 'Beach survival',
    captionDesc: 'The Isle EVRIMA gameplay image supplied by IsleHacks.',
  },
] as const;

export const productGalleryImage = {
  primary: '/images/isle/updated-showcase-the-isle-evrima-cheat-hack-vlone-undetected-0-14-screenshot.webp',
} as const;

export const blogGalleryImage = {
  'best-cheats': '/images/isle/isle-ss.webp',
  aimbot: '/images/isle/isle2.webp',
  esp: '/images/isle/isle3.webp',
} as const;

export const allGameplayImages = [
  ...heroGallery.map((image) => image.src),
  ...Object.values(productGalleryImage),
  ...Object.values(blogGalleryImage),
];

export const mediaBase = `/images/${game.site.mediaPathSegment}`;
