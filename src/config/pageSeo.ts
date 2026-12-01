import { stripLocalePrefix } from '../i18n/utils';

export interface PageSeoEntry { title: string; description: string; }

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  "/": {
    "title": "SCUM Cheats for Windows PC | SCUM Cheats",
    "description":
      "Buy SCUM cheats for Windows 10 and 11 with player, zombie, item, and vehicle ESP, aim assistance, and config profiles. Review the live product details, PC requirements, and checkout options before you order."
  },
  "/products/cheats/": {
    "title": "SCUM Products & Cheats | SCUM Cheats",
    "description": "Compare SCUM Cheats, HWID Spoofer, UGC, and Cloud DMA listings with separate checkout paths on scumhacks.com."
  },
  "/products/cheats/featured-package/": {
    "title": "SCUM Cheats — Features & Pricing | SCUM Cheats",
    "description": "SCUM player, zombie, loot, and vehicle ESP plus aim tools. Monthly $35 or lifetime $150. Windows 10/11 and Cloud DMA per listing."
  },
  "/products/cheats/feature-comparison/": {
    "title": "SCUM Feature Comparison | SCUM Cheats",
    "description": "Compare documented SCUM ESP, aim, and utility modules against your setup and Windows requirements."
  },
  "/blog/": {
    "title": "SCUM Guides & Blog | SCUM Cheats",
    "description": "Setup, buying, and configuration guides for SCUM Cheats on scumhacks.com."
  },
  "/forum/": {
    "title": "SCUM Community Forum | SCUM Cheats",
    "description": "Editorial SCUM configuration discussions and setup Q&A on scumhacks.com."
  },
  "/faq/": {
    "title": "SCUM Cheats FAQ | SCUM Cheats",
    "description": "Answers on SCUM access, Windows requirements, Cloud DMA, and partner checkout."
  },
  "/support/": {
    "title": "SCUM Cheats Support | SCUM Cheats",
    "description": "Loader, checkout, and setup help for SCUM Cheats customers."
  },
  "/about/": {
    "title": "About SCUM Cheats",
    "description": "What scumhacks.com covers for SCUM product listings, guides, and partner checkout."
  },
  "/privacy/": {
    "title": "Privacy Policy | SCUM Cheats",
    "description": "How scumhacks.com handles analytics, cookies, and contact data."
  },
  "/terms/": {
    "title": "Terms of Service | SCUM Cheats",
    "description": "Terms for using scumhacks.com and linked partner checkout."
  },
  "/reviews/": {
    "title": "SCUM Cheats Reviews | SCUM Cheats",
    "description": "Customer reviews for SCUM Cheats on scumhacks.com."
  },
  "/blog/best-cheats/": {
    "title": "SCUM best cheats guide | SCUM Cheats",
    "description": "SCUM best cheats setup and buying context on scumhacks.com."
  },
  "/blog/aimbot/": {
    "title": "SCUM aimbot guide | SCUM Cheats",
    "description": "SCUM aimbot setup and buying context on scumhacks.com."
  },
  "/blog/esp/": {
    "title": "SCUM esp guide | SCUM Cheats",
    "description": "SCUM esp setup and buying context on scumhacks.com."
  },
  "/blog/config/": {
    "title": "SCUM config guide | SCUM Cheats",
    "description": "SCUM config setup and buying context on scumhacks.com."
  },
  "/blog/performance/": {
    "title": "SCUM performance guide | SCUM Cheats",
    "description": "SCUM performance setup and buying context on scumhacks.com."
  },
  "/blog/buying/": {
    "title": "SCUM buying guide | SCUM Cheats",
    "description": "SCUM buying setup and buying context on scumhacks.com."
  },
  "/blog/safety/": {
    "title": "SCUM safety guide | SCUM Cheats",
    "description": "SCUM safety setup and buying context on scumhacks.com."
  },
  "/blog/features/": {
    "title": "SCUM features guide | SCUM Cheats",
    "description": "SCUM features setup and buying context on scumhacks.com."
  },
  "/blog/access/": {
    "title": "SCUM access guide | SCUM Cheats",
    "description": "SCUM access setup and buying context on scumhacks.com."
  },
  "/blog/skins/": {
    "title": "SCUM skins guide | SCUM Cheats",
    "description": "SCUM skins setup and buying context on scumhacks.com."
  },
  "/blog/external/": {
    "title": "SCUM external guide | SCUM Cheats",
    "description": "SCUM external setup and buying context on scumhacks.com."
  },
  "/blog/automation/": {
    "title": "SCUM automation guide | SCUM Cheats",
    "description": "SCUM automation setup and buying context on scumhacks.com."
  },
  "/blog/dma/": {
    "title": "SCUM dma guide | SCUM Cheats",
    "description": "SCUM dma setup and buying context on scumhacks.com."
  },
  "/blog/recoil/": {
    "title": "SCUM recoil guide | SCUM Cheats",
    "description": "SCUM recoil setup and buying context on scumhacks.com."
  },
  "/blog/windows/": {
    "title": "SCUM windows guide | SCUM Cheats",
    "description": "SCUM windows setup and buying context on scumhacks.com."
  },
  "/blog/map-awareness/": {
    "title": "Buy SCUM Cheats with map awareness options | SCUM Cheats",
    "description": "Compare SCUM cheat products with map awareness options before you buy on scumhacks.com."
  }
};

function normalizeSeoPath(pathname: string): string {
  const bare = stripLocalePrefix(pathname);
  return bare.endsWith('/') || bare === '/' ? bare : bare + '/';
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}
