import { stripLocalePrefix } from '../i18n/utils';

export type KeywordIntent = 'transactional' | 'commercial' | 'informational';
export interface PageKeywordPlan { primary: string; secondary: string[]; intent: KeywordIntent; h1: string; contextualFaqTitle?: string; }

const plan = (primary: string, intent: KeywordIntent, h1: string): PageKeywordPlan => ({ primary, secondary: [], intent, h1 });

export const PAGE_KEYWORDS: Record<string, PageKeywordPlan> = {
  '/': plan('The Isle EVRIMA tools', 'transactional', 'THE ISLE CHEATS — PC survival tools: player & dinosaur ESP for EVRIMA'),
  '/products/cheats/': plan('The Isle EVRIMA tools', 'transactional', 'THE ISLE CHEATS — Products — each card, own checkout'),
  '/products/cheats/featured-package/': plan('The Isle cheats', 'transactional', 'The Isle Cheats'),
  '/products/cheats/hwid-spoofer/': plan('The Isle HWID spoofer', 'transactional', 'THE ISLE HWID SPOOFER'),
  '/products/cheats/ugc/': plan('The Isle UGC tools', 'transactional', 'UGC Account recovery'),
  '/products/cheats/cloud-dma/': plan('The Isle Cloud DMA', 'transactional', 'CLOUD DMA'),
  '/products/cheats/feature-comparison/': plan('The Isle EVRIMA feature comparison', 'commercial', 'Compare available EVRIMA options'),
  '/blog/': plan('The Isle EVRIMA guides', 'informational', 'The Isle EVRIMA guides and setup notes'),
  '/forum/': plan('The Isle EVRIMA community help', 'informational', 'Configuration discussions and setup help'),
  '/faq/': plan('The Isle EVRIMA FAQ', 'informational', 'Answers about requirements, access, and setup'),
  '/support/': plan('The Isle EVRIMA support', 'commercial', 'Get help with setup and order questions'),
  '/about/': plan('IsleHacks', 'informational', 'About IsleHacks'),
  '/reviews/': plan('The Isle EVRIMA reviews', 'informational', 'Customer feedback and ratings'),
  '/privacy/': plan('privacy policy', 'informational', 'Privacy Policy'),
  '/terms/': plan('terms and conditions', 'informational', 'Terms and Conditions'),
  '/blog/best-cheats/': plan('The Isle EVRIMA tools', 'informational', 'A practical comparison of EVRIMA tools'),
  '/blog/aimbot/': plan('The Isle aim assistance', 'informational', 'What to check before choosing aim-related controls'),
  '/blog/esp/': plan('The Isle ESP', 'informational', 'How to read EVRIMA visual options'),
  '/blog/config/': plan('The Isle config', 'informational', 'Build a clear and repeatable EVRIMA profile'),
  '/blog/performance/': plan('The Isle performance settings', 'informational', 'A display and HUD performance checklist'),
  '/blog/buying/': plan('buy The Isle EVRIMA tools', 'commercial', 'A buyer checklist before checkout'),
  '/blog/safety/': plan('The Isle tool setup', 'informational', 'Prepare your PC and account details responsibly'),
  '/blog/features/': plan('The Isle EVRIMA features', 'informational', 'Visual, HUD, and utility options explained'),
  '/blog/access/': plan('The Isle EVRIMA access', 'informational', 'From checkout to your first configuration review'),
  '/blog/skins/': plan('The Isle visual customization', 'informational', 'Make colours, labels, and HUD choices easier to read'),
  '/blog/external/': plan('The Isle external overlay', 'informational', 'Plan a readable external display profile'),
  '/blog/automation/': plan('The Isle settings workflow', 'informational', 'Create repeatable checks without guesswork'),
  '/blog/dma/': plan('The Isle Cloud DMA requirements', 'informational', 'A technical preparation checklist'),
  '/blog/recoil/': plan('The Isle combat display settings', 'informational', 'Keep inputs and visual context clear'),
  '/blog/windows/': plan('The Isle Windows setup', 'informational', 'Windows security checks before configuration'),
  '/blog/radar/': plan('The Isle radar guide', 'informational', 'Plan a clean direction and distance view'),
  '/forum/overlay-questions/': plan('The Isle visual labels', 'informational', 'Which visual labels should you enable first?'),
  '/forum/fov-questions/': plan('The Isle display settings', 'informational', 'How should you review screen-space settings?'),
  '/forum/aimbot-delay/': plan('The Isle aim controls', 'informational', 'How can you evaluate aim-related controls?'),
  '/forum/launch-errors/': plan('The Isle setup troubleshooting', 'informational', 'What information helps resolve a setup issue?'),
  '/forum/stream-proof/': plan('The Isle configuration help', 'informational', 'How do you share a clear configuration question?'),
  '/forum/hardware-change/': plan('The Isle hardware requirements', 'informational', 'What should you review after a PC change?'),
  '/forum/requirements-check/': plan('The Isle EVRIMA requirements', 'informational', 'Requirements checklist before configuration'),
};

export function getPageKeywords(pathname: string): PageKeywordPlan | undefined {
  let path = stripLocalePrefix(pathname || '/');
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return PAGE_KEYWORDS[path] ?? (path.startsWith('/blog/') ? PAGE_KEYWORDS['/blog/'] : path.startsWith('/forum/') ? PAGE_KEYWORDS['/forum/'] : undefined);
}
