import type { GameInstance } from '../../types';
import { TEMPLATE_RUNTIME } from '../../runtime-defaults';
import { applyTemplateMarketingOverlay } from '../template/marketing';
import {
  TEMPLATE_CHECKOUT,
  templateCloudNote,
  templateDescription,
  templateFeatureGroups,
  templateHeadline,
  templateOverview,
  templatePlans,
  templateSystemRequirements,
  templateTagline,
} from '../template/manifest';

const productRouteSegment = 'cheats';
const productBase = `/products/${productRouteSegment}/`;

export const scumGame: GameInstance = {
  site: {
    id: "scum",
    gameName: "SCUM",
    gameNameDisplay: "SCUM",
    titlePrefix: "SCUM",
    brandName: "SCUM Cheats",
    canonicalDomain: "scumhacks.com",
    supportEmailLocalPart: 'support',
    discordUrl: "https://discord.gg/template-placeholder",
    publisherShort: "SCUM Cheats",
    franchiseRightsHolder: "Gamepires",
    communityName: "SCUM community",
    mediaPathSegment: "scum",
    productRouteSegment,
    blogSlugPrefix: '',
    defaultProductSlug: 'featured-package',
    reviewsVerifiedOn: "REVIEWS_VERIFIED_DATE",
  },
  routes: {
    productBase,
    productDetailPath: (s) => `${productBase}${s}/`,
  },
  checkout: {
    primaryProductKey: 'primary',
    externalCheckoutUrl: "https://zadeyo.com/go/ZOBIA?to=%2Fproducts%2Fscum&sf=zadeyo",
    goPath: '/go/checkout/',
  },
  product: {
    checkoutUrl: "https://zadeyo.com/go/ZOBIA?to=%2Fproducts%2Fscum&sf=zadeyo",
    verifiedOn: 'PRODUCT_VERIFIED_DATE',
    headline: templateHeadline,
    tagline: templateTagline,
    description: templateDescription,
    overview: templateOverview,
    cloudDmaNote: templateCloudNote,
    featureGroups: templateFeatureGroups,
    plans: templatePlans,
    systemRequirements: templateSystemRequirements,
  },
  applyMarketingOverlay: applyTemplateMarketingOverlay,
};
