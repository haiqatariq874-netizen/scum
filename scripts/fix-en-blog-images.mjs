import fs from 'node:fs';

const images = {
  'best-cheats': '/images/scum/scum-screenshot-01.webp',
  aimbot: '/images/scum/gallery-01.jpg',
  esp: '/images/scum/scum-esp-items.webp',
  config: '/images/scum/gallery-03.jpg',
  performance: '/images/scum/gallery-04.jpg',
  buying: '/images/scum/gallery-05.jpg',
  safety: '/images/scum/gallery-06.jpg',
  features: '/images/scum/scum-gameplay-27.webp',
  access: '/images/scum/gallery-07.jpg',
  skins: '/images/scum/gallery-08.jpg',
  external: '/images/scum/gallery-deadside.webp',
  automation: '/images/scum/gallery-satano.webp',
  dma: '/images/scum/gallery-02.jpg',
  recoil: '/images/scum/scum-gameplay-14.webp',
  windows: '/images/scum/gallery-09.jpg',
  'map-awareness': '/images/scum/gallery-deadside.webp',
};

const path = 'src/i18n/en.ts';
let t = fs.readFileSync(path, 'utf8');

for (const [slug, src] of Object.entries(images)) {
  const re = new RegExp(
    `(slug: '${slug}',\\s*\\n image: )'/images/placeholders/card\\.svg'`,
    'g',
  );
  t = t.replace(re, `$1'${src}'`);
}

// remaining placeholders → hero shot
t = t.replaceAll("image: '/images/placeholders/card.svg'", "image: '/images/scum/scum-screenshot-01.webp'");

fs.writeFileSync(path, t);
console.log('updated blog teaser images in', path);
