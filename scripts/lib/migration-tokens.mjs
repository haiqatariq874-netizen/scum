import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
export const MIGRATION_INPUT_PATH = path.join(ROOT, 'migration', 'game.input.json');
const BRACKET_HINT = /\[\[([^\]]+)\]\]/g;

export function loadMigrationInput() {
  return fs.existsSync(MIGRATION_INPUT_PATH) ? JSON.parse(fs.readFileSync(MIGRATION_INPUT_PATH, 'utf8')) : null;
}

export function buildTokenMap(input) {
  if (!input) return {};
  const display = input.gameNameDisplay || input.gameName || '';
  const map = {
    '[[GAME_NAME]]': input.gameName || display, '[[GAME_NAME_DISPLAY]]': display,
    '[[SITE_BRAND]]': input.siteBrand || `${display} Catalog`, '[[CANONICAL_DOMAIN]]': input.domain || '',
    '[[PLATFORM_NAME]]': input.platformName || 'PC', '[[CHECKOUT_URL]]': input.checkoutUrl || '',
    '[[PRODUCT_NAME]]': input.productLinks?.[0]?.title || `${display} package`,
  };
  if (input.rightsHolder) map['[[RIGHTS_HOLDER]]'] = input.rightsHolder;
  if (input.reviews?.verifiedOn) map['[[REVIEWS_VERIFIED_DATE]]'] = input.reviews.verifiedOn;
  for (const [key, value] of Object.entries(input.verifiedContent?.tokens ?? {})) if (value && !String(value).includes('[[')) map[key] = String(value);
  for (const [key, value] of Object.entries(input.verifiedContent?.product ?? {})) if (value && !String(value).includes('[[')) { map[`[[${key.toUpperCase()}]]`] = String(value); map[key] = String(value); }
  return map;
}

export function resolvePlaceholdersInText(text, tokenMap) {
  if (!text || !text.includes('[[')) return text;
  let out = text;
  for (const [token, value] of Object.entries(tokenMap)) if (value) out = out.replaceAll(token, value);
  return out.replace(BRACKET_HINT, (_match, token) => String(token).split('—').at(-1).trim() || 'Confirm with the seller before publishing');
}
