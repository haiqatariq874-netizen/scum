import { game } from '../game';

export const brandLogo = '/images/scum/forest-rifle-standoff-tactical-hud.webp';

/** Primary hero / LCP image path for above-the-fold rendering. */
export const heroLcpImage = '/images/scum/forest-rifle-standoff-tactical-hud.webp';

export const heroGallery = [
  {
    src: '/images/scum/forest-rifle-standoff-tactical-hud.webp',
    alt: 'SCUM gameplay with ESP overlay',
    caption: 'SCUM gameplay',
    captionDesc: 'Partner listing screenshot for SCUM Cheats.',
  },
  {
    src: '/images/scum/moonlit-jungle-survival-ruins.webp',
    alt: 'SCUM item ESP overlay',
    caption: 'Item ESP',
    captionDesc: 'Loot and item categories on supported builds.',
  },
  {
    src: '/images/scum/forest-fps-hud.webp',
    alt: 'SCUM in-game overlay view',
    caption: 'Overlay view',
    captionDesc: 'In-game menu and visual layers.',
  },
  {
    src: '/images/scum/tactical-meadow-power-lines.webp',
    alt: 'SCUM cheat showcase screenshot',
    caption: 'Feature showcase',
    captionDesc: 'Documented visual modules for SCUM.',
  },
  {
    src: '/images/scum/tactical-gate-esp-overlays.webp',
    alt: 'SCUM survival gameplay scene',
    caption: 'Survival scene',
    captionDesc: 'SCUM gameplay reference image.',
  },
] as const;

export const productGalleryImage = {
  primary: '/images/scum/forest-rifle-standoff-tactical-hud.webp',
} as const;

export const blogGalleryImage = {
  'best-cheats': '/images/scum/forest-rifle-standoff-tactical-hud.webp',
  aimbot: '/images/scum/moonlit-jungle-survival-ruins.webp',
  esp: '/images/scum/forest-fps-hud.webp',
} as const;

export const allGameplayImages = [
  ...heroGallery.map((image) => image.src),
  ...Object.values(productGalleryImage),
  ...Object.values(blogGalleryImage),
];

export const mediaBase = `/images/${game.site.mediaPathSegment}`;
