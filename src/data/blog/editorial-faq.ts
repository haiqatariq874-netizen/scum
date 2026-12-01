/** Visible source-backed answers; no commercial FAQ rich-result claim. */
const productFaq = (topic: string) => [
  {
    q: `Which SCUM cheat product details should I review for ${topic}?`,
    a: 'Review the current product listing for its feature scope, Windows requirements, access options, and setup guidance.',
  },
  {
    q: `Where can I compare SCUM cheat products for ${topic}?`,
    a: 'Use the products page to compare the main SCUM package with separately listed utilities.',
  },
];

export const editorialFaqs: Record<string, { q: string; a: string }[]> = {
  'best-cheats': productFaq('feature comparison'),
  aimbot: productFaq('aim settings'),
  esp: productFaq('ESP features'),
  config: productFaq('config profiles'),
  performance: productFaq('PC requirements'),
  buying: productFaq('purchase options'),
  safety: productFaq('product requirements'),
  features: productFaq('listed features'),
  access: productFaq('access options'),
  skins: productFaq('cosmetic utilities'),
  external: productFaq('loader setup'),
  automation: productFaq('configuration options'),
  dma: productFaq('Cloud DMA'),
  recoil: productFaq('recoil settings'),
  windows: productFaq('Windows compatibility'),
  radar: productFaq('map-awareness features'),
};
