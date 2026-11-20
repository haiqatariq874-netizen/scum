import { TEMPLATE_CHECKOUT_URL } from '../../scripts/template-site.mjs';

/** Owner-supplied checkout destination — replace during migration (see MASTER_INSTRUCTIONS.md). */
export const PRIMARY_CHECKOUT = 'https://zadeyo.com/go/ZOBIA?to=%2Fproducts%2Fthe-isle-novaxware';
export const CHECKOUT_URLS = {
  primary: PRIMARY_CHECKOUT,
  'featured-package': PRIMARY_CHECKOUT,
  'hwid-spoofer': 'https://zadeyo.com/go/ZOBIA?to=%2Fproducts%2Fhwid-spoofer',
  ugc: 'https://zadeyo.com/go/ZOBIA?to=%2Fproducts%2Fugc',
  'cloud-dma': 'https://zadeyo.com/go/ZOBIA?to=%2Fproducts%2Fcloud-dma',
};
export const CHECKOUT_PATH_REDIRECTS = new Map([
  ['/go/checkout', PRIMARY_CHECKOUT],
  ['/go/checkout/', PRIMARY_CHECKOUT],
]);
export function resolveCheckoutPathRedirect(pathname) {
  return CHECKOUT_PATH_REDIRECTS.get(pathname) ?? null;
}
