#!/usr/bin/env node
/** Replace SEO_/KW_/AUDIT_ tokens with SCUM-specific strings. */
import fs from 'node:fs';

const brand = 'SCUM Cheats';
const domain = 'scumhacks.com';

function fillSeoTokens(text) {
  const map = {
    SEO_HOME_TITLE: `SCUM Cheats for Windows PC | ${brand}`,
    SEO_HOME_DESCRIPTION: `SCUM cheats for Windows PC—ESP, aim tools, loot and vehicle awareness, and partner checkout on ${domain}.`,
    SEO_PRODUCTS_HUB_TITLE: `SCUM Products & Cheats | ${brand}`,
    SEO_PRODUCTS_HUB_DESCRIPTION: `Compare SCUM Cheats, HWID Spoofer, UGC, and Cloud DMA listings with separate checkout paths on ${domain}.`,
    SEO_PRODUCT_DETAIL_TITLE: `SCUM Cheats — Features & Pricing | ${brand}`,
    SEO_PRODUCT_DETAIL_DESCRIPTION: `SCUM player, zombie, loot, and vehicle ESP plus aim tools. Monthly $35 or lifetime $150. Windows 10/11 and Cloud DMA per listing.`,
    SEO_FEATURE_COMPARE_TITLE: `SCUM Feature Comparison | ${brand}`,
    SEO_FEATURE_COMPARE_DESCRIPTION: `Compare documented SCUM ESP, aim, and utility modules against your setup and Windows requirements.`,
    SEO_BLOG_INDEX_TITLE: `SCUM Guides & Blog | ${brand}`,
    SEO_BLOG_INDEX_DESCRIPTION: `Setup, buying, and configuration guides for SCUM Cheats on ${domain}.`,
    SEO_FORUM_TITLE: `SCUM Community Forum | ${brand}`,
    SEO_FORUM_DESCRIPTION: `Editorial SCUM configuration discussions and setup Q&A on ${domain}.`,
    SEO_FAQ_TITLE: `SCUM Cheats FAQ | ${brand}`,
    SEO_FAQ_DESCRIPTION: `Answers on SCUM access, Windows requirements, Cloud DMA, and partner checkout.`,
    SEO_SUPPORT_TITLE: `SCUM Cheats Support | ${brand}`,
    SEO_SUPPORT_DESCRIPTION: `Loader, checkout, and setup help for SCUM Cheats customers.`,
    SEO_ABOUT_TITLE: `About ${brand}`,
    SEO_ABOUT_DESCRIPTION: `What ${domain} covers for SCUM product listings, guides, and partner checkout.`,
    SEO_PRIVACY_TITLE: `Privacy Policy | ${brand}`,
    SEO_PRIVACY_DESCRIPTION: `How ${domain} handles analytics, cookies, and contact data.`,
    SEO_TERMS_TITLE: `Terms of Service | ${brand}`,
    SEO_TERMS_DESCRIPTION: `Terms for using ${domain} and linked partner checkout.`,
    SEO_REVIEWS_TITLE: `SCUM Cheats Reviews | ${brand}`,
    SEO_REVIEWS_DESCRIPTION: `Customer reviews for SCUM Cheats on ${domain}.`,
    KW_HOME_PRIMARY: 'SCUM cheats',
    KW_HOME_SEC_1: 'SCUM ESP',
    KW_HOME_SEC_2: 'SCUM aimbot',
    KW_HOME_H1: 'SCUM Cheats for Windows PC',
    KW_PRODUCTS_PRIMARY: 'SCUM cheats catalog',
    KW_PRODUCTS_H1: 'SCUM cheat products',
    KW_PRODUCT_PRIMARY: 'SCUM Cheats',
    KW_PRODUCT_H1: 'SCUM Cheats',
    KW_COMPARE_PRIMARY: 'SCUM feature comparison',
    KW_COMPARE_H1: 'Compare SCUM features',
    KW_BLOG_INDEX_PRIMARY: 'SCUM guides',
    KW_BLOG_INDEX_H1: 'SCUM guides and blog',
    KW_FORUM_PRIMARY: 'SCUM forum',
    KW_FORUM_H1: 'SCUM community forum',
    KW_FAQ_PRIMARY: 'SCUM FAQ',
    KW_FAQ_H1: 'SCUM Cheats FAQ',
    KW_SUPPORT_PRIMARY: 'SCUM support',
    KW_SUPPORT_H1: 'SCUM Cheats support',
    KW_ABOUT_PRIMARY: 'About SCUM Cheats',
    KW_ABOUT_H1: 'About SCUM Cheats',
    KW_REVIEWS_PRIMARY: 'SCUM reviews',
    KW_REVIEWS_H1: 'SCUM customer reviews',
    KW_PRIVACY_H1: 'Privacy policy',
    KW_TERMS_H1: 'Terms of service',
    AUDIT_HOME_KEYWORD: 'SCUM cheats',
    AUDIT_HOME_TITLE: `SCUM Cheats for Windows PC | ${brand}`,
    AUDIT_HOME_DESCRIPTION: `SCUM cheats for Windows PC—ESP, aim tools, and partner checkout on ${domain}.`,
    AUDIT_HOME_H1: 'SCUM Cheats for Windows PC',
    AUDIT_HOME_INTRO:
      'Browse the verified SCUM listing, Windows security requirements, and partner checkout before you order.',
    AUDIT_BLOG_KEYWORD: 'SCUM guides',
    AUDIT_BLOG_TITLE: `SCUM Guides | ${brand}`,
    AUDIT_BLOG_DESCRIPTION: `Configuration and buying guides for SCUM on ${domain}.`,
    AUDIT_BLOG_H1: 'SCUM guides and blog',
    AUDIT_PRODUCTS_KEYWORD: 'SCUM products',
    AUDIT_PRODUCTS_TITLE: `SCUM Products | ${brand}`,
    AUDIT_PRODUCTS_DESCRIPTION: `SCUM cheat catalog and utilities on ${domain}.`,
    AUDIT_PRODUCTS_H1: 'SCUM product catalog',
    AUDIT_PRODUCT_KEYWORD: 'SCUM Cheats',
    AUDIT_PRODUCT_TITLE: `SCUM Cheats | ${brand}`,
    AUDIT_PRODUCT_DESCRIPTION:
      'Player, zombie, loot, and vehicle ESP plus aim tools. Monthly $35 or lifetime $150.',
    AUDIT_PRODUCT_H1: 'SCUM Cheats',
    AUDIT_FORUM_KEYWORD: 'SCUM forum',
    AUDIT_FORUM_H1: 'SCUM forum',
    AUDIT_FAQ_KEYWORD: 'SCUM FAQ',
    AUDIT_FAQ_TITLE: `SCUM FAQ | ${brand}`,
    AUDIT_FAQ_DESCRIPTION: 'Frequently asked questions about SCUM Cheats and checkout.',
    AUDIT_FAQ_H1: 'SCUM frequently asked questions',
    AUDIT_SUPPORT_KEYWORD: 'SCUM support',
    AUDIT_SUPPORT_H1: 'SCUM support',
    AUDIT_ABOUT_KEYWORD: 'About SCUM Cheats',
    AUDIT_ABOUT_TITLE: `About ${brand}`,
    AUDIT_ABOUT_DESCRIPTION: `Editorial catalog and guides for SCUM on ${domain}.`,
    AUDIT_ABOUT_H1: 'About SCUM Cheats',
    AUDIT_REVIEWS_KEYWORD: 'SCUM reviews',
    AUDIT_REVIEWS_TITLE: `SCUM Reviews | ${brand}`,
    AUDIT_REVIEWS_DESCRIPTION: 'Customer feedback for SCUM Cheats.',
    AUDIT_REVIEWS_H1: 'SCUM customer reviews',
  };

  let out = text;
  for (const [k, v] of Object.entries(map)) {
    out = out.replaceAll(`"${k}"`, JSON.stringify(v));
    out = out.replaceAll(k, v);
  }

  // Blog slugs from pageSeo
  const blogSlugs = [
    'best-cheats',
    'aimbot',
    'esp',
    'config',
    'performance',
    'buying',
    'safety',
    'features',
    'access',
    'skins',
    'external',
    'automation',
    'dma',
    'recoil',
    'windows',
    'map-awareness',
  ];
  for (const slug of blogSlugs) {
    const key = slug.toUpperCase().replace(/-/g, '_');
    const title = `SCUM ${slug.replace(/-/g, ' ')} guide | ${brand}`;
    const desc = `SCUM ${slug.replace(/-/g, ' ')} setup and buying context on ${domain}.`;
    out = out.replaceAll(`SEO_BLOG_${key}_TITLE`, title);
    out = out.replaceAll(`SEO_BLOG_${key}_DESCRIPTION`, desc);
    out = out.replaceAll(`KW_BLOG_${key}_PRIMARY`, `SCUM ${slug.replace(/-/g, ' ')}`);
    out = out.replaceAll(`KW_BLOG_${key}_H1`, `SCUM ${slug.replace(/-/g, ' ')} guide`);
    out = out.replaceAll(`AUDIT_BLOG_${key}_KEYWORD`, `SCUM ${slug}`);
    out = out.replaceAll(`AUDIT_BLOG_${key}_H1`, `SCUM ${slug.replace(/-/g, ' ')}`);
  }

  return out;
}

for (const file of ['src/config/pageSeo.ts', 'src/config/keywords.ts', 'src/config/auditSeo.ts']) {
  const before = fs.readFileSync(file, 'utf8');
  const after = fillSeoTokens(before);
  fs.writeFileSync(file, after);
  console.log('filled', file);
}
