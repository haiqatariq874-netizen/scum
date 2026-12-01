import fs from 'node:fs';
import { blogPosts } from '../src/data/blog/posts.ts';

let t = fs.readFileSync('src/data/blog/template-posts.ts', 'utf8');

for (const post of blogPosts) {
  const words = post.body.reduce((sum, block) => {
    const text =
      'text' in block
        ? block.text
        : block.type === 'ul'
          ? block.items.join(' ')
          : '';
    return sum + text.split(/\s+/).filter(Boolean).length;
  }, 0);
  const minutes = Math.max(5, Math.ceil(words / 200));
  const rt = `${minutes} min read`;
  const re = new RegExp(`("slug": "${post.slug}"[\\s\\S]*?"readTime": )"[^"]+"`);
  t = t.replace(re, `$1"${rt}"`);
}

fs.writeFileSync('src/data/blog/template-posts.ts', t);
console.log(`synced readTime for ${blogPosts.length} posts (body word count)`);