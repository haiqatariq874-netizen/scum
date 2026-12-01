import { stripLocalePrefix } from '../i18n/utils';

export type KeywordIntent = 'transactional' | 'commercial' | 'informational';

export interface PageKeywordPlan {
  primary: string;
  secondary: string[];
  intent: KeywordIntent;
  h1: string;
  contextualFaqTitle?: string;
}

export const PAGE_KEYWORDS: Record<string, PageKeywordPlan> = {
  "/": {
    "primary": "SCUM cheats",
    "secondary": ["SCUM ESP", "SCUM aimbot"],
    "intent": "transactional",
    "h1": "SCUM Cheats for Windows PC"
  },
  "/products/cheats/": {
    "primary": "SCUM cheats catalog",
    "secondary": [],
    "intent": "transactional",
    "h1": "SCUM cheat products"
  },
  "/products/cheats/featured-package/": {
    "primary": "SCUM Cheats",
    "secondary": [],
    "intent": "transactional",
    "h1": "SCUM Cheats"
  },
  "/products/cheats/feature-comparison/": {
    "primary": "SCUM feature comparison",
    "secondary": [],
    "intent": "commercial",
    "h1": "Compare SCUM features"
  },
  "/blog/": {
    "primary": "SCUM guides",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM guides and blog"
  },
  "/forum/": {
    "primary": "SCUM forum",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM community forum"
  },
  "/faq/": {
    "primary": "SCUM FAQ",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM Cheats FAQ"
  },
  "/support/": {
    "primary": "SCUM support",
    "secondary": [],
    "intent": "commercial",
    "h1": "SCUM Cheats support"
  },
  "/about/": {
    "primary": "About SCUM Cheats",
    "secondary": [],
    "intent": "informational",
    "h1": "About SCUM Cheats"
  },
  "/reviews/": {
    "primary": "SCUM reviews",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM customer reviews"
  },
  "/privacy/": {
    "primary": "SCUM Cheats privacy policy",
    "secondary": [],
    "intent": "informational",
    "h1": "Privacy Policy"
  },
  "/terms/": {
    "primary": "SCUM Cheats terms of service",
    "secondary": [],
    "intent": "informational",
    "h1": "Terms of Service"
  },
  "/blog/best-cheats/": {
    "primary": "SCUM best cheats",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM best cheats guide"
  },
  "/blog/aimbot/": {
    "primary": "SCUM aimbot",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM aimbot guide"
  },
  "/blog/esp/": {
    "primary": "SCUM esp",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM esp guide"
  },
  "/blog/config/": {
    "primary": "SCUM config",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM config guide"
  },
  "/blog/performance/": {
    "primary": "SCUM performance",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM performance guide"
  },
  "/blog/buying/": {
    "primary": "SCUM buying",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM buying guide"
  },
  "/blog/safety/": {
    "primary": "SCUM safety",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM safety guide"
  },
  "/blog/features/": {
    "primary": "SCUM features",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM features guide"
  },
  "/blog/access/": {
    "primary": "SCUM access",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM access guide"
  },
  "/blog/skins/": {
    "primary": "SCUM skins",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM skins guide"
  },
  "/blog/external/": {
    "primary": "SCUM external",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM external guide"
  },
  "/blog/automation/": {
    "primary": "SCUM automation",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM automation guide"
  },
  "/blog/dma/": {
    "primary": "SCUM dma",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM dma guide"
  },
  "/blog/recoil/": {
    "primary": "SCUM recoil",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM recoil guide"
  },
  "/blog/windows/": {
    "primary": "SCUM windows",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM windows guide"
  },
  "/blog/map-awareness/": {
    "primary": "buy SCUM cheats",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM map awareness buying guide"
  },
  "/forum/overlay-questions/": {
    "primary": "SCUM overlay setup questions",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM overlay and HUD questions"
  },
  "/forum/fov-questions/": {
    "primary": "SCUM aimbot FOV settings",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM FOV and aim radius discussion"
  },
  "/forum/aimbot-delay/": {
    "primary": "SCUM aimbot smoothness delay",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM aim smoothness and delay"
  },
  "/forum/launch-errors/": {
    "primary": "SCUM cheat loader errors",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM launch and loader troubleshooting"
  },
  "/forum/stream-proof/": {
    "primary": "SCUM stream proof overlay",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM streaming and capture safety"
  },
  "/forum/hardware-change/": {
    "primary": "SCUM HWID hardware change",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM hardware changes and HWID"
  },
  "/forum/requirements-check/": {
    "primary": "SCUM Cloud DMA requirements",
    "secondary": [],
    "intent": "informational",
    "h1": "SCUM Windows and Cloud DMA checks"
  }
};

export function getPageKeywords(pathname: string): PageKeywordPlan | undefined {
  let path = stripLocalePrefix(pathname || '/');
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  const exact = PAGE_KEYWORDS[path];
  if (exact) return exact;
  if (path.startsWith('/blog/') && path !== '/blog/') {
    return PAGE_KEYWORDS[path] ?? PAGE_KEYWORDS['/blog/'];
  }
  if (path.startsWith('/forum/') && path !== '/forum/') return PAGE_KEYWORDS['/forum/'];
  if (path.startsWith('/products/cheats/') && path !== '/products/cheats/') {
    return (
      PAGE_KEYWORDS[path] ??
      PAGE_KEYWORDS['/products/cheats/featured-package/'] ??
      PAGE_KEYWORDS['/products/cheats/']
    );
  }
  return undefined;
}
