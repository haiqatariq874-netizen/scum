/** Replace these tokens when migrating to a new game. */
export const PH = {
  GAME_NAME: 'The Isle',
  GAME_NAME_DISPLAY: 'The Isle EVRIMA',
  SITE_BRAND: 'IsleHacks',
  CANONICAL_DOMAIN: 'islehacks.net',
  RIGHTS_HOLDER: 'Afterthought LLC',
  PLATFORM_NAME: 'Windows PC',
  PRODUCT_NAME: 'The Isle EVRIMA visual tools',
  CHECKOUT_URL: 'https://zadeyo.com/go/ZOBIA?to=%2Fproducts%2Fthe-isle-novaxware',
  SUPPORT_EMAIL: 'SUPPORT_EMAIL',
  DISCORD_URL: 'DISCORD_URL',
} as const;

export type PlaceholderKey = keyof typeof PH;
