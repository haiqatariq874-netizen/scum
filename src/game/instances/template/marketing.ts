import type { Translations } from '../../../i18n/types';
import { PH } from '../../placeholders';
import { applyTemplateHomepage } from './homepage';

/** SCUM Cheats marketing overlay on base English chrome. */
export function applyTemplateMarketingOverlay(t: Translations): Translations {
  const g = PH.GAME_NAME_DISPLAY;

  applyTemplateHomepage(t, { productBase: '/products/cheats/' });

  t.site.title = `${g} cheats & tools | ${PH.SITE_BRAND}`;
  t.site.description =
    `${g} product listings for Windows PC — player and world ESP, loot and vehicle awareness, HWID spoofer, UGC recovery, and Cloud DMA requirements on ${PH.CANONICAL_DOMAIN}.`;
  t.site.discord = '';

  t.setup.titleLead = 'Set up';
  t.setup.titleHighlight = `${g} package`;
  t.setup.intro =
    'Confirm Windows security requirements, review the live product page, then follow checkout and loader steps from the vendor portal.';
  t.setup.steps = [
    {
      step: 'Step 1',
      title: 'Check requirements',
      desc: 'Use Windows 10 or 11 with HVCI, Core Isolation, TPM, and Secure Boot enabled. Confirm Cloud DMA is listed if you need full functionality.',
    },
    {
      step: 'Step 2',
      title: 'Complete checkout',
      desc: 'Open the buy link on the product page, choose monthly or lifetime access, and keep your order email for support.',
    },
    {
      step: 'Step 3',
      title: 'Configure your profile',
      desc: 'Start with a small ESP profile, save colours and hotkeys, and note your Windows build if you contact support after a game update.',
    },
  ];

  t.faq.subtitle = `Answers about the four ${PH.SITE_BRAND} listings, delivery, and Windows setup.`;
  t.faq.pageHeroDesc =
    `Quick answers on the main ${g} package, HWID spoofer, UGC recovery, Cloud DMA, and supported Windows builds.`;
  t.blog.subtitle = `Setup and purchase guides for ${g}.`;
  t.blog.heroImageAlt = 'SCUM gameplay scenery';
  t.footer.tagline = `${PH.SITE_BRAND} — ${g} product listings and setup guides for Windows PC.`;
  t.footer.exploreLinks = [
    { href: '/', label: 'Features', ariaLabel: 'Features', scrollTarget: 'features' },
    { href: '/products/cheats/', label: 'Products', ariaLabel: 'Products' },
    { href: '/products/cheats/featured-package/', label: 'Main package', ariaLabel: 'Main product' },
    { href: '/products/cheats/hwid-spoofer/', label: 'HWID spoofer', ariaLabel: 'HWID spoofer' },
    { href: '/products/cheats/ugc/', label: 'UGC recovery', ariaLabel: 'UGC recovery' },
    { href: '/products/cheats/cloud-dma/', label: 'Cloud DMA', ariaLabel: 'Cloud DMA' },
    { href: '/blog/esp/', label: 'ESP guide', ariaLabel: 'ESP guide' },
    { href: '/blog/', label: 'All guides', ariaLabel: 'Blog' },
    { href: '/forum/', label: 'Forum', ariaLabel: 'Forum' },
    { href: '/faq/', label: 'FAQ', ariaLabel: 'FAQ' },
  ];

  const about = t.legalPages.about;
  about.title = `About ${PH.SITE_BRAND}`;
  about.description =
    `${PH.SITE_BRAND} publishes product listings, requirements, and setup guides for ${g} on Windows PC. We are not affiliated with Afterthought LLC or Valve.`;
  return t;
}
