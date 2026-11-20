import { PH } from './placeholders';

/**
 * Valid hosts and URLs for builds (schema.org, canonical, mailto).
 * Updated by scripts/migrate-game.mjs — keep in sync with scripts/template-site.mjs
 */
export const TEMPLATE_RUNTIME = {
  canonicalDomain: PH.CANONICAL_DOMAIN,
  checkoutUrl: PH.CHECKOUT_URL,
  discordUrl: "",
} as const;
