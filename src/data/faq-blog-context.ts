import type { SiteFaqItem } from './faq';
import { ROUTES } from '../utils/path';

function a(text: string): string {
  return text;
}

function link(text: string, href: string): string {
  return `<a href="${href}">${text}</a>`;
}

const productsHub = link('product page', ROUTES.products);

export const blogTopicFaqs: Record<string, SiteFaqItem[]> = {
  Guides: [
    {
      id: 'blog-guide-start',
      topic: 'blog',
      icon: 'faqBlogGuideStart',
      q: 'Which SCUM cheat product does this guide cover?',
      a: a('BLOG_FAQ_GUIDE_A1'),
    },
    {
      id: 'blog-guide-tier',
      topic: 'blog',
      icon: 'faqBlogGuideTier',
      q: 'Where can I compare the SCUM cheat products mentioned in this guide?',
      a: `listing at ${productsHub}`,
    },
    {
      id: 'blog-guide-status',
      topic: 'blog',
      icon: 'faqBlogGuideStatus',
      q: 'Which SCUM cheat product requirements should I check first?',
      a: a('BLOG_FAQ_GUIDE_A3'),
    },
  ],
  Setup: [
    {
      id: 'blog-setup-loader',
      topic: 'blog',
      icon: 'faqBlogSetupLoader',
      q: 'How do I set up the SCUM cheat product covered in this guide?',
      a: a('BLOG_FAQ_SETUP_A1'),
    },
    {
      id: 'blog-setup-lobby',
      topic: 'blog',
      icon: 'faqBlogSetupLobby',
      q: 'Which SCUM cheat product settings does this setup apply to?',
      a: a('BLOG_FAQ_SETUP_A2'),
    },
  ],
  Security: [
    {
      id: 'blog-sec-eac',
      topic: 'blog',
      icon: 'faqBlogSecEac',
      q: 'Which Windows settings does this SCUM cheat product require?',
      a: a('BLOG_FAQ_SECURITY_A1'),
    },
  ],
};

export const defaultBlogFaqs: SiteFaqItem[] = [
  {
    id: 'blog-default-1',
    topic: 'blog',
    icon: 'faqBlogDefault1',
    q: 'Where can I find the SCUM cheat product details?',
    a: `see ${productsHub}`,
  },
  {
    id: 'blog-default-2',
    topic: 'blog',
    icon: 'faqBlogDefault2',
    q: 'Which SCUM cheat product features are covered here?',
    a: a('BLOG_FAQ_DEFAULT_A2'),
  },
  {
    id: 'blog-default-3',
    topic: 'blog',
    icon: 'faqBlogDefault3',
    q: 'How do I choose the right SCUM cheat product?',
    a: a('BLOG_FAQ_DEFAULT_A3'),
  },
];
