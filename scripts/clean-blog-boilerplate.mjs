import fs from 'node:fs';

const file = 'src/data/blog/template-posts.ts';
let t = fs.readFileSync(file, 'utf8');

const replacements = [
  [
    /Migration replaces FEATURE_n tokens with verified manifest entries for SCUM Cheats—do not assume labels from another title apply to SCUM\./g,
    'Compare module labels on the SCUM product page before assuming names from other titles apply to SCUM.',
  ],
  [
    /this article keeps vocabulary tied to placeholders you will replace during migration\. Nothing here certifies detection rates, win rates, or uptime\./g,
    'this article uses vocabulary tied to the live SCUM product listing. Confirm feature scope on the partner product page before you buy.',
  ],
  [
    /REQUIREMENT_EXTRA placeholders should list any hosted service dependency\./g,
    'Document Cloud DMA and Windows security requirements from the product listing.',
  ],
  [
    /Agents replacing FEATURE_n tokens should re-run word-count and SEO checks after migration\. Template placeholders are visible in source until publish\./g,
    'Re-check requirements after SCUM or Windows updates.',
  ],
];

for (const [re, value] of replacements) {
  t = t.replace(re, value);
}

fs.writeFileSync(file, t);
console.log('cleaned', file);