/**
 * Blog helper functions for Anwar Sánchez website
 *
 * @module blog/helpers
 */

import type { BlogPost } from "./types";

/**
 * Get a blog post by its slug
 */
export function getBlogPostBySlug(
  posts: BlogPost[],
  slug: string
): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

/**
 * Get all featured blog posts
 */
export function getFeaturedPosts(posts: BlogPost[]): BlogPost[] {
  return posts.filter((post) => post.featured);
}

/**
 * Get posts by category
 */
export function getPostsByCategory(
  posts: BlogPost[],
  category: string
): BlogPost[] {
  return posts.filter((post) => post.category === category);
}

/**
 * Get all unique categories from blog posts
 */
export function getAllCategories(posts: BlogPost[]): string[] {
  const categories = new Set<string>();
  posts.forEach((post) => {
    categories.add(post.category);
  });
  return Array.from(categories);
}

/**
 * Get related posts based on category (excluding current post)
 */
export function getRelatedPosts(
  posts: BlogPost[],
  currentSlug: string,
  category: string,
  limit = 3
): BlogPost[] {
  return posts
    .filter((post) => post.slug !== currentSlug && post.category === category)
    .slice(0, limit);
}

/**
 * Get posts sorted by date (newest first)
 */
export function getPostsSortedByDate(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => {
    const dateA = new Date(a.updatedAt || a.publishedAt);
    const dateB = new Date(b.updatedAt || b.publishedAt);
    return dateB.getTime() - dateA.getTime();
  });
}

/**
 * Get all unique tags from blog posts
 */
export function getAllTags(posts: BlogPost[]): string[] {
  const tags = new Set<string>();
  posts.forEach((post) => {
    post.tags.forEach((tag) => tags.add(tag));
  });
  return Array.from(tags);
}
