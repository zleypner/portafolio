/**
 * Blog module - Main entry point
 *
 * @module blog
 */

// Re-export types
export type { BlogPost, BlogCategory } from "./types";

// Re-export constants
export {
  DEFAULT_AUTHOR,
  DEFAULT_IMAGE,
  DEFAULT_IMAGE_ALT,
  CATEGORIES,
} from "./constants";

// Import individual posts
import { marcaPersonalCostaRicaPost } from "./posts/marca-personal-costa-rica";
import { erroresMarcaPersonalPost } from "./posts/errores-marca-personal";
import { marcaPersonalMedicosPost } from "./posts/marca-personal-medicos";
import { marcaPersonalAbogadosPost } from "./posts/marca-personal-abogados";
import { cuantoCobraConsultorPost } from "./posts/cuanto-cobra-consultor";
import { perfilLinkedinPost } from "./posts/perfil-linkedin";
import { marcaVsMarketingPost } from "./posts/marca-vs-marketing";
import { posicionarteGooglePost } from "./posts/posicionarte-google";
import { estrategiaContenidoPost } from "./posts/estrategia-contenido";
import { destacarChatgptIaPost } from "./posts/destacar-chatgpt-ia";
// New posts from N8 content
import { queEsMarcaPersonalPost } from "./posts/que-es-marca-personal";
import { comoConstruirMarcaPersonal2027Post } from "./posts/como-construir-marca-personal-2027";
import { monetizarMarcaPersonalPost } from "./posts/monetizar-marca-personal";
import { seguidoresVsClientesPost } from "./posts/seguidores-vs-clientes";
// New posts - SEO optimized batch
import { marcaPersonalConsultoresPost } from "./posts/marca-personal-consultores";
import { marcaPersonalCoachesPost } from "./posts/marca-personal-coaches";
import { roiMarcaPersonalPost } from "./posts/roi-marca-personal";
import { networkingMarcaPersonalPost } from "./posts/networking-marca-personal";
import { propuestaValorUnicaPost } from "./posts/propuesta-valor-unica";
import { redesSocialesMarcaPersonalPost } from "./posts/redes-sociales-marca-personal";
import { marcaPersonalArquitectosPost } from "./posts/marca-personal-arquitectos";
import { diferenciarteCompetenciaPost } from "./posts/diferenciarte-competencia";
import { storytellingMarcaPersonalPost } from "./posts/storytelling-marca-personal";
import { marcaPersonalEmprendedoresPost } from "./posts/marca-personal-emprendedores";

// Import helpers (internal use)
import {
  getBlogPostBySlug as _getBlogPostBySlug,
  getFeaturedPosts as _getFeaturedPosts,
  getPostsByCategory as _getPostsByCategory,
  getAllCategories as _getAllCategories,
  getRelatedPosts as _getRelatedPosts,
  getPostsSortedByDate as _getPostsSortedByDate,
  getAllTags as _getAllTags,
} from "./helpers";

// Import validators
import { validateBlogPosts } from "./validators";

// Import type for internal use
import type { BlogPost } from "./types";

/**
 * All blog posts aggregated from individual post files
 * Posts are ordered by publication date (newest first)
 */
export const blogPosts: BlogPost[] = [
  // Sorted by publishedAt date (newest first)
  marcaPersonalConsultoresPost,       // 2024-09-10
  marcaPersonalCoachesPost,           // 2024-09-05
  roiMarcaPersonalPost,               // 2024-08-28
  networkingMarcaPersonalPost,        // 2024-08-20
  propuestaValorUnicaPost,            // 2024-08-15
  redesSocialesMarcaPersonalPost,     // 2024-08-10
  marcaPersonalArquitectosPost,       // 2024-08-05
  seguidoresVsClientesPost,           // 2024-08-01
  diferenciarteCompetenciaPost,       // 2024-07-30
  storytellingMarcaPersonalPost,      // 2024-07-25
  monetizarMarcaPersonalPost,         // 2024-07-25
  marcaPersonalEmprendedoresPost,     // 2024-07-20
  comoConstruirMarcaPersonal2027Post, // 2024-07-20
  queEsMarcaPersonalPost,             // 2024-07-15
  destacarChatgptIaPost,              // 2024-07-01
  estrategiaContenidoPost,            // 2024-06-15
  marcaVsMarketingPost,               // 2024-06-05
  posicionarteGooglePost,             // 2024-05-25
  perfilLinkedinPost,                 // 2024-05-10
  cuantoCobraConsultorPost,           // 2024-04-15
  erroresMarcaPersonalPost,           // 2024-02-10
  marcaPersonalAbogadosPost,          // 2024-03-20
  marcaPersonalMedicosPost,           // 2024-03-05
  marcaPersonalCostaRicaPost,         // 2024-01-15
];

// Validate posts in development
validateBlogPosts(blogPosts);

/**
 * Get a blog post by its slug
 */
export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return _getBlogPostBySlug(blogPosts, slug);
}

/**
 * Get all featured blog posts
 */
export function getFeaturedPosts(): BlogPost[] {
  return _getFeaturedPosts(blogPosts);
}

/**
 * Get posts by category
 */
export function getPostsByCategory(category: string): BlogPost[] {
  return _getPostsByCategory(blogPosts, category);
}

/**
 * Get all unique categories from blog posts
 */
export function getAllCategories(): string[] {
  return _getAllCategories(blogPosts);
}

/**
 * Get related posts based on category (excluding current post)
 */
export function getRelatedPosts(
  currentSlug: string,
  category: string,
  limit = 3
): BlogPost[] {
  return _getRelatedPosts(blogPosts, currentSlug, category, limit);
}

/**
 * Get posts sorted by date (newest first)
 */
export function getPostsSortedByDate(): BlogPost[] {
  return _getPostsSortedByDate(blogPosts);
}

/**
 * Get all unique tags from blog posts
 */
export function getAllTags(): string[] {
  return _getAllTags(blogPosts);
}
