import type { BlogPostFull } from './types';
import { templateBlogPosts } from './template-posts';

const suppliedBlogImages: Record<string, string> = {
  'best-cheats': '/images/isle/damn.webp',
  aimbot: '/images/isle/dinosaur-valley-with-tactical-esp-hud.webp',
  esp: '/images/isle/hidden-raptor-in-dense-jungle-grass.webp',
  config: '/images/isle/isle-ss.webp',
  performance: '/images/isle/isle2.webp',
  buying: '/images/isle/isle3.webp',
  safety: '/images/isle/jungle-root-hunter-hud.webp',
  features: '/images/isle/screenshot-4.webp',
  access: '/images/isle/the-isle-screenshot-1-320.webp',
  skins: '/images/isle/the-isle-screenshot-3.webp',
  external: '/images/isle/the-isle-screenshot-5.webp',
  automation: '/images/isle/tropical-dinosaur-shoreline-adventure.webp',
  dma: '/images/isle/tropical-dinosaur-survival-beach-gameplay.webp',
  recoil: '/images/isle/updated-showcase-the-isle-evrima-cheat-hack-vlone-undetected-0-14-screenshot.webp',
  windows: '/images/isle/updated-showcase-the-isle-evrima-cheat-hack-vlone-undetected-1-57-screenshot.webp',
  radar: '/images/isle/updated-showcase-the-isle-evrima-cheat-hack-vlone-undetected-2-27-screenshot.webp',
};

export const blogPosts: BlogPostFull[] = templateBlogPosts.map((post) => ({
  ...post,
  image: suppliedBlogImages[post.slug] ?? post.image,
}));
