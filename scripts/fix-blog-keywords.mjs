import fs from 'node:fs';

const kw = {
  'best-cheats': ['SCUM best cheats', 'SCUM cheats comparison'],
  aimbot: ['SCUM aimbot', 'SCUM aim settings'],
  esp: ['SCUM esp', 'SCUM player ESP'],
  config: ['SCUM config', 'SCUM overlay profiles'],
  performance: ['SCUM performance', 'SCUM FPS overlay'],
  buying: ['SCUM buying', 'SCUM checkout'],
  safety: ['SCUM safety', 'SCUM ban risk'],
  features: ['SCUM features', 'SCUM cheat modules'],
  access: ['SCUM access', 'SCUM license duration'],
  skins: ['SCUM skins', 'SCUM cosmetics'],
  external: ['SCUM external', 'SCUM external loader'],
  automation: ['SCUM automation', 'SCUM emulator cheats'],
  dma: ['SCUM dma', 'SCUM Cloud DMA'],
  recoil: ['SCUM recoil', 'SCUM recoil control'],
  windows: ['SCUM windows', 'SCUM Windows 11 requirements'],
  'map-awareness': ['SCUM map awareness', 'SCUM map overlay'],
};

const buyer = [
  'Does your Windows 10/11 build match the listing (TPM, Secure Boot, HVCI)?',
  'Is Cloud DMA set up if the full SCUM suite requires it?',
  'Which plan fits how you play (30-day vs lifetime)?',
  'Did you confirm features on the live partner product page before checkout?',
];

const file = 'src/data/blog/template-posts.ts';
let t = fs.readFileSync(file, 'utf8');

for (const [slug, [primary, secondary]] of Object.entries(kw)) {
  t = t.replaceAll(`"KW_PRIMARY_${slug}"`, `"${primary}"`);
  t = t.replaceAll(`"KW_SECONDARY_${slug}"`, `"${secondary}"`);
}

for (let i = 0; i < 4; i++) {
  t = t.replaceAll(`"BUYER_Q${i + 1}"`, `"${buyer[i]}"`);
}

fs.writeFileSync(file, t);
console.log('fixed blog keywords and buyer questions');
