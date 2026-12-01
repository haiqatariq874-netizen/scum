/** Route-specific search intent; default-language metadata is server rendered. */
export const AUDIT_SEO: Record<string, { keyword: string; title?: string; description?: string; h1?: string; intro?: string; h2?: string }> = {
  "/": {
    "keyword": "SCUM cheats",
    "title": "SCUM Cheats for Windows PC | SCUM Cheats",
    "description":
      "Buy SCUM cheats for Windows 10 and 11 with player, zombie, item, and vehicle ESP, aim assistance, and config profiles. Review the live product details, PC requirements, and checkout options before you order.",
    "h1": "SCUM Cheats for Windows PC",
    "h2": "Understand SCUM Cheats Products",
    "intro":
      "Buy SCUM cheats for Windows 10 and 11 with player, zombie, item, and vehicle ESP, aim assistance, and config profiles. Review the live product details, PC requirements, and checkout options before you order.",
  },
  "/blog/": {
    "keyword": "SCUM guides",
    "title": "SCUM Guides | SCUM Cheats",
    "description": "Configuration and buying guides for SCUM on scumhacks.com.",
    "h1": "SCUM guides and blog"
  },
  "/products/cheats/": {
    "keyword": "SCUM products",
    "title": "SCUM Products | SCUM Cheats",
    "description": "SCUM cheat catalog and utilities on scumhacks.com.",
    "h1": "SCUM product catalog"
  },
  "/products/cheats/featured-package/": {
    "keyword": "SCUM Cheats",
    "title": "SCUM Cheats | SCUM Cheats",
    "description": "Player, zombie, loot, and vehicle ESP plus aim tools. Monthly $35 or lifetime $150.",
    "h1": "SCUM Cheats"
  },
  "/forum/": {
    "keyword": "SCUM forum",
    "h1": "SCUM forum"
  },
  "/faq/": {
    "keyword": "SCUM FAQ",
    "title": "SCUM FAQ | SCUM Cheats",
    "description": "Frequently asked questions about SCUM Cheats and checkout.",
    "h1": "SCUM frequently asked questions"
  },
  "/support/": {
    "keyword": "SCUM support",
    "h1": "SCUM support"
  },
  "/about/": {
    "keyword": "About SCUM Cheats",
    "title": "About SCUM Cheats",
    "description": "Editorial catalog and guides for SCUM on scumhacks.com.",
    "h1": "About SCUM Cheats"
  },
  "/reviews/": {
    "keyword": "SCUM reviews",
    "title": "SCUM Reviews | SCUM Cheats",
    "description": "Customer feedback for SCUM Cheats.",
    "h1": "SCUM customer reviews"
  },
  "/blog/best-cheats/": {
    "keyword": "SCUM best-cheats",
    "h1": "SCUM best cheats"
  },
  "/blog/aimbot/": {
    "keyword": "SCUM aimbot",
    "h1": "SCUM aimbot"
  },
  "/blog/esp/": {
    "keyword": "SCUM esp",
    "h1": "SCUM esp"
  },
  "/blog/config/": {
    "keyword": "SCUM config",
    "h1": "SCUM config"
  },
  "/blog/performance/": {
    "keyword": "SCUM performance",
    "h1": "SCUM performance"
  },
  "/blog/buying/": {
    "keyword": "SCUM buying",
    "h1": "SCUM buying"
  },
  "/blog/safety/": {
    "keyword": "SCUM safety",
    "h1": "SCUM safety"
  },
  "/blog/features/": {
    "keyword": "SCUM features",
    "h1": "SCUM features"
  },
  "/blog/access/": {
    "keyword": "SCUM access",
    "h1": "SCUM access"
  },
  "/blog/skins/": {
    "keyword": "SCUM skins",
    "h1": "SCUM skins"
  },
  "/blog/external/": {
    "keyword": "SCUM external",
    "h1": "SCUM external"
  },
  "/blog/automation/": {
    "keyword": "SCUM automation",
    "h1": "SCUM automation"
  },
  "/blog/dma/": {
    "keyword": "SCUM dma",
    "h1": "SCUM dma"
  },
  "/blog/recoil/": {
    "keyword": "SCUM recoil",
    "h1": "SCUM recoil"
  },
  "/blog/windows/": {
    "keyword": "SCUM windows",
    "h1": "SCUM windows"
  },
  "/blog/map-awareness/": {
    "keyword": "buy SCUM cheats",
    "h1": "Buy SCUM Cheats with map awareness options"
  }
};

export function auditSeo(path: string) {
  return AUDIT_SEO[path];
}
