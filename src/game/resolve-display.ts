import { game } from './index';
import { buildDisplayTokenMap, loadOwnerMigrationInput } from './migration-input';

const BRACKET = /\[\[(?:([A-Z0-9_]+)(?:\s+—\s+([^[\]]+))?|[^\]]+)\]\]/g;

/** Resolve tokens for migrated builds; never leave raw brackets when owner input exists. */
export function resolveDisplayText(text: string): string {
  if (!text.includes('[[')) return text;
  const owner = buildDisplayTokenMap();
  let out = text
    .replaceAll('SCUM', owner['SCUM'] || game.site.gameNameDisplay)
    .replaceAll('SCUM', owner['SCUM'] || game.site.gameName)
    .replaceAll('SCUM Cheats', owner['SCUM Cheats'] || game.site.brandName)
    .replaceAll('scumhacks.com', owner['scumhacks.com'] || game.site.canonicalDomain)
    .replaceAll('Windows PC', owner['Windows PC'] || 'PC')
    .replaceAll(
      'https://zadeyo.com/go/ZOBIA?to=%2Fproducts%2Fscum-cheats',
      owner['https://zadeyo.com/go/ZOBIA?to=%2Fproducts%2Fscum-cheats'] ||
        game.checkout.externalCheckoutUrl,
    )
    .replaceAll(
      'https://zadeyo.com/go/ZOBIA?to=%2Fproducts%2Fscum&sf=zadeyo',
      game.checkout.externalCheckoutUrl,
    )
    .replaceAll(
      'https://zadeyo.com/go/ZOBIA?to=%2Fproducts%2Fscum-cheats',
      game.checkout.externalCheckoutUrl,
    );

  for (const [token, value] of Object.entries(owner)) {
    if (token.startsWith('[[') && value) out = out.replaceAll(token, value);
  }

  return out.replace(BRACKET, (_match, _key, hint) => {
    const h = hint?.trim();
    return h ?? _match;
  });
}

function mapStrings<T>(value: T): T {
  if (typeof value === 'string') return resolveDisplayText(value) as T;
  if (Array.isArray(value)) return value.map((item) => mapStrings(item)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([k, v]) => [k, mapStrings(v)]),
    ) as T;
  }
  return value;
}

export function finalizeDisplayCopy<T>(value: T): T {
  return loadOwnerMigrationInput() ? mapStrings(value) : value;
}
