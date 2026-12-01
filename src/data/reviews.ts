// Owner-supplied copy lives in reviews.txt (120 reviews).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function loadReviewsText(): string {
  const fromCwd = path.join(process.cwd(), 'reviews.txt');
  if (fs.existsSync(fromCwd)) return fs.readFileSync(fromCwd, 'utf8');
  const fromSource = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../reviews.txt');
  return fs.readFileSync(fromSource, 'utf8');
}

export interface CustomerReview {
  id: number;
  username: string;
  rating: number;
  body: string;
}

type T = [string, number, string];

const suppliedReviews = loadReviewsText();
const matches = [...suppliedReviews.matchAll(/^User:\s+(@\S+)\s+[\u2014-]\s+(\u2605+)/gm)];
const reviews: T[] = matches.map((match, index) => {
  const start = (match.index ?? 0) + match[0].length;
  const end = matches[index + 1]?.index ?? suppliedReviews.length;
  const body =
    suppliedReviews
      .slice(start, end)
      .match(/"([\s\S]*?)"/)?.[1]
      ?.replace(/\\"/g, '"')
      .replace(/\s+/g, ' ')
      .trim() ?? '';
  return [match[1], match[2].length, body];
});

if (reviews.length !== 120) {
  throw new Error(`reviews.ts: expected 120 parsed reviews, got ${reviews.length}`);
}

export const customerReviews: CustomerReview[] = reviews.map(([username, rating, body], index) => ({
  id: index + 1,
  username,
  rating,
  body,
}));

export const REVIEWS_VERIFIED_ON = '2026-11-29';