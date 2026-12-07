"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";
import { Clock, ChevronRight, ArrowRight } from "lucide-react";
import { blogPosts, getAllCategories, type BlogPost } from "@/lib/blog";

// ============================================
// LOCAL COMPONENTS - Exclusive to /blog
// Ready for future extraction to templates/blog-template
// ============================================

/**
 * Blog Hero Section
 * Editorial style with serif typography
 */
function BlogHero() {
  return (
    <section className="blog-hero">
      <div className="blog-hero-container">
        <span className="blog-hero-tag">Blog de Marca Personal</span>
        <h1 className="blog-hero-title">
          Recursos para Construir
          <br />
          <span className="blog-hero-title-accent">tu Marca Personal</span>
        </h1>
        <p className="blog-hero-subtitle">
          Artículos, guías y estrategias para posicionarte como el referente de
          tu industria en Costa Rica.
        </p>
      </div>
    </section>
  );
}

/**
 * Breadcrumb navigation
 */
function BlogBreadcrumb() {
  return (
    <nav
      className="blog-breadcrumb"
      aria-label="Breadcrumb"
      itemScope
      itemType="https://schema.org/BreadcrumbList"
    >
      <ol className="blog-breadcrumb-list">
        <li
          itemProp="itemListElement"
          itemScope
          itemType="https://schema.org/ListItem"
        >
          <Link
            href="/"
            itemProp="item"
            className="blog-breadcrumb-link"
          >
            <span itemProp="name">Inicio</span>
          </Link>
          <meta itemProp="position" content="1" />
        </li>
        <ChevronRight className="blog-breadcrumb-separator" aria-hidden="true" />
        <li
          itemProp="itemListElement"
          itemScope
          itemType="https://schema.org/ListItem"
          aria-current="page"
        >
          <span itemProp="name" className="blog-breadcrumb-current">
            Blog
          </span>
          <meta itemProp="position" content="2" />
        </li>
      </ol>
    </nav>
  );
}

/**
 * Category filter pills
 */
function BlogCategories({
  categories,
  activeCategory,
  onCategoryChange,
}: {
  categories: string[];
  activeCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}) {
  return (
    <div className="blog-categories" role="navigation" aria-label="Filtrar por categoría">
      <button
        type="button"
        onClick={() => onCategoryChange(null)}
        className={`blog-category-pill ${activeCategory === null ? "active" : ""}`}
        aria-pressed={activeCategory === null}
      >
        Todos
      </button>
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onCategoryChange(category)}
          className={`blog-category-pill ${activeCategory === category ? "active" : ""}`}
          aria-pressed={activeCategory === category}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

/**
 * Featured article card - Large format
 */
function BlogFeatured({ post }: { post: BlogPost }) {
  return (
    <article className="blog-featured" itemScope itemType="https://schema.org/BlogPosting">
      <Link href={`/blog/${post.slug}`} className="blog-featured-link">
        <div className="blog-featured-image-wrapper">
          <Image
            src={post.image || "/assets/yieldge/anwar/anwar-founder.webp"}
            alt={post.imageAlt || post.title}
            fill
            sizes="(min-width: 1024px) 60vw, 100vw"
            className={`blog-featured-image ${post.imageContain ? "object-contain" : "object-cover"}`}
            priority
            itemProp="image"
          />
          <div className="blog-featured-overlay" />
          <span className="blog-featured-category" itemProp="articleSection">
            {post.category}
          </span>
        </div>
        <div className="blog-featured-content">
          <div className="blog-featured-meta">
            <time dateTime={post.publishedAt} itemProp="datePublished">
              {formatDate(post.publishedAt)}
            </time>
            <span className="blog-featured-meta-separator" aria-hidden="true">
              ·
            </span>
            <span className="blog-featured-reading-time">
              <Clock className="blog-icon-sm" aria-hidden="true" />
              <span>{post.readingTime} min de lectura</span>
            </span>
          </div>
          <h2 className="blog-featured-title" itemProp="headline">
            {post.title}
          </h2>
          <p className="blog-featured-excerpt" itemProp="description">
            {post.excerpt}
          </p>
          <span className="blog-featured-cta">
            Leer artículo
            <ArrowRight className="blog-icon-sm" aria-hidden="true" />
          </span>
        </div>
      </Link>
      <meta itemProp="author" content="Anwar Sánchez" />
    </article>
  );
}

/**
 * Blog article card - Standard format
 */
function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <article
      className="blog-card"
      itemScope
      itemType="https://schema.org/BlogPosting"
    >
      <Link href={`/blog/${post.slug}`} className="blog-card-link">
        <div className="blog-card-image-wrapper">
          <Image
            src={post.image || "/assets/yieldge/anwar/anwar-founder.webp"}
            alt={post.imageAlt || post.title}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
            className={`blog-card-image ${post.imageContain ? "object-contain" : "object-cover"}`}
            loading={index < 3 ? "eager" : "lazy"}
            itemProp="image"
          />
          <span className="blog-card-category" itemProp="articleSection">
            {post.category}
          </span>
        </div>
        <div className="blog-card-content">
          <div className="blog-card-meta">
            <time dateTime={post.publishedAt} itemProp="datePublished">
              {formatDate(post.publishedAt)}
            </time>
            <span className="blog-card-meta-separator" aria-hidden="true">
              ·
            </span>
            <span className="blog-card-reading-time">
              <Clock className="blog-icon-xs" aria-hidden="true" />
              <span>{post.readingTime} min</span>
            </span>
          </div>
          <h3 className="blog-card-title" itemProp="headline">
            {post.title}
          </h3>
          <p className="blog-card-excerpt" itemProp="description">
            {post.excerpt}
          </p>
        </div>
      </Link>
      <meta itemProp="author" content="Anwar Sánchez" />
    </article>
  );
}

/**
 * Blog articles grid
 */
function BlogGrid({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) {
    return (
      <div className="blog-empty">
        <p>No hay artículos en esta categoría.</p>
      </div>
    );
  }

  return (
    <div className="blog-grid">
      {posts.map((post, index) => (
        <BlogCard key={post.slug} post={post} index={index} />
      ))}
    </div>
  );
}

/**
 * Blog CTA Section
 */
function BlogCTA() {
  return (
    <section className="blog-cta">
      <div className="blog-cta-container">
        <h2 className="blog-cta-title">
          ¿Listo para construir tu marca personal?
        </h2>
        <p className="blog-cta-text">
          Agenda una consulta estratégica para analizar tu situación y crear un
          plan personalizado.
        </p>
        <a
          href="https://wa.me/50670724236?text=Hola%20Anwar,%20me%20interesa%20una%20consulta%20sobre%20marca%20personal."
          target="_blank"
          rel="noopener noreferrer"
          className="blog-cta-button"
        >
          <svg
            className="blog-cta-icon"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Agendar Consulta por WhatsApp
        </a>
      </div>
    </section>
  );
}

/**
 * Blog Footer - Minimal
 */
function BlogFooter() {
  return (
    <footer className="blog-footer">
      <div className="blog-footer-container">
        <p className="blog-footer-copyright">
          © {new Date().getFullYear()} Anwar Sánchez. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Format date to Spanish locale
 */
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("es-CR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// ============================================
// MAIN COMPONENT
// ============================================

export default function BlogPageContent() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const categories = getAllCategories();

  // Get featured post (first featured or newest)
  const featuredPost = useMemo(() => {
    return blogPosts.find((post) => post.featured) || blogPosts[0];
  }, []);

  // Filter posts by category, excluding featured
  const filteredPosts = useMemo(() => {
    let posts = blogPosts.filter((post) => post.slug !== featuredPost?.slug);

    if (activeCategory) {
      posts = posts.filter((post) => post.category === activeCategory);
    }

    return posts;
  }, [activeCategory, featuredPost?.slug]);

  return (
    <div className="blog-page">
      {/* Scoped Styles */}
      <style jsx global>{`
        /* ============================================
           BLOG PAGE STYLES - Exclusive to /blog
           Editorial Premium Design
           ============================================ */

        .blog-page {
          min-height: 100vh;
          background: #ffffff;
          color: #1d1d1f;
          font-family: var(--font-body, "DM Sans", system-ui, sans-serif);
        }

        /* Hero Section */
        .blog-hero {
          background: linear-gradient(135deg, #0d2922 0%, #143d33 50%, #0a1f1a 100%);
          padding: 7rem 1.25rem 3rem;
          position: relative;
          overflow: hidden;
        }

        .blog-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
          opacity: 0.04;
          pointer-events: none;
        }

        .blog-hero-container {
          max-width: 72rem;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        .blog-hero-tag {
          display: inline-block;
          font-size: 0.6875rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.6);
          margin-bottom: 1rem;
        }

        .blog-hero-title {
          font-family: var(--font-playfair, "Playfair Display", Georgia, serif);
          font-size: clamp(2rem, 6vw, 3.5rem);
          font-weight: 500;
          line-height: 1.1;
          color: #ffffff;
          margin-bottom: 1.25rem;
          letter-spacing: -0.02em;
        }

        .blog-hero-title-accent {
          display: block;
          color: rgba(255, 255, 255, 0.85);
        }

        .blog-hero-subtitle {
          font-size: 1rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.7);
          max-width: 32rem;
        }

        /* Breadcrumb */
        .blog-breadcrumb {
          max-width: 72rem;
          margin: 0 auto;
          padding: 1rem 1.25rem;
        }

        .blog-breadcrumb-list {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          list-style: none;
          margin: 0;
          padding: 0;
          font-size: 0.875rem;
        }

        .blog-breadcrumb-link {
          color: #6e6e73;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .blog-breadcrumb-link:hover {
          color: #1F5CFF;
        }

        .blog-breadcrumb-separator {
          width: 1rem;
          height: 1rem;
          color: #d1d1d6;
        }

        .blog-breadcrumb-current {
          color: #1d1d1f;
          font-weight: 500;
        }

        /* Categories */
        .blog-categories {
          max-width: 72rem;
          margin: 0 auto;
          padding: 0 1.25rem 1.5rem;
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
        }

        .blog-categories::-webkit-scrollbar {
          display: none;
        }

        .blog-category-pill {
          flex-shrink: 0;
          padding: 0.5rem 1rem;
          font-size: 0.8125rem;
          font-weight: 500;
          color: #6e6e73;
          background: #f5f5f7;
          border: 1px solid transparent;
          border-radius: 2rem;
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .blog-category-pill:hover {
          color: #1d1d1f;
          background: #e8e8ed;
        }

        .blog-category-pill.active {
          color: #ffffff;
          background: #1F5CFF;
          border-color: #1F5CFF;
        }

        /* Featured Article */
        .blog-featured {
          max-width: 72rem;
          margin: 0 auto 2rem;
          padding: 0 1.25rem;
        }

        .blog-featured-link {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          text-decoration: none;
          color: inherit;
          border-radius: 1rem;
          overflow: hidden;
          background: #f5f5f7;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .blog-featured-link:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
        }

        .blog-featured-image-wrapper {
          position: relative;
          aspect-ratio: 16/10;
          overflow: hidden;
        }

        .blog-featured-image {
          transition: transform 0.5s ease;
        }

        .blog-featured-link:hover .blog-featured-image {
          transform: scale(1.03);
        }

        .blog-featured-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.3) 0%, transparent 50%);
          pointer-events: none;
        }

        .blog-featured-category {
          position: absolute;
          top: 1rem;
          left: 1rem;
          padding: 0.375rem 0.75rem;
          font-size: 0.75rem;
          font-weight: 600;
          color: #ffffff;
          background: #1F5CFF;
          border-radius: 2rem;
          z-index: 1;
        }

        .blog-featured-content {
          padding: 0 1.5rem 1.5rem;
        }

        .blog-featured-meta {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.8125rem;
          color: #6e6e73;
          margin-bottom: 0.75rem;
        }

        .blog-featured-meta-separator {
          color: #d1d1d6;
        }

        .blog-featured-reading-time {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .blog-featured-title {
          font-family: var(--font-playfair, "Playfair Display", Georgia, serif);
          font-size: 1.5rem;
          font-weight: 500;
          line-height: 1.25;
          color: #1d1d1f;
          margin-bottom: 0.75rem;
          letter-spacing: -0.01em;
          transition: color 0.2s ease;
        }

        .blog-featured-link:hover .blog-featured-title {
          color: #1F5CFF;
        }

        .blog-featured-excerpt {
          font-size: 0.9375rem;
          line-height: 1.6;
          color: #424245;
          margin-bottom: 1rem;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .blog-featured-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.375rem;
          font-size: 0.875rem;
          font-weight: 600;
          color: #1F5CFF;
          transition: gap 0.2s ease;
        }

        .blog-featured-link:hover .blog-featured-cta {
          gap: 0.625rem;
        }

        /* Blog Grid */
        .blog-grid {
          max-width: 72rem;
          margin: 0 auto;
          padding: 0 1.25rem 3rem;
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        .blog-empty {
          max-width: 72rem;
          margin: 0 auto;
          padding: 3rem 1.25rem;
          text-align: center;
          color: #6e6e73;
        }

        /* Blog Card */
        .blog-card {
          background: #ffffff;
          border-radius: 1rem;
          overflow: hidden;
          border: 1px solid #e8e8ed;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }

        .blog-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.06);
          border-color: transparent;
        }

        .blog-card-link {
          display: block;
          text-decoration: none;
          color: inherit;
        }

        .blog-card-image-wrapper {
          position: relative;
          aspect-ratio: 16/10;
          overflow: hidden;
          background: #f5f5f7;
        }

        .blog-card-image {
          transition: transform 0.4s ease;
        }

        .blog-card:hover .blog-card-image {
          transform: scale(1.05);
        }

        .blog-card-category {
          position: absolute;
          top: 0.75rem;
          left: 0.75rem;
          padding: 0.3125rem 0.625rem;
          font-size: 0.6875rem;
          font-weight: 600;
          color: #ffffff;
          background: #1F5CFF;
          border-radius: 2rem;
          z-index: 1;
        }

        .blog-card-content {
          padding: 1.25rem;
        }

        .blog-card-meta {
          display: flex;
          align-items: center;
          gap: 0.375rem;
          font-size: 0.75rem;
          color: #6e6e73;
          margin-bottom: 0.625rem;
        }

        .blog-card-meta-separator {
          color: #d1d1d6;
        }

        .blog-card-reading-time {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .blog-card-title {
          font-family: var(--font-playfair, "Playfair Display", Georgia, serif);
          font-size: 1.125rem;
          font-weight: 500;
          line-height: 1.3;
          color: #1d1d1f;
          margin-bottom: 0.5rem;
          letter-spacing: -0.01em;
          transition: color 0.2s ease;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .blog-card:hover .blog-card-title {
          color: #1F5CFF;
        }

        .blog-card-excerpt {
          font-size: 0.875rem;
          line-height: 1.6;
          color: #6e6e73;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Icons */
        .blog-icon-xs {
          width: 0.875rem;
          height: 0.875rem;
        }

        .blog-icon-sm {
          width: 1rem;
          height: 1rem;
        }

        /* CTA Section */
        .blog-cta {
          background: linear-gradient(135deg, #0d2922 0%, #143d33 50%, #0a1f1a 100%);
          padding: 4rem 1.25rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .blog-cta::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
          opacity: 0.04;
          pointer-events: none;
        }

        .blog-cta-container {
          max-width: 32rem;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        .blog-cta-title {
          font-family: var(--font-playfair, "Playfair Display", Georgia, serif);
          font-size: 1.75rem;
          font-weight: 500;
          color: #ffffff;
          margin-bottom: 0.75rem;
          line-height: 1.2;
        }

        .blog-cta-text {
          font-size: 1rem;
          color: rgba(255, 255, 255, 0.7);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .blog-cta-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 1rem 1.5rem;
          font-size: 0.9375rem;
          font-weight: 600;
          color: #ffffff;
          background: #25D366;
          border: none;
          border-radius: 0.5rem;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 4px 14px rgba(37, 211, 102, 0.3);
        }

        .blog-cta-button:hover {
          background: #20bd5a;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(37, 211, 102, 0.4);
        }

        .blog-cta-icon {
          width: 1.25rem;
          height: 1.25rem;
        }

        /* Footer */
        .blog-footer {
          background: #0a0a0a;
          padding: 2rem 1.25rem;
        }

        .blog-footer-container {
          max-width: 72rem;
          margin: 0 auto;
          text-align: center;
        }

        .blog-footer-copyright {
          font-size: 0.8125rem;
          color: rgba(255, 255, 255, 0.5);
        }

        /* ============================================
           RESPONSIVE BREAKPOINTS
           ============================================ */

        /* 375px - Small phones */
        @media (min-width: 375px) {
          .blog-hero {
            padding: 7.5rem 1.5rem 3.5rem;
          }

          .blog-breadcrumb,
          .blog-categories,
          .blog-featured,
          .blog-grid {
            padding-left: 1.5rem;
            padding-right: 1.5rem;
          }
        }

        /* 640px - Large phones / Small tablets */
        @media (min-width: 640px) {
          .blog-hero {
            padding: 8rem 2rem 4rem;
          }

          .blog-hero-subtitle {
            font-size: 1.0625rem;
          }

          .blog-breadcrumb,
          .blog-categories,
          .blog-featured,
          .blog-grid {
            padding-left: 2rem;
            padding-right: 2rem;
          }

          .blog-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.5rem;
          }

          .blog-featured-title {
            font-size: 1.75rem;
          }
        }

        /* 768px - Tablets */
        @media (min-width: 768px) {
          .blog-hero {
            padding: 9rem 2.5rem 5rem;
          }

          .blog-hero-subtitle {
            font-size: 1.125rem;
          }

          .blog-breadcrumb,
          .blog-categories,
          .blog-featured,
          .blog-grid {
            padding-left: 2.5rem;
            padding-right: 2.5rem;
          }

          .blog-featured-link {
            grid-template-columns: 1.2fr 1fr;
            gap: 0;
          }

          .blog-featured-image-wrapper {
            aspect-ratio: 4/3;
          }

          .blog-featured-content {
            padding: 2rem;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }

          .blog-featured-title {
            font-size: 1.875rem;
          }

          .blog-featured-excerpt {
            -webkit-line-clamp: 4;
          }

          .blog-cta-title {
            font-size: 2rem;
          }
        }

        /* 1024px - Desktop */
        @media (min-width: 1024px) {
          .blog-hero {
            padding: 10rem 3rem 6rem;
          }

          .blog-hero-title {
            font-size: 3.5rem;
          }

          .blog-hero-subtitle {
            font-size: 1.1875rem;
          }

          .blog-breadcrumb,
          .blog-categories,
          .blog-featured,
          .blog-grid {
            padding-left: 3rem;
            padding-right: 3rem;
          }

          .blog-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 2rem;
          }

          .blog-featured-title {
            font-size: 2rem;
          }

          .blog-card-title {
            font-size: 1.1875rem;
          }

          .blog-cta {
            padding: 5rem 3rem;
          }

          .blog-cta-title {
            font-size: 2.25rem;
          }
        }

        /* 1280px - Large desktop */
        @media (min-width: 1280px) {
          .blog-hero {
            padding: 11rem 3rem 6rem;
          }

          .blog-featured-link {
            grid-template-columns: 1.4fr 1fr;
          }

          .blog-featured-content {
            padding: 2.5rem;
          }

          .blog-featured-title {
            font-size: 2.25rem;
          }

          .blog-card-content {
            padding: 1.5rem;
          }
        }

        /* 1440px - Extra large desktop */
        @media (min-width: 1440px) {
          .blog-hero-title {
            font-size: 4rem;
          }
        }
      `}</style>

      {/* Main Content */}
      <main>
        <BlogHero />
        <BlogBreadcrumb />
        <BlogCategories
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* Featured Article - Only show when no filter active */}
        {!activeCategory && featuredPost && (
          <section aria-labelledby="featured-heading">
            <h2 id="featured-heading" className="sr-only">
              Artículo destacado
            </h2>
            <BlogFeatured post={featuredPost} />
          </section>
        )}

        {/* Articles Grid */}
        <section aria-labelledby="articles-heading">
          <h2 id="articles-heading" className="sr-only">
            {activeCategory ? `Artículos de ${activeCategory}` : "Todos los artículos"}
          </h2>
          <BlogGrid posts={filteredPosts} />
        </section>

        <BlogCTA />
      </main>

      <BlogFooter />
    </div>
  );
}
