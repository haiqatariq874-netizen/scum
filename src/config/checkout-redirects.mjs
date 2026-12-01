import { TEMPLATE_CHECKOUT_URL } from '../../scripts/template-site.mjs';

/** Owner-supplied checkout destination — replace during migration (see MASTER_INSTRUCTIONS.md). */
export const PRIMARY_CHECKOUT =
  'https://zadeyo.com/go/ZOBIA?to=%2Fproducts%2Fscum&sf=zadeyo';
export const CHECKOUT_URLS = {
  primary: PRIMARY_CHECKOUT,
  'featured-package': PRIMARY_CHECKOUT,
  'hwid-spoofer': PRIMARY_CHECKOUT,
  ugc: PRIMARY_CHECKOUT,
  'cloud-dma': PRIMARY_CHECKOUT,
  'skin-changer': 'https://zadeyo.com/go/ZOBIA?to=%2Fproducts%2Fskin-changer&sf=zadeyo',
};
export const CHECKOUT_PATH_REDIRECTS = new Map([
  ['/go/checkout', PRIMARY_CHECKOUT],
  ['/go/checkout/', PRIMARY_CHECKOUT],
]);
export function resolveCheckoutPathRedirect(pathname) {
  return CHECKOUT_PATH_REDIRECTS.get(pathname) ?? null;
}
