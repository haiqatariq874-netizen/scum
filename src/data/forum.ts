export type { ForumComment, ForumPost } from './forum-types';
import type { ForumPost } from './forum-types';
import { forumPosts as generatedForumPosts } from './forum.generated';

export const forumPosts: ForumPost[] = generatedForumPosts as ForumPost[];

export const forumCategories = [
  { name: 'Visual setup', tone: 'purple', icon: 'users' },
  { name: 'Display guides', tone: 'blue', icon: 'navBlog' },
  { name: 'Controls', tone: 'orange', icon: 'refresh' },
  { name: 'Setup help', tone: 'green', icon: 'messageCircle' },
] as const;

export function getForumPost(slug: string): ForumPost | undefined {
  return forumPosts.find((post) => post.slug === slug);
}

export function getAllForumSlugs(): string[] {
  return forumPosts.map((post) => post.slug);
}
