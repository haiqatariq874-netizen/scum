import type { BlogPostFull } from './types';
import { templateBlogPosts } from './template-posts';

const suppliedBlogImages: Record<string, string> = {
  'best-cheats': '/images/scum/forest-rifle-standoff-tactical-hud.webp',
  aimbot: '/images/scum/moonlit-jungle-survival-ruins.webp',
  esp: '/images/scum/forest-fps-hud.webp',
  config: '/images/scum/tactical-meadow-power-lines.webp',
  performance: '/images/scum/tactical-gate-esp-overlays.webp',
  buying: '/images/scum/rainy-rural-scum-survival.webp',
  safety: '/images/scum/scum-esp-weathered-fortress.webp',
  features: '/images/scum/nighttime-survival-compound-hud.webp',
  access: '/images/scum/neon-esp-industrial-window.webp',
  skins: '/images/scum/moonlit-stone-house-hud.webp',
  external: '/images/scum/misty-rain-industrial-complex.webp',
  automation: '/images/scum/gritty-scum-street-hud.webp',
  dma: '/images/scum/tactical-safehouse-survival.webp',
  recoil: '/images/scum/scum-night-raid-esp-overlays.webp',
  windows: '/images/scum/crouched-soldier-rusted-wall.webp',
  'map-awareness': '/images/scum/forest-rifle-standoff-tactical-hud.webp',
};

export const blogPosts: BlogPostFull[] = templateBlogPosts.map((post) => ({
  ...post,
  image: suppliedBlogImages[post.slug] ?? post.image,
}));
