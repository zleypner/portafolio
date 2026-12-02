/**
 * Blog post types for Anwar Sánchez website
 *
 * @module blog/types
 */

/**
 * Represents a blog post about personal branding
 */
export interface BlogPost {
  /** URL-friendly identifier for the post */
  slug: string;

  /** Post title */
  title: string;

  /** Post excerpt/summary */
  excerpt: string;

  /** Markdown content */
  content: string;

  /** Author name */
  author: string;

  /** Publication date in ISO format (YYYY-MM-DD) */
  publishedAt: string;

  /** Last update date in ISO format (YYYY-MM-DD) */
  updatedAt?: string;

  /** Category */
  category: string;

  /** Tags for SEO */
  tags: string[];

  /** Estimated reading time in minutes */
  readingTime: number;

  /** Featured image path */
  image?: string;

  /** Image alt text for accessibility */
  imageAlt?: string;

  /** Use object-contain instead of object-cover for the card image */
  imageContain?: boolean;

  /** Whether this post should be featured */
  featured?: boolean;

  /** Custom CTA configuration for this post */
  cta?: {
    title: string;
    text: string;
    buttonText: string;
  };
}

/**
 * Blog post category type
 */
export type BlogCategory =
  | "Marca Personal"
  | "Estrategia"
  | "Posicionamiento"
  | "Contenido"
  | "LinkedIn"
  | "SEO"
  | "Casos de Éxito";
