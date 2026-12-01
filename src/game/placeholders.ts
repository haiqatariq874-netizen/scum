/** Replace these tokens when migrating to a new game. */
export const PH = {
  GAME_NAME: 'SCUM',
  GAME_NAME_DISPLAY: 'SCUM',
  SITE_BRAND: 'SCUM Cheats',
  CANONICAL_DOMAIN: 'scumhacks.com',
  RIGHTS_HOLDER: 'Afterthought LLC',
  PLATFORM_NAME: 'Windows PC',
  PRODUCT_NAME: 'SCUM visual tools',
  CHECKOUT_URL: 'https://zadeyo.com/go/ZOBIA?to=%2Fproducts%2Fscum&sf=zadeyo',
  SUPPORT_EMAIL: 'SUPPORT_EMAIL',
  DISCORD_URL: 'DISCORD_URL',
} as const;

export type PlaceholderKey = keyof typeof PH;
