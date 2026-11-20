import { PH } from '../../placeholders';
import { gameCatalog } from '../../../data/gameCatalog';

/** Owner-supplied product facts — kept in sync with src/data/gameCatalog.ts */
export const TEMPLATE_CHECKOUT = PH.CHECKOUT_URL;

export const templateFeatureGroups = gameCatalog.featureGroups;

export const templatePlans = gameCatalog.plans.map((plan) => ({
  id: plan.id,
  label: plan.label,
  priceUsd: plan.priceUsd,
  priceNote: plan.priceNote,
}));

export const templateSystemRequirements = gameCatalog.requirements.map((req) => req.text);

export const templateHeadline = gameCatalog.headline;
export const templateTagline = gameCatalog.tagline;
export const templateDescription = gameCatalog.description;
export const templateOverview = gameCatalog.overview;
export const templateCloudNote = gameCatalog.cloudDma.description;