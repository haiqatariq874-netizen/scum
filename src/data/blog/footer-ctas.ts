export interface BlogFooterCtas { checkout: string; products: string; moreGuides: string; }

const BY_SLUG: Record<string, BlogFooterCtas> = {
  "best-cheats": {
    "checkout": "Review checkout",
    "products": "View product details",
    "moreGuides": "Read more guides"
  },
  "aimbot": {
    "checkout": "Review checkout",
    "products": "View product details",
    "moreGuides": "Read more guides"
  },
  "esp": {
    "checkout": "Review checkout",
    "products": "View product details",
    "moreGuides": "Read more guides"
  },
  "config": {
    "checkout": "Review checkout",
    "products": "View product details",
    "moreGuides": "Read more guides"
  },
  "performance": {
    "checkout": "Review checkout",
    "products": "View product details",
    "moreGuides": "Read more guides"
  },
  "buying": {
    "checkout": "Review checkout",
    "products": "View product details",
    "moreGuides": "Read more guides"
  },
  "safety": {
    "checkout": "Review checkout",
    "products": "View product details",
    "moreGuides": "Read more guides"
  },
  "features": {
    "checkout": "Review checkout",
    "products": "View product details",
    "moreGuides": "Read more guides"
  },
  "access": {
    "checkout": "Review checkout",
    "products": "View product details",
    "moreGuides": "Read more guides"
  },
  "skins": {
    "checkout": "Review checkout",
    "products": "View product details",
    "moreGuides": "Read more guides"
  },
  "external": {
    "checkout": "Review checkout",
    "products": "View product details",
    "moreGuides": "Read more guides"
  },
  "automation": {
    "checkout": "Review checkout",
    "products": "View product details",
    "moreGuides": "Read more guides"
  },
  "dma": {
    "checkout": "Review checkout",
    "products": "View product details",
    "moreGuides": "Read more guides"
  },
  "recoil": {
    "checkout": "Review checkout",
    "products": "View product details",
    "moreGuides": "Read more guides"
  },
  "windows": {
    "checkout": "Review checkout",
    "products": "View product details",
    "moreGuides": "Read more guides"
  },
  "radar": {
    "checkout": "Review checkout",
    "products": "View product details",
    "moreGuides": "Read more guides"
  }
};

const DEFAULT_CTAS: BlogFooterCtas = {
  "checkout": "Review checkout",
  "products": "View product details",
  "moreGuides": "Read more guides"
};

export function getBlogFooterCtas(slug: string): BlogFooterCtas {
  return BY_SLUG[slug] ?? DEFAULT_CTAS;
}
