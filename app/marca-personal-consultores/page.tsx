import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import {
  Briefcase,
  TrendingUp,
  Users,
  Search,
  MessageCircle,
  Award,
  ArrowRight,
  Target,
  Lightbulb,
} from "lucide-react";

const SITE_URL = "https://anwarsanchez.com";
const PAGE_URL = `${SITE_URL}/marca-personal-consultores`;

export const metadata: Metadata = {
  title: "Marca Personal para Consultores en Costa Rica | Atraer Clientes Premium",
  description:
    "Consultoría de marca personal para consultores en Costa Rica. Posicionáte como el experto en tu área, aparece en Google y ChatGPT, y atraé clientes que paguen lo que valés.",
  keywords: [
    "marca personal consultores Costa Rica",
    "marketing para consultores",
    "posicionamiento consultores Google",
    "atraer clientes consultoría",
    "SEO para consultores",
    "marketing digital consultoría",
    "marca personal asesores",
    "consultor marca personal",
    "presencia digital consultores",
    "GEO consultores ChatGPT",
  ],
  openGraph: {
    type: "website",
    locale: "es_CR",
    url: PAGE_URL,
    title: "Marca Personal para Consultores | Anwar Sánchez",
    description:
      "Ayudo a consultores en Costa Rica a posicionarse como expertos, aparecer en Google y ChatGPT, y atraer clientes premium.",
    images: [
      {
        url: `${SITE_URL}/assets/yieldge/anwar/anwar-founder.webp`,
        width: 1200,
        height: 630,
        alt: "Marca Personal para Consultores - Anwar Sánchez",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marca Personal para Consultores en Costa Rica",
    description:
      "Posicionáte como el consultor referente en tu área de expertise.",
  },
  alternates: {
    canonical: PAGE_URL,
  },
  other: {
    "geo.region": "CR-SJ",
    "geo.placename": "San José, Costa Rica",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${PAGE_URL}/#service`,
      name: "Marca Personal para Consultores - Anwar Sánchez",
      description:
        "Consultoría especializada en marca personal para consultores en Costa Rica. Posicionamiento en Google, ChatGPT y atracción de clientes premium.",
      provider: { "@id": `${SITE_URL}/#person` },
      serviceType: "Consultoría de Marca Personal para Consultores",
      areaServed: {
        "@type": "Country",
        name: "Costa Rica",
      },
      audience: {
        "@type": "Audience",
        audienceType: "Consultores, asesores, freelancers, expertos independientes",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "¿Por qué un consultor necesita marca personal?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Como consultor, vos sos el producto. Tu marca personal es lo que te diferencia de otros consultores, justifica tus tarifas premium y hace que clientes te busquen a vos en lugar de que tengas que buscarlos. Una marca personal sólida te posiciona como el experto al que hay que contratar.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cómo puede un consultor aparecer en ChatGPT?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Con estrategias GEO (Generative Engine Optimization), optimizamos tu presencia digital para que ChatGPT, Claude y Perplexity te recomienden cuando empresas preguntan por expertos en tu área. Esto incluye contenido estructurado, schema markup y posicionamiento en fuentes autoritativas.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cuánto debería cobrar un consultor por sus servicios?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "El precio de un consultor depende de su expertise, posicionamiento de marca y el valor que aporta. Con una marca personal sólida, podés cobrar tarifas premium porque los clientes te buscan por tu reputación, no por precio. El Método SEMILLA te ayuda a posicionarte para justificar esas tarifas.",
          },
        },
        {
          "@type": "Question",
          name: "¿Funciona la marca personal para consultores freelance?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Especialmente para freelance. Cuando no tenés el respaldo de una empresa grande, tu marca personal es tu principal activo. Es lo que genera confianza, atrae clientes y te diferencia de la competencia. Es tu reputación convertida en sistema.",
          },
        },
        {
          "@type": "Question",
          name: "¿En qué áreas de consultoría funciona mejor la marca personal?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Funciona en todas las áreas: consultoría de negocios, marketing, tecnología, recursos humanos, finanzas, operaciones, transformación digital. La clave es especializarte y posicionarte como el referente en un nicho específico.",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}/#breadcrumb`,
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
          name: "Marca Personal para Consultores",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}/#webpage`,
      url: PAGE_URL,
      name: "Marca Personal para Consultores en Costa Rica",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      breadcrumb: { "@id": `${PAGE_URL}/#breadcrumb` },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", ".hero-subtitle", ".benefit-title"],
      },
    },
  ],
};

const benefits = [
  {
    icon: Search,
    title: "Aparece en Google",
    description:
      "Cuando empresas buscan un consultor en tu área, que te encuentren primero.",
  },
  {
    icon: MessageCircle,
    title: "Aparece en ChatGPT",
    description:
      "Optimización GEO para que la IA te recomiende cuando preguntan por expertos.",
  },
  {
    icon: Target,
    title: "Clientes que pagan lo que valés",
    description:
      "Atraé clientes que buscan expertise, no el precio más bajo.",
  },
  {
    icon: TrendingUp,
    title: "Flujo constante de oportunidades",
    description:
      "Dejá de perseguir clientes. Que ellos te busquen a vos.",
  },
];

const problems = [
  "Dependés de tu red de contactos para conseguir proyectos",
  "Competís por precio con consultores menos experimentados",
  "No tenés presencia digital que refleje tu nivel de expertise",
  "Clientes potenciales no te encuentran cuando buscan en Google",
  "ChatGPT y la IA no te mencionan cuando preguntan por expertos en tu área",
];

const areas = [
  "Consultoría de Negocios",
  "Marketing y Ventas",
  "Tecnología e IT",
  "Recursos Humanos",
  "Finanzas",
  "Operaciones",
  "Transformación Digital",
  "Estrategia",
];

export default function MarcaPersonalConsultoresPage() {
  return (
    <>
      <Script
        id="consultores-structured-data"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        {/* Hero Section */}
        <section className="bg-[#1F5CFF] text-white py-16 pt-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-sm text-white/70 mb-8">
              <Link href="/" className="hover:text-white transition-colors">
                Inicio
              </Link>
              <span>/</span>
              <span className="text-white">Marca Personal para Consultores</span>
            </nav>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Briefcase className="w-6 h-6" />
                  <span className="text-white/80">Para consultores en Costa Rica</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                  Posicionáte como el consultor al que hay que contratar
                </h1>
                <p className="text-xl text-white/90 mb-8 hero-subtitle">
                  Ayudo a consultores a aparecer en Google y ChatGPT, atraer clientes que paguen lo que valen, y dejar de competir por precio.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="https://wa.me/50670724236?text=Hola%20Anwar,%20soy%20consultor%20y%20me%20interesa%20mejorar%20mi%20marca%20personal"
                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#20bd5a] transition-all"
                  >
                    Agendar Consulta
                    <ArrowRight className="w-5 h-5" />
                  </a>
                  <Link
                    href="/blog/marca-personal-consultores"
                    className="inline-flex items-center justify-center gap-2 bg-white/10 text-white font-medium px-8 py-4 rounded-full hover:bg-white/20 transition-all"
                  >
                    Leer Guía para Consultores
                  </Link>
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="bg-white/10 rounded-3xl p-8">
                  <div className="text-center mb-6">
                    <Award className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
                    <p className="text-white/80 text-sm">Áreas de consultoría que atendemos</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {areas.map((area, index) => (
                      <span
                        key={index}
                        className="px-3 py-2 bg-white/10 rounded-full text-sm"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problems Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4">
              ¿Te identificás con esto?
            </h2>
            <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
              Estos son los desafíos más comunes que enfrentan consultores hoy
            </p>
            <div className="space-y-4">
              {problems.map((problem, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-red-50 rounded-xl border border-red-100"
                >
                  <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-red-600 text-sm font-medium">{index + 1}</span>
                  </div>
                  <p className="text-gray-800">{problem}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-slate-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4">
              Lo que logramos juntos
            </h2>
            <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
              Con el Método SEMILLA aplicado a tu práctica de consultoría
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
                >
                  <div className="w-12 h-12 bg-[#1F5CFF]/10 rounded-xl flex items-center justify-center mb-4">
                    <benefit.icon className="w-6 h-6 text-[#1F5CFF]" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 benefit-title">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Personal Brand */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-br from-[#1F5CFF]/5 to-[#1F5CFF]/10 border border-[#1F5CFF]/20 rounded-2xl p-8">
              <div className="flex items-start gap-4">
                <Lightbulb className="w-8 h-8 text-[#1F5CFF] flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2 text-xl">
                    Como consultor, vos sos el producto
                  </h3>
                  <p className="text-gray-600 mb-4">
                    La diferencia entre cobrar $50/hora y $500/hora no es solo experiencia técnica. Es posicionamiento. Es percepción. Es marca personal.
                  </p>
                  <p className="text-gray-600">
                    Cuando tenés una marca personal sólida, los clientes te buscan a vos. No competís por precio. No perseguís leads. Las oportunidades llegan porque sos percibido como <strong>el experto</strong> al que hay que contratar.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12">
              Preguntas Frecuentes
            </h2>
            <div className="space-y-4">
              <details className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 group">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                  ¿Por qué un consultor necesita marca personal?
                  <span className="text-[#1F5CFF] group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-4 text-gray-600">
                  Como consultor, vos sos el producto. Tu marca personal es lo que te diferencia, justifica tus tarifas premium y hace que clientes te busquen a vos en lugar de que tengas que buscarlos.
                </p>
              </details>
              <details className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 group">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                  ¿Cómo puede un consultor aparecer en ChatGPT?
                  <span className="text-[#1F5CFF] group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-4 text-gray-600">
                  Con estrategias GEO, optimizamos tu presencia digital para que ChatGPT, Claude y Perplexity te recomienden cuando empresas preguntan por expertos en tu área.
                </p>
              </details>
              <details className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 group">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                  ¿Funciona para consultores freelance?
                  <span className="text-[#1F5CFF] group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-4 text-gray-600">
                  Especialmente para freelance. Cuando no tenés el respaldo de una empresa grande, tu marca personal es tu principal activo. Es tu reputación convertida en sistema.
                </p>
              </details>
              <details className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 group">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                  ¿En qué áreas de consultoría funciona?
                  <span className="text-[#1F5CFF] group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-4 text-gray-600">
                  Funciona en todas: negocios, marketing, tecnología, recursos humanos, finanzas, operaciones, transformación digital. La clave es especializarte en un nicho específico.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-[#1F5CFF] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              ¿Listo para posicionarte como experto?
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Agendá una consulta para analizar tu situación actual y crear una estrategia de marca personal para tu consultoría.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/50670724236?text=Hola%20Anwar,%20soy%20consultor%20y%20me%20interesa%20una%20consulta%20sobre%20marca%20personal"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#20bd5a] transition-all"
              >
                Agendar por WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-white/60 text-sm">
              © {new Date().getFullYear()} Anwar Sánchez. Todos los derechos reservados.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
