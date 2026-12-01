import type { IconName } from '../components/icons/types';
import { checkoutPath } from '../config/checkout';
import { game } from '../game';
import { gameCatalog } from './gameCatalog';
import type { LocaleCode } from '../i18n/locales';
import { useTranslations, withLocalePrefix } from '../i18n/utils';
import { productPath } from '../utils/path';

export interface ProductShowcaseFeature {
  id: string;
  title: string;
  badge: string;
  icon: IconName;
  items: string[];
  image: string;
  imageAlt: string;
}

const showcaseImages = {
  player: '/images/scum/gritty-scum-street-hud.webp',
  world: '/images/scum/tactical-safehouse-survival.webp',
  hud: '/images/scum/scum-night-raid-esp-overlays.webp',
  util: '/images/scum/crouched-soldier-rusted-wall.webp',
} as const;

export function getProductShowcase(locale: LocaleCode = 'en') {
  const t = useTranslations(locale);
  const groups = gameCatalog.featureGroups;
  const ps = t.productShowcase;
  const featureDefs: { id: string; title: string; items: string[]; icon: IconName; image: string; imageAlt: string }[] = [
    {
      id: 'player',
      title: ps?.features?.[0]?.title ?? 'Player information',
      items: groups.playerInformation.slice(0, 6),
      icon: 'eye',
      image: showcaseImages.player,
      imageAlt: 'SCUM player ESP labels and distance readouts',
    },
    {
      id: 'world',
      title: ps?.features?.[1]?.title ?? 'World information',
      items: groups.worldInformation.slice(0, 6),
      icon: 'lootEsp',
      image: showcaseImages.world,
      imageAlt: 'NPC, animal, and resource markers on SCUM',
    },
    {
      id: 'hud',
      title: ps?.features?.[2]?.title ?? 'HUD utilities',
      items: groups.hudUtilities,
      icon: 'radar',
      image: showcaseImages.hud,
      imageAlt: 'Crosshair, FPS, and HUD utilities for SCUM',
    },
    {
      id: 'display',
      title: ps?.features?.[3]?.title ?? 'Display controls',
      items: groups.displayControls,
      icon: 'settings',
      image: showcaseImages.util,
      imageAlt: 'Menu keys and ESP colour controls',
    },
  ];

  return {
    eyebrow: 'Featured package',
    title: ps?.title ?? gameCatalog.headline,
    description: gameCatalog.description,
    statusLabel: ps?.statusLabel ?? 'Listing status',
    statusMeta: gameCatalog.summary,
    buyUrl: checkoutPath(),
    detailsUrl: withLocalePrefix(productPath(game.site.defaultProductSlug), locale),
    includedLabel: ps?.includedLabel ?? 'Included in the main SCUM package',
    seoParagraphs: [gameCatalog.description, gameCatalog.overview],
    features: featureDefs.map((f, i) => ({
      id: f.id,
      title: f.title,
      badge: ps?.features?.[i]?.badge ?? 'Listed',
      icon: f.icon,
      items: ps?.features?.[i]?.items ?? f.items,
      image: f.image,
      imageAlt: f.imageAlt,
    })) satisfies ProductShowcaseFeature[],
  };
}
