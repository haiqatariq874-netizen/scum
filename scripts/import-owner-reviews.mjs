#!/usr/bin/env node
/** Parse reviews-owner-raw.txt → reviews.txt (parser format). */
import fs from 'node:fs';

const raw = fs.readFileSync('reviews-owner-raw.txt', 'utf8');
const lines = raw.split(/\r?\n/);
const starMap = { '⭐': 1 };

function starsToRating(s) {
  const n = (s.match(/⭐/g) || []).length;
  return n >= 1 && n <= 5 ? n : 5;
}

const blocks = [];
let i = 0;
while (i < lines.length) {
  const m = lines[i].match(/^Username:\s*([^|]+)\s*\|\s*Rating:\s*(.+)$/);
  if (!m) {
    i++;
    continue;
  }
  const name = m[1].trim().replace(/^@/, '');
  const username = name.startsWith('@') ? name : `@${name.replace(/\s+/g, '_')}`;
  const rating = starsToRating(m[2]);
  i++;
  const bodyParts = [];
  while (i < lines.length && !lines[i].match(/^Username:/)) {
    const t = lines[i].trim();
    if (t && !t.match(/^\d+-Star Reviews/) && t !== '4-Star Reviews (30)' && t !== '2-Star Reviews (20)') {
      bodyParts.push(t);
    }
    i++;
  }
  const body = bodyParts.join(' ').trim();
  if (body) blocks.push({ username, rating, body });
}

if (blocks.length !== 120) {
  console.error(`Expected 120 reviews, got ${blocks.length}`);
  process.exit(1);
}

const out = blocks
  .map(({ username, rating, body }) => {
    const stars = '★'.repeat(rating);
    const quoted = body.replace(/"/g, '\\"');
    return `User: ${username} — ${stars}\n\n"${quoted}"\n`;
  })
  .join('\n');

fs.writeFileSync('reviews.txt', out);
console.log(`Wrote reviews.txt (${blocks.length} reviews)`);
const dist = new Set(blocks.map((b) => b.body)).size;
console.log(`Distinct bodies: ${dist}`);