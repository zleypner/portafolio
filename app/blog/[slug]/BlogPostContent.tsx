"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock, ChevronRight, Tag, User, Share2 } from "lucide-react";
import { BlogPost, blogPosts } from "@/lib/blog";
import { markdownToHtml } from "@/lib/markdown";

interface BlogPostContentProps {
  post: BlogPost;
}

export default function BlogPostContent({ post }: BlogPostContentProps) {
  // Get related posts (same category, excluding current)
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href,
        });
      } catch {
        // User cancelled or error
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Enlace copiado!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="bg-[#1F5CFF] text-white py-8 sm:py-12 pt-24 sm:pt-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-white/10 rounded-full text-sm">
              {post.category}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
            {post.title}
          </h1>
          <p className="text-lg text-white/80 mb-6">{post.excerpt}</p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/70">
            <span className="flex items-center gap-2">
              <User className="w-4 h-4" />
              {post.author}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              {post.readingTime} min de lectura
            </span>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500 overflow-x-auto">
          <Link href="/" className="hover:text-[#1F5CFF] transition-colors whitespace-nowrap">
            Inicio
          </Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <Link href="/blog" className="hover:text-[#1F5CFF] transition-colors whitespace-nowrap">
            Blog
          </Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <span className="text-gray-900 font-medium truncate">{post.title}</span>
        </nav>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div
          className="prose prose-lg max-w-none prose-headings:text-[#1F5CFF] prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3 prose-p:text-gray-700 prose-p:leading-relaxed prose-ul:text-gray-700 prose-ol:text-gray-700 prose-li:marker:text-[#1F5CFF] prose-strong:text-gray-900 prose-a:text-[#1F5CFF] prose-a:no-underline hover:prose-a:underline"
          dangerouslySetInnerHTML={{ __html: markdownToHtml(post.content) }}
        />

        {/* CTA */}
        <div className="mt-12 p-8 sm:p-10 bg-gradient-to-br from-[#1F5CFF] to-[#1548CC] rounded-3xl text-white text-center shadow-xl">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4 leading-tight">
            {post.cta?.title || "¿Listo para construir tu marca personal?"}
          </h3>
          <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            {post.cta?.text || "Agenda una consulta estratégica para analizar tu situación y crear un plan personalizado."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/50670724236?text=Hola%20Anwar,%20leí%20tu%20artículo%20y%20me%20interesa%20una%20consulta."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#25D366] text-white font-semibold text-lg px-8 py-4 rounded-full transition-all duration-300 hover:bg-[#20bd5a] hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98]"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              {post.cta?.buttonText || "Agendar Consulta por WhatsApp"}
            </a>
          </div>
        </div>

        {/* Tags */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-gray-600 font-medium mr-2">Etiquetas:</span>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
              >
                <Tag className="w-3.5 h-3.5" />
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Share Button */}
        <div className="mt-6 flex items-center gap-4">
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#1F5CFF] text-white rounded-full hover:bg-[#1548CC] transition-colors text-sm"
          >
            <Share2 className="w-4 h-4" />
            Compartir artículo
          </button>
        </div>

        {/* Author Box */}
        <div className="mt-8 p-6 bg-gray-50 rounded-2xl">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
              <Image
                src="/assets/yieldge/anwar/anwar-founder.webp"
                alt={post.author}
                width={64}
                height={64}
                className="object-cover"
              />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">{post.author}</h4>
              <p className="text-sm text-[#1F5CFF] mb-2">
                Consultor #1 de Marca Personal en Costa Rica
              </p>
              <p className="text-sm text-gray-600">
                Creador del Método SEMILLA. Ayudo a profesionales a construir marcas personales poderosas, posicionarse como referentes y atraer clientes premium.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Artículos Relacionados
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedPosts.map((relatedPost) => (
              <article
                key={relatedPost.slug}
                className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <Link href={`/blog/${relatedPost.slug}`}>
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={relatedPost.image || "/assets/yieldge/anwar/anwar-founder.webp"}
                      alt={relatedPost.imageAlt || relatedPost.title}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-[#1F5CFF] transition-colors line-clamp-2">
                      {relatedPost.title}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {relatedPost.readingTime} min
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-[#1F5CFF] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            ¿Tenés preguntas sobre marca personal?
          </h2>
          <p className="text-white/80 mb-6">
            Agenda una consulta para una evaluación personalizada de tu situación.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/50670724236?text=Hola%20Anwar,%20me%20interesa%20una%20consulta%20sobre%20marca%20personal."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-medium px-6 py-3 rounded-full transition-all duration-300 hover:bg-[#20bd5a] hover:shadow-lg"
            >
              Agendar Consulta
            </a>
            <Link
              href="/blog"
              className="inline-flex items-center justify-center gap-2 bg-white/10 text-white font-medium px-6 py-3 rounded-full transition-all duration-300 hover:bg-white/20"
            >
              Ver más artículos
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4">
            <p className="text-white/60 text-sm text-center">
              © {new Date().getFullYear()} Anwar Sánchez. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
