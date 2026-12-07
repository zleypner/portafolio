import { MetadataRoute } from 'next';

/**
 * Robots.txt configuration optimized for SEO, GEO, and AEO
 *
 * SEO: Traditional search engine optimization
 * GEO: Generative Engine Optimization (AI search engines like ChatGPT, Claude, Perplexity)
 * AEO: Answer Engine Optimization (Featured snippets, voice search, People Also Ask)
 *
 * This configuration explicitly allows access to AI crawlers to maximize
 * visibility in generative AI responses and AI-powered search.
 */
export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://anwarsanchez.com';

  return {
    rules: [
      // ============================================
      // DEFAULT CRAWLER RULES
      // ============================================
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/', '/private/', '/.env'],
      },

      // ============================================
      // TRADITIONAL SEARCH ENGINES - Full access
      // ============================================
      {
        userAgent: 'Googlebot',
        allow: '/',
      },
      {
        userAgent: 'Googlebot-Image',
        allow: '/',
      },
      {
        userAgent: 'Googlebot-Video',
        allow: '/',
      },
      {
        userAgent: 'Googlebot-News',
        allow: '/',
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
      },
      {
        userAgent: 'Slurp', // Yahoo
        allow: '/',
      },
      {
        userAgent: 'DuckDuckBot',
        allow: '/',
      },
      {
        userAgent: 'Baiduspider',
        allow: '/',
      },
      {
        userAgent: 'YandexBot',
        allow: '/',
      },

      // ============================================
      // AI CRAWLERS - GEO (Generative Engine Optimization)
      // These crawlers power AI assistants and search engines
      // ============================================

      // OpenAI
      {
        userAgent: 'GPTBot',
        allow: '/',
      },
      {
        userAgent: 'ChatGPT-User',
        allow: '/',
      },
      {
        userAgent: 'OAI-SearchBot',
        allow: '/',
      },

      // Anthropic (Claude)
      {
        userAgent: 'Claude-Web',
        allow: '/',
      },
      {
        userAgent: 'Anthropic-AI',
        allow: '/',
      },
      {
        userAgent: 'ClaudeBot',
        allow: '/',
      },

      // Perplexity
      {
        userAgent: 'PerplexityBot',
        allow: '/',
      },

      // Google AI (Gemini, Bard)
      {
        userAgent: 'Google-Extended',
        allow: '/',
      },
      {
        userAgent: 'Gemini',
        allow: '/',
      },

      // Microsoft Copilot / Bing AI
      {
        userAgent: 'Copilot',
        allow: '/',
      },

      // Cohere
      {
        userAgent: 'Cohere-ai',
        allow: '/',
      },
      {
        userAgent: 'cohere-ai',
        allow: '/',
      },

      // You.com
      {
        userAgent: 'YouBot',
        allow: '/',
      },

      // Common Crawl (used by many AI training datasets)
      {
        userAgent: 'CCBot',
        allow: '/',
      },

      // TikTok / ByteDance
      {
        userAgent: 'Bytespider',
        allow: '/',
      },

      // Brave Search
      {
        userAgent: 'Brave',
        allow: '/',
      },

      // Neeva AI
      {
        userAgent: 'NeevaBot',
        allow: '/',
      },

      // Phind (AI code search)
      {
        userAgent: 'Phind',
        allow: '/',
      },

      // ============================================
      // SOCIAL MEDIA BOTS - For link previews
      // ============================================
      {
        userAgent: 'FacebookBot',
        allow: '/',
      },
      {
        userAgent: 'FacebookExternalHit',
        allow: '/',
      },
      {
        userAgent: 'meta-externalagent',
        allow: '/',
      },
      {
        userAgent: 'LinkedInBot',
        allow: '/',
      },
      {
        userAgent: 'Twitterbot',
        allow: '/',
      },
      {
        userAgent: 'WhatsApp',
        allow: '/',
      },
      {
        userAgent: 'TelegramBot',
        allow: '/',
      },
      {
        userAgent: 'Slackbot',
        allow: '/',
      },
      {
        userAgent: 'Discordbot',
        allow: '/',
      },

      // ============================================
      // APPLE - For Siri, Spotlight, Safari
      // ============================================
      {
        userAgent: 'Applebot',
        allow: '/',
      },
      {
        userAgent: 'Applebot-Extended',
        allow: '/',
      },

      // ============================================
      // SEO TOOLS - For analysis
      // ============================================
      {
        userAgent: 'AhrefsBot',
        allow: '/',
      },
      {
        userAgent: 'SemrushBot',
        allow: '/',
      },
      {
        userAgent: 'MJ12bot',
        allow: '/',
      },
    ],

    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
