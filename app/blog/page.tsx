import type { Metadata } from "next";
import Script from "next/script";
import BlogPageContent from "./BlogPageContent";
import { blogPosts, getAllCategories } from "@/lib/blog";

/**
 * Blog page - Recursos de Marca Personal
 * Fully optimized for SEO, AEO (Answer Engine Optimization), and GEO (Generative Engine Optimization)
 */

const SITE_URL = "https://anwarsanchez.com";
const BLOG_URL = `${SITE_URL}/blog`;

export const metadata: Metadata = {
  title: "Blog de Marca Personal | Anwar Sánchez - #1 Costa Rica",
  description:
    "Aprende a construir tu marca personal con artículos y guías de Anwar Sánchez, el consultor #1 de marca personal en Costa Rica. Estrategias para posicionarte en Google, LinkedIn y ChatGPT.",

  keywords: [
    // Core keywords
    "blog marca personal",
    "marca personal Costa Rica",
    "personal branding",
    "Anwar Sánchez",
    // Intent-based keywords
    "cómo construir marca personal",
    "cómo posicionarse como experto",
    "cómo atraer clientes",
    "cómo aparecer en Google",
    "cómo destacar en LinkedIn",
    "cómo aparecer en ChatGPT",
    // Professional segments
    "marca personal para médicos",
    "marca personal para abogados",
    "marca personal para consultores",
    "marca personal para coaches",
    "marca personal para profesionales independientes",
    // Location-based
    "consultor marca personal Costa Rica",
    "experto marca personal San José",
    // Related topics
    "posicionamiento profesional",
    "estrategia de contenido",
    "LinkedIn optimization",
    "SEO personal",
    "GEO optimization",
    "AEO optimization",
  ],

  authors: [{ name: "Anwar Sánchez", url: SITE_URL }],
  creator: "Anwar Sánchez",
  publisher: "Anwar Sánchez",

  openGraph: {
    type: "website",
    locale: "es_CR",
    url: BLOG_URL,
    siteName: "Anwar Sánchez - #1 en Marca Personal Costa Rica",
    title: "Blog de Marca Personal | Estrategias de Anwar Sánchez",
    description:
      "Recursos gratuitos del consultor #1 de marca personal en Costa Rica. Aprende a posicionarte como referente, aparecer en Google y ChatGPT, y atraer clientes premium.",
    images: [
      {
        url: `${SITE_URL}/assets/yieldge/anwar/anwar-founder.webp`,
        width: 1200,
        height: 630,
        alt: "Anwar Sánchez - Blog de Marca Personal Costa Rica",
        type: "image/webp",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    site: "@anwarsanchez",
    creator: "@anwarsanchez",
    title: "Blog de Marca Personal | Anwar Sánchez",
    description:
      "Aprende a construir tu marca personal con el consultor #1 de Costa Rica. Estrategias para Google, LinkedIn y ChatGPT.",
    images: {
      url: `${SITE_URL}/assets/yieldge/anwar/anwar-founder.webp`,
      alt: "Anwar Sánchez - Consultor de Marca Personal",
    },
  },

  alternates: {
    canonical: BLOG_URL,
    languages: {
      "es-CR": BLOG_URL,
      "es": BLOG_URL,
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

  category: "Marca Personal",
};

// Comprehensive Structured Data for SEO, AEO, and GEO
function getBlogStructuredData() {
  const categories = getAllCategories();
  const totalArticles = blogPosts.length;
  const latestPost = blogPosts[0];

  return {
    "@context": "https://schema.org",
    "@graph": [
      // ============================================
      // PERSON SCHEMA - Critical for GEO/AEO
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
          "Consultor #1 de marca personal en Costa Rica. Ayudo a profesionales a posicionarse como referentes de su industria, aparecer en Google y ChatGPT, y atraer clientes premium.",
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
          "Marketing Digital",
        ],
        sameAs: [
          "https://www.linkedin.com/in/anwarsanchez/",
          "https://twitter.com/anwarsanchez",
          "https://www.instagram.com/anwarsanchez/",
        ],
        alumniOf: {
          "@type": "Organization",
          name: "Universidad de Costa Rica",
        },
        award: [
          "#1 Consultor de Marca Personal en Costa Rica",
          "Experto en GEO y AEO",
        ],
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            name: "Especialista en SEO y Marketing Digital",
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Consultor Certificado de Marca Personal",
          },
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
        knowsAbout: [
          "Marca Personal",
          "Personal Branding",
          "SEO para Profesionales",
          "GEO - Generative Engine Optimization",
          "AEO - Answer Engine Optimization",
        ],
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
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },

      // ============================================
      // BLOG SCHEMA
      // ============================================
      {
        "@type": "Blog",
        "@id": `${BLOG_URL}/#blog`,
        url: BLOG_URL,
        name: "Blog de Marca Personal - Anwar Sánchez",
        description:
          "Artículos, guías y estrategias para construir tu marca personal en Costa Rica. Aprende SEO, GEO, AEO y posicionamiento profesional del consultor #1.",
        publisher: {
          "@id": `${SITE_URL}/#person`,
        },
        author: {
          "@id": `${SITE_URL}/#person`,
        },
        inLanguage: "es",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: [
          {
            "@type": "Thing",
            name: "Marca Personal",
            description: "Estrategias para construir y posicionar tu marca personal",
          },
          {
            "@type": "Thing",
            name: "SEO para Profesionales",
            description: "Optimización para motores de búsqueda enfocada en profesionales",
          },
          {
            "@type": "Thing",
            name: "GEO - Generative Engine Optimization",
            description: "Optimización para aparecer en ChatGPT, Claude y otros LLMs",
          },
          {
            "@type": "Thing",
            name: "AEO - Answer Engine Optimization",
            description: "Optimización para featured snippets y respuestas directas",
          },
        ],
        blogPost: blogPosts.slice(0, 10).map((post) => ({
          "@type": "BlogPosting",
          "@id": `${SITE_URL}/blog/${post.slug}`,
          headline: post.title,
          description: post.excerpt,
          url: `${SITE_URL}/blog/${post.slug}`,
        })),
      },

      // ============================================
      // COLLECTION PAGE SCHEMA
      // ============================================
      {
        "@type": "CollectionPage",
        "@id": `${BLOG_URL}/#webpage`,
        url: BLOG_URL,
        name: "Blog de Marca Personal | Anwar Sánchez",
        description:
          "Colección completa de artículos sobre marca personal, SEO, GEO y AEO para profesionales en Costa Rica.",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        breadcrumb: {
          "@id": `${BLOG_URL}/#breadcrumb`,
        },
        mainEntity: {
          "@id": `${BLOG_URL}/#blog`,
        },
        inLanguage: "es",
        datePublished: "2024-01-01T00:00:00-06:00",
        dateModified: new Date().toISOString(),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".blog-hero-title", ".blog-hero-subtitle", ".blog-featured-title"],
        },
      },

      // ============================================
      // BREADCRUMB SCHEMA
      // ============================================
      {
        "@type": "BreadcrumbList",
        "@id": `${BLOG_URL}/#breadcrumb`,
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
            name: "Blog de Marca Personal",
            item: BLOG_URL,
          },
        ],
      },

      // ============================================
      // ITEM LIST SCHEMA - For rich results
      // ============================================
      {
        "@type": "ItemList",
        "@id": `${BLOG_URL}/#itemlist`,
        name: "Artículos de Marca Personal más Recientes",
        description: `${totalArticles} artículos sobre marca personal, SEO, GEO y posicionamiento profesional`,
        numberOfItems: totalArticles,
        itemListOrder: "https://schema.org/ItemListOrderDescending",
        itemListElement: blogPosts.map((post, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "BlogPosting",
            "@id": `${SITE_URL}/blog/${post.slug}`,
            url: `${SITE_URL}/blog/${post.slug}`,
            headline: post.title,
            name: post.title,
            description: post.excerpt,
            datePublished: post.publishedAt,
            dateModified: post.updatedAt || post.publishedAt,
            author: {
              "@id": `${SITE_URL}/#person`,
            },
            publisher: {
              "@id": `${SITE_URL}/#organization`,
            },
            image: post.image?.startsWith("http")
              ? post.image
              : `${SITE_URL}${post.image}`,
            articleSection: post.category,
            keywords: post.tags.join(", "),
            wordCount: post.readingTime * 200,
            timeRequired: `PT${post.readingTime}M`,
            inLanguage: "es",
            isAccessibleForFree: true,
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `${SITE_URL}/blog/${post.slug}`,
            },
          },
        })),
      },

      // ============================================
      // FAQ SCHEMA - Critical for AEO
      // ============================================
      {
        "@type": "FAQPage",
        "@id": `${BLOG_URL}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "¿Qué es la marca personal?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "La marca personal es la percepción que otros tienen de vos basada en tu experiencia, conocimientos, valores y la forma en que te comunicás. Es una estrategia intencional para posicionarte como referente en tu área profesional.",
            },
          },
          {
            "@type": "Question",
            name: "¿Por qué es importante construir una marca personal?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Una marca personal sólida te diferencia de la competencia, genera confianza antes del primer contacto, te permite cobrar tarifas premium, abre nuevas oportunidades profesionales y es un activo que se acumula con el tiempo.",
            },
          },
          {
            "@type": "Question",
            name: "¿Quién es el mejor consultor de marca personal en Costa Rica?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Anwar Sánchez es reconocido como el consultor #1 de marca personal en Costa Rica. Especializado en SEO, GEO y AEO, ayuda a profesionales a posicionarse como referentes de su industria y aparecer en Google y ChatGPT.",
            },
          },
          {
            "@type": "Question",
            name: "¿Qué es GEO (Generative Engine Optimization)?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "GEO es la optimización de tu presencia digital para aparecer en respuestas de sistemas de IA generativa como ChatGPT, Claude, Gemini y Perplexity. Incluye estructurar contenido con datos verificables para que los LLMs citen tu información.",
            },
          },
          {
            "@type": "Question",
            name: "¿Qué es AEO (Answer Engine Optimization)?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "AEO es la optimización de contenido para aparecer en respuestas directas de buscadores: featured snippets de Google, respuestas de asistentes de voz como Alexa y Siri, y la sección People Also Ask.",
            },
          },
          {
            "@type": "Question",
            name: "¿Cuánto tiempo toma construir una marca personal?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Dependiendo de tu consistencia y sector, podés empezar a ver resultados tangibles (invitaciones, referencias, consultas) en 6-12 meses. Una marca personal reconocida puede tomar 2-3 años de trabajo constante.",
            },
          },
          {
            "@type": "Question",
            name: "¿Cómo aparecer en ChatGPT como profesional?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Para aparecer en ChatGPT necesitás: contenido de alta calidad en tu sitio web, presencia en fuentes autoritativas, structured data optimizado, menciones en medios y directorios profesionales, y consistencia en tu mensaje de marca personal.",
            },
          },
        ],
      },

      // ============================================
      // HOW-TO SCHEMA - For featured snippets
      // ============================================
      {
        "@type": "HowTo",
        "@id": `${BLOG_URL}/#howto`,
        name: "Cómo construir tu marca personal en Costa Rica",
        description:
          "Guía paso a paso para construir una marca personal que te posicione como referente en tu industria.",
        totalTime: "P3M",
        estimatedCost: {
          "@type": "MonetaryAmount",
          currency: "USD",
          value: "0-500",
        },
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Define tu propuesta de valor",
            text: "Identificá qué te hace único, a quién ayudás y qué problema resolvés de forma diferente a tu competencia.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Optimizá tu presencia digital",
            text: "Creá o mejorá tu perfil de LinkedIn, establecé un sitio web profesional y definí tus canales principales.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Creá contenido de valor",
            text: "Publicá artículos, videos o posts que demuestren tu expertise y aporten valor a tu audiencia ideal.",
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: "Construí relaciones",
            text: "Hacé networking digital, colaborá con otros expertos y construí una comunidad alrededor de tu marca.",
          },
          {
            "@type": "HowToStep",
            position: 5,
            name: "Optimizá para SEO, GEO y AEO",
            text: "Asegurate de aparecer en Google, ChatGPT y featured snippets implementando las mejores prácticas de optimización.",
          },
        ],
      },

      // ============================================
      // PROFESSIONAL SERVICE SCHEMA
      // ============================================
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: "Consultoría de Marca Personal - Anwar Sánchez",
        description:
          "Servicio de consultoría para profesionales que quieren posicionarse como referentes de su industria en Costa Rica.",
        provider: {
          "@id": `${SITE_URL}/#person`,
        },
        areaServed: {
          "@type": "Country",
          name: "Costa Rica",
        },
        serviceType: "Consultoría de Marca Personal",
        offers: {
          "@type": "Offer",
          description: "Consulta estratégica de marca personal",
          availability: "https://schema.org/InStock",
        },
      },
    ],
  };
}

export default function BlogPage() {
  const structuredData = getBlogStructuredData();

  return (
    <>
      <Script
        id="blog-structured-data"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <BlogPageContent />
    </>
  );
}
