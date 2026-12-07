import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import { blogPosts, getBlogPostBySlug } from "@/lib/blog";
import BlogPostContent from "./BlogPostContent";

const SITE_URL = "https://anwarsanchez.com";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Generate static paths for all blog posts
 */
export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

/**
 * Generate metadata for each blog post
 * Optimized for SEO, GEO, and AEO
 */
export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Artículo no encontrado",
      description: "El artículo que buscas no existe.",
    };
  }

  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const postImage = post.image?.startsWith("http")
    ? post.image
    : `${SITE_URL}${post.image || "/assets/yieldge/anwar/anwar-founder.webp"}`;

  return {
    title: post.title,
    description: post.excerpt,

    keywords: [
      ...post.tags,
      "marca personal",
      "marca personal Costa Rica",
      "Anwar Sánchez",
      post.category,
    ],

    authors: [{ name: post.author, url: SITE_URL }],
    creator: post.author,
    publisher: "Anwar Sánchez",

    openGraph: {
      type: "article",
      locale: "es_CR",
      url: postUrl,
      siteName: "Anwar Sánchez - #1 en Marca Personal Costa Rica",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      authors: [post.author],
      section: post.category,
      tags: post.tags,
      images: [
        {
          url: postImage,
          width: 1200,
          height: 630,
          alt: post.imageAlt || post.title,
          type: "image/webp",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      site: "@anwarsanchez",
      creator: "@anwarsanchez",
      title: post.title,
      description: post.excerpt,
      images: {
        url: postImage,
        alt: post.imageAlt || post.title,
      },
    },

    alternates: {
      canonical: postUrl,
      languages: {
        "es-CR": postUrl,
        es: postUrl,
      },
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    category: post.category,

    other: {
      "article:published_time": post.publishedAt,
      "article:modified_time": post.updatedAt || post.publishedAt,
      "article:author": post.author,
      "article:section": post.category,
      "article:tag": post.tags.join(", "),
      "reading:time": `${post.readingTime} minutes`,
    },
  };
}

/**
 * Generate comprehensive structured data for the blog post
 * Includes Article, BreadcrumbList, Person, Organization, FAQ, and more
 */
function getPostStructuredData(slug: string) {
  const post = getBlogPostBySlug(slug);
  if (!post) return null;

  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const postImage = post.image?.startsWith("http")
    ? post.image
    : `${SITE_URL}${post.image || "/assets/yieldge/anwar/anwar-founder.webp"}`;

  // Estimate word count from content
  const wordCount = post.content.split(/\s+/).length;

  return {
    "@context": "https://schema.org",
    "@graph": [
      // ============================================
      // ARTICLE SCHEMA - Primary for blog posts
      // ============================================
      {
        "@type": "Article",
        "@id": `${postUrl}#article`,
        headline: post.title,
        description: post.excerpt,
        image: {
          "@type": "ImageObject",
          url: postImage,
          width: 1200,
          height: 630,
        },
        datePublished: post.publishedAt,
        dateModified: post.updatedAt || post.publishedAt,
        author: {
          "@id": `${SITE_URL}/#person`,
        },
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${postUrl}#webpage`,
        },
        articleSection: post.category,
        keywords: post.tags.join(", "),
        wordCount: wordCount,
        timeRequired: `PT${post.readingTime}M`,
        inLanguage: "es",
        isAccessibleForFree: true,
        copyrightHolder: {
          "@id": `${SITE_URL}/#person`,
        },
        copyrightYear: new Date(post.publishedAt).getFullYear(),
        isPartOf: {
          "@id": `${SITE_URL}/blog#blog`,
        },
        about: post.tags.map((tag) => ({
          "@type": "Thing",
          name: tag,
        })),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".prose h2", ".prose p:first-of-type"],
        },
      },

      // ============================================
      // WEBPAGE SCHEMA
      // ============================================
      {
        "@type": "WebPage",
        "@id": `${postUrl}#webpage`,
        url: postUrl,
        name: post.title,
        description: post.excerpt,
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: postImage,
        },
        datePublished: post.publishedAt,
        dateModified: post.updatedAt || post.publishedAt,
        breadcrumb: {
          "@id": `${postUrl}#breadcrumb`,
        },
        inLanguage: "es",
        potentialAction: [
          {
            "@type": "ReadAction",
            target: [postUrl],
          },
          {
            "@type": "ShareAction",
            target: postUrl,
          },
        ],
      },

      // ============================================
      // BREADCRUMB SCHEMA
      // ============================================
      {
        "@type": "BreadcrumbList",
        "@id": `${postUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${SITE_URL}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: postUrl,
          },
        ],
      },

      // ============================================
      // PERSON SCHEMA - Author
      // ============================================
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Anwar Sánchez",
        givenName: "Anwar",
        familyName: "Sánchez",
        url: SITE_URL,
        image: {
          "@type": "ImageObject",
          url: `${SITE_URL}/assets/yieldge/anwar/anwar-founder.webp`,
          width: 800,
          height: 800,
        },
        description:
          "Consultor #1 de marca personal en Costa Rica. Creador del Método SEMILLA. Ayudo a profesionales a posicionarse como referentes de su industria.",
        jobTitle: "Consultor de Marca Personal",
        worksFor: {
          "@id": `${SITE_URL}/#organization`,
        },
        knowsAbout: [
          "Marca Personal",
          "Personal Branding",
          "SEO",
          "GEO (Generative Engine Optimization)",
          "AEO (Answer Engine Optimization)",
          "LinkedIn Marketing",
          "Estrategia de Contenido",
          "Posicionamiento Profesional",
        ],
        sameAs: [
          "https://www.linkedin.com/in/anwarsanchez/",
          "https://twitter.com/anwarsanchez",
          "https://wa.me/50670724236",
        ],
      },

      // ============================================
      // ORGANIZATION SCHEMA
      // ============================================
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Anwar Sánchez - Marca Personal",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/assets/yieldge/anwar/anwar-founder.webp`,
          width: 512,
          height: 512,
        },
        founder: {
          "@id": `${SITE_URL}/#person`,
        },
        description:
          "Consultoría de marca personal para profesionales en Costa Rica. Especialistas en SEO, GEO y AEO.",
        areaServed: {
          "@type": "Country",
          name: "Costa Rica",
        },
      },

      // ============================================
      // WEBSITE SCHEMA
      // ============================================
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Anwar Sánchez - Marca Personal Costa Rica",
        description:
          "El consultor #1 de marca personal en Costa Rica. Aprende a posicionarte como referente.",
        publisher: {
          "@id": `${SITE_URL}/#person`,
        },
        inLanguage: "es",
      },

      // ============================================
      // HOW-TO SCHEMA (if applicable)
      // ============================================
      ...(post.title.toLowerCase().includes("cómo") ||
      post.title.toLowerCase().includes("guía")
        ? [
            {
              "@type": "HowTo",
              "@id": `${postUrl}#howto`,
              name: post.title,
              description: post.excerpt,
              image: postImage,
              totalTime: `PT${post.readingTime}M`,
              author: {
                "@id": `${SITE_URL}/#person`,
              },
            },
          ]
        : []),
    ],
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const structuredData = getPostStructuredData(slug);

  return (
    <>
      {structuredData && (
        <Script
          id="blog-post-structured-data"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      )}
      <BlogPostContent post={post} />
    </>
  );
}
