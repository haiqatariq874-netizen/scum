import type { GameInstance } from './types';
import { scumGame } from './instances/scum';

/** Active game instance. Replace via migration/game.input.json + npm run template:generate */
export const game: GameInstance = scumGame;

export type { GameCheckoutConfig, GameInstance, GameProductManifest, GameRoutesConfig, GameSiteConfig } from './types';
export { PH } from './placeholders';

export function productHubPath(): string {
  return game.routes.productBase;
}

export function productImageBase(): string {
  return `/images/${game.site.mediaPathSegment}`;
}
