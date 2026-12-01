#!/usr/bin/env node
/**
 * Structural checks for the master template (counts + accurate reading times).
 * Does not validate factual accuracy — that is the AI agent's job (see migration/AGENT_TASKS.md).
 */
import fs from 'node:fs';
import path from 'node:path';
import { FORBIDDEN_BLOG_TOPIC_REGEX, TEMPLATE_BLOG_SLUGS } from './lib/template-blog-slugs.mjs';

const ROOT = process.cwd();
let failed = false;

function fail(msg) {
  console.error(`verify-template-content: ${msg}`);
  failed = true;
}

// Blog word counts via dynamic import of generated TS
async function verifyBlogs() {
  const mod = await import('../src/data/blog/template-posts.ts');
  const posts = mod.templateBlogPosts;
  if (!Array.isArray(posts) || posts.length !== 16) {
    fail(`expected 16 blog posts, got ${posts?.length ?? 0}`);
    return;
  }
  function words(body) {
    let t = '';
    for (const b of body) {
      if (b.text) t += `${b.text} `;
      if (b.items) t += `${b.items.join(' ')} `;
      if (b.rows) t += `${b.rows.flat().join(' ')} `;
    }
    return t.trim().split(/\s+/).filter(Boolean).length;
  }
  function readMinutes(readTime) {
    const m = String(readTime ?? '').match(/(\d+)/);
    return m ? Number(m[1]) : 0;
  }
  const low = [];
  const inaccurateRead = [];
  for (const p of posts) {
    const w = words(p.body);
    const min = readMinutes(p.readTime);
    if (w < 1000) low.push(`${p.slug} (${w}w)`);
    const expected = Math.max(5, Math.ceil(w / 200));
    if (min !== expected) inaccurateRead.push(`${p.slug} (${min} min; expected ${expected})`);
  }
  if (low.length) fail(`blog posts below 1000 words: ${low.join(', ')}`);
  if (inaccurateRead.length) fail(`blog reading times do not match body length: ${inaccurateRead.join(', ')}`);
  if (!low.length && !inaccurateRead.length) {
    console.log('blogs: 16 posts, all at least 1000 words with accurate read times');
  }
  const badSlugs = posts
    .map((p) => p.slug)
    .filter((slug) => !TEMPLATE_BLOG_SLUGS.includes(slug));
  if (badSlugs.length) fail(`unexpected blog slugs: ${badSlugs.join(', ')}`);
  const forbidden = [];
  for (const p of posts) {
    const blob = `${p.slug} ${p.title} ${p.seoTitle ?? ''} ${p.desc} ${p.focus ?? ''}`;
    if (FORBIDDEN_BLOG_TOPIC_REGEX.test(blob)) forbidden.push(p.slug);
  }
  if (forbidden.length) {
    fail(`forbidden blog topics in slugs/titles: ${forbidden.join(', ')}`);
  }
}

function verifyForum() {
  const text = fs.readFileSync(path.join(ROOT, 'src/data/forum.generated.ts'), 'utf8');
  const slugs = [
    ...text.matchAll(/(?:\"slug\"|slug):\s*['"]([^'"]+)['"]/g),
  ].map((m) => m[1]);
  if (slugs.length !== 14) fail(`expected 14 forum threads, got ${slugs.length}`);
  else console.log(`forum: ${slugs.length} threads`);
}

function verifyFaq() {
  const text = fs.readFileSync(path.join(ROOT, 'src/data/purchaseFaqs.ts'), 'utf8');
  const pool = (text.match(/export const purchaseFaqs/g) || []).length;
  const main = text.match(/MAIN_FAQ_IDS\s*=\s*\[([^\]]+)\]/);
  const home = text.match(/HOME_FAQ_IDS\s*=\s*\[([^\]]+)\]/);
  const mainN = main ? main[1].split(',').filter(Boolean).length : 0;
  const homeN = home ? home[1].split(',').filter(Boolean).length : 0;
  const poolN = (text.match(/"id":\s*"/g) || []).length;
  if (poolN < 31) fail(`expected FAQ pool ≥31, counted ${poolN}`);
  if (mainN !== 18) fail(`expected MAIN_FAQ_IDS length 18, got ${mainN}`);
  if (homeN !== 6) fail(`expected HOME_FAQ_IDS length 6, got ${homeN}`);
  if (!failed) console.log(`faq: pool ${poolN}, main ${mainN}, home ${homeN}`);
}

async function verifyReviews() {
  const mod = await import('../src/data/reviews.ts');
  const rows = mod.customerReviews;
  if (!Array.isArray(rows) || rows.length !== 120) {
    fail(`expected 120 customer reviews, got ${rows?.length ?? 0}`);
    return;
  }
  const distinct = new Set(rows.map((r) => r.body)).size;
  if (distinct !== 120) fail(`expected 120 distinct review bodies, got ${distinct}`);
  else console.log(`reviews: ${rows.length} entries, ${distinct} distinct bodies`);
}

await verifyBlogs();
verifyForum();
verifyFaq();
await verifyReviews();

if (failed) process.exit(1);
console.log('verify-template-content: OK');
