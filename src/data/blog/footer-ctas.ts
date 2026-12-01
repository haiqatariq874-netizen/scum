export interface BlogFooterCtas {
  checkout: string;
  products: string;
  moreGuides: string;
}

const checkout =
  'Compare the live SCUM Cheats listing, Windows requirements, and checkout path before you order.';
const products = 'Open the products hub to review ESP, aim tools, Cloud DMA, and add-on utilities.';
const moreGuides = 'Browse the blog index for setup guides that match your next configuration task.';

const cta: BlogFooterCtas = { checkout, products, moreGuides };

const BY_SLUG: Record<string, BlogFooterCtas> = Object.fromEntries(
  [
    'best-cheats',
    'aimbot',
    'esp',
    'config',
    'performance',
    'buying',
    'safety',
    'features',
    'access',
    'skins',
    'external',
    'automation',
    'dma',
    'recoil',
    'windows',
    'map-awareness',
  ].map((slug) => [slug, cta]),
);

export function getBlogFooterCtas(slug: string): BlogFooterCtas {
  return BY_SLUG[slug] ?? cta;
}
