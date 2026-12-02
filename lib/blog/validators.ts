/**
 * Blog validation utilities for development
 *
 * @module blog/validators
 */

import type { BlogPost } from "./types";

interface ValidationError {
  type: string;
  message: string;
  slug?: string;
  field?: string;
}

/**
 * Validates blog posts for common issues
 * Only runs in development mode
 */
export function validateBlogPosts(posts: BlogPost[]): void {
  if (process.env.NODE_ENV !== "development") {
    return;
  }

  const errors: ValidationError[] = [];
  const slugs = new Set<string>();
  const titles = new Set<string>();

  for (const post of posts) {
    // Check duplicate slug
    if (slugs.has(post.slug)) {
      errors.push({
        type: "DUPLICATE_SLUG",
        message: `Duplicate slug found: "${post.slug}"`,
        slug: post.slug,
      });
    }
    slugs.add(post.slug);

    // Check duplicate title
    if (titles.has(post.title)) {
      errors.push({
        type: "DUPLICATE_TITLE",
        message: `Duplicate title found: "${post.title}"`,
        slug: post.slug,
        field: "title",
      });
    }
    titles.add(post.title);

    // Validate required fields
    validateRequiredFields(post, errors);
  }

  if (errors.length > 0) {
    const errorMessages = errors
      .map((e) => `  - [${e.type}] ${e.message}`)
      .join("\n");

    throw new Error(
      `Blog validation failed with ${errors.length} error(s):\n${errorMessages}`
    );
  }
}

function validateRequiredFields(
  post: BlogPost,
  errors: ValidationError[]
): void {
  if (!post.image) {
    console.warn(
      `[Blog Validator] Post "${post.slug}" is missing an image. Using default.`
    );
  }

  if (post.image && !post.imageAlt) {
    errors.push({
      type: "MISSING_IMAGE_ALT",
      message: `Post has image but missing imageAlt for accessibility`,
      slug: post.slug,
      field: "imageAlt",
    });
  }

  if (!post.category || post.category.trim() === "") {
    errors.push({
      type: "MISSING_CATEGORY",
      message: `Post is missing category`,
      slug: post.slug,
      field: "category",
    });
  }

  if (!post.readingTime || post.readingTime <= 0) {
    errors.push({
      type: "INVALID_READING_TIME",
      message: `Post has invalid or missing reading time`,
      slug: post.slug,
      field: "readingTime",
    });
  }

  if (!post.tags || post.tags.length === 0) {
    errors.push({
      type: "MISSING_TAGS",
      message: `Post is missing tags`,
      slug: post.slug,
      field: "tags",
    });
  }

  if (!post.content || post.content.trim() === "") {
    errors.push({
      type: "MISSING_CONTENT",
      message: `Post is missing content`,
      slug: post.slug,
      field: "content",
    });
  }

  if (!isValidDateFormat(post.publishedAt)) {
    errors.push({
      type: "INVALID_DATE_FORMAT",
      message: `Post has invalid publishedAt date format. Expected YYYY-MM-DD`,
      slug: post.slug,
      field: "publishedAt",
    });
  }

  if (post.updatedAt && !isValidDateFormat(post.updatedAt)) {
    errors.push({
      type: "INVALID_DATE_FORMAT",
      message: `Post has invalid updatedAt date format. Expected YYYY-MM-DD`,
      slug: post.slug,
      field: "updatedAt",
    });
  }
}

function isValidDateFormat(dateString: string): boolean {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(dateString)) {
    return false;
  }
  const date = new Date(dateString);
  return !isNaN(date.getTime());
}
