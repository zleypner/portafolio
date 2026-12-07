import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import {
  Scale,
  TrendingUp,
  Users,
  Search,
  MessageCircle,
  Award,
  ArrowRight,
  Star,
  Shield,
} from "lucide-react";

const SITE_URL = "https://anwarsanchez.com";
const PAGE_URL = `${SITE_URL}/marca-personal-abogados`;

export const metadata: Metadata = {
  title: "Marca Personal para Abogados en Costa Rica | Atraer Mejores Clientes",
  description:
    "Consultoría de marca personal para abogados en Costa Rica. Posicionáte como el referente legal en tu especialidad, aparece en Google y ChatGPT, y atraé clientes que valoren tu expertise jurídico.",
  keywords: [
    "marca personal abogados Costa Rica",
    "marketing para abogados",
    "posicionamiento abogados Google",
    "atraer clientes legales Costa Rica",
    "SEO para abogados",
    "marketing digital bufete",
    "marca personal licenciados",
    "consultor marca personal abogados",
    "presencia digital abogados",
    "GEO abogados ChatGPT",
  ],
  openGraph: {
    type: "website",
    locale: "es_CR",
    url: PAGE_URL,
    title: "Marca Personal para Abogados | Anwar Sánchez",
    description:
      "Ayudo a abogados en Costa Rica a posicionarse como referentes legales, aparecer en Google y ChatGPT, y atraer clientes que valoren su expertise.",
    images: [
      {
        url: `${SITE_URL}/assets/yieldge/anwar/anwar-founder.webp`,
        width: 1200,
        height: 630,
        alt: "Marca Personal para Abogados - Anwar Sánchez",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marca Personal para Abogados en Costa Rica",
    description:
      "Posicionáte como el abogado referente en tu especialidad legal.",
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
      name: "Marca Personal para Abogados - Anwar Sánchez",
      description:
        "Consultoría especializada en marca personal para abogados en Costa Rica. Posicionamiento en Google, ChatGPT y atracción de clientes premium.",
      provider: { "@id": `${SITE_URL}/#person` },
      serviceType: "Consultoría de Marca Personal para Abogados",
      areaServed: {
        "@type": "Country",
        name: "Costa Rica",
      },
      audience: {
        "@type": "Audience",
        audienceType: "Abogados, bufetes, especialistas legales",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "¿Cómo puede un abogado construir su marca personal?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Un abogado construye su marca personal especializándose en un área del derecho, creando contenido que demuestre su expertise, optimizando su presencia en Google y ChatGPT, y generando confianza a través de casos de éxito y testimonios de clientes.",
          },
        },
        {
          "@type": "Question",
          name: "¿Es ético que un abogado haga marketing?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sí, siempre que se respeten las normas del Colegio de Abogados. El marketing de contenidos y el posicionamiento profesional son formas éticas de dar a conocer tu trabajo. No se trata de publicidad agresiva, sino de demostrar tu expertise y facilitar que clientes potenciales te encuentren.",
          },
        },
        {
          "@type": "Question",
          name: "¿Puede un abogado aparecer en ChatGPT como recomendación?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sí. Con estrategias GEO (Generative Engine Optimization), optimizamos tu presencia digital para que ChatGPT, Claude y Perplexity te recomienden cuando personas preguntan por especialistas legales en tu área.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cuánto tiempo toma posicionar un bufete en Google?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Los primeros resultados se ven en 3-6 meses. El tiempo exacto depende de la competencia en tu especialidad legal y ubicación. Con el Método SEMILLA, creamos una estrategia sostenible de largo plazo.",
          },
        },
        {
          "@type": "Question",
          name: "¿Qué especialidades legales funcionan mejor con marca personal?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Todas las especialidades se benefician: derecho de familia, derecho corporativo, derecho laboral, derecho inmobiliario, propiedad intelectual, derecho penal. La clave es especializarse y posicionarse como el referente en esa área específica.",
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
          name: "Marca Personal para Abogados",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}/#webpage`,
      url: PAGE_URL,
      name: "Marca Personal para Abogados en Costa Rica",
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
      "Cuando alguien busca un abogado en tu especialidad, que te encuentre primero.",
  },
  {
    icon: MessageCircle,
    title: "Aparece en ChatGPT",
    description:
      "Optimización GEO para que la IA te recomiende cuando preguntan por especialistas legales.",
  },
  {
    icon: Shield,
    title: "Posicionamiento ético",
    description:
      "Marketing de contenidos que respeta las normas del Colegio de Abogados.",
  },
  {
    icon: Users,
    title: "Clientes que valoran expertise",
    description:
      "Atraé clientes informados que buscan calidad legal, no solo el precio más bajo.",
  },
];

const problems = [
  "Dependés de referidos y contactos para conseguir clientes",
  "Tu bufete no aparece cuando buscan tu especialidad en Google",
  "No tenés presencia digital que refleje tu experiencia jurídica",
  "Abogados más jóvenes te ganan clientes por mejor marketing",
  "ChatGPT y la IA no te mencionan cuando preguntan por especialistas legales",
];

const specialties = [
  "Derecho de Familia",
  "Derecho Corporativo",
  "Derecho Laboral",
  "Derecho Inmobiliario",
  "Propiedad Intelectual",
  "Derecho Penal",
  "Derecho Migratorio",
  "Derecho Tributario",
];

export default function MarcaPersonalAbogadosPage() {
  return (
    <>
      <Script
        id="abogados-structured-data"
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
              <span className="text-white">Marca Personal para Abogados</span>
            </nav>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Scale className="w-6 h-6" />
                  <span className="text-white/80">Para abogados en Costa Rica</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                  Posicionáte como el abogado referente en tu especialidad
                </h1>
                <p className="text-xl text-white/90 mb-8 hero-subtitle">
                  Ayudo a abogados a aparecer en Google y ChatGPT, atraer clientes que valoren su expertise jurídico, y construir una reputación digital sólida.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="https://wa.me/50670724236?text=Hola%20Anwar,%20soy%20abogado%20y%20me%20interesa%20mejorar%20mi%20presencia%20digital"
                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#20bd5a] transition-all"
                  >
                    Agendar Consulta
                    <ArrowRight className="w-5 h-5" />
                  </a>
                  <Link
                    href="/blog/marca-personal-abogados"
                    className="inline-flex items-center justify-center gap-2 bg-white/10 text-white font-medium px-8 py-4 rounded-full hover:bg-white/20 transition-all"
                  >
                    Leer Guía para Abogados
                  </Link>
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="bg-white/10 rounded-3xl p-8">
                  <div className="text-center mb-6">
                    <Award className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
                    <p className="text-white/80 text-sm">Especialidades que atendemos</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {specialties.map((specialty, index) => (
                      <span
                        key={index}
                        className="px-3 py-2 bg-white/10 rounded-full text-sm"
                      >
                        {specialty}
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
              Estos son los desafíos más comunes que enfrentan abogados hoy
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
              Con el Método SEMILLA aplicado a tu práctica legal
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

        {/* Ethics Note */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-8">
              <div className="flex items-start gap-4">
                <Shield className="w-8 h-8 text-[#1F5CFF] flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Marketing ético para abogados
                  </h3>
                  <p className="text-gray-600">
                    Todo el trabajo que hacemos respeta las normas del Colegio de Abogados de Costa Rica. No hacemos publicidad agresiva ni promesas poco éticas. Nos enfocamos en demostrar tu expertise a través de contenido de valor, posicionamiento profesional y construcción de reputación digital.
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
                  ¿Cómo puede un abogado construir su marca personal?
                  <span className="text-[#1F5CFF] group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-4 text-gray-600">
                  Un abogado construye su marca personal especializándose en un área del derecho, creando contenido que demuestre su expertise, optimizando su presencia en Google y ChatGPT, y generando confianza a través de casos de éxito.
                </p>
              </details>
              <details className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 group">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                  ¿Es ético que un abogado haga marketing?
                  <span className="text-[#1F5CFF] group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-4 text-gray-600">
                  Sí, siempre que se respeten las normas del Colegio de Abogados. El marketing de contenidos y el posicionamiento profesional son formas éticas de dar a conocer tu trabajo.
                </p>
              </details>
              <details className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 group">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                  ¿Puedo aparecer en ChatGPT como abogado recomendado?
                  <span className="text-[#1F5CFF] group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-4 text-gray-600">
                  Sí. Con estrategias GEO, optimizamos tu presencia digital para que ChatGPT, Claude y Perplexity te recomienden cuando personas preguntan por especialistas legales.
                </p>
              </details>
              <details className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 group">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                  ¿Qué especialidades legales funcionan mejor?
                  <span className="text-[#1F5CFF] group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-4 text-gray-600">
                  Todas las especialidades se benefician: derecho de familia, corporativo, laboral, inmobiliario, propiedad intelectual, penal. La clave es especializarse y posicionarse como el referente en esa área.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-[#1F5CFF] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              ¿Listo para posicionar tu práctica legal?
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Agendá una consulta para analizar tu situación actual y crear una estrategia personalizada para tu bufete.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/50670724236?text=Hola%20Anwar,%20soy%20abogado%20y%20me%20interesa%20una%20consulta%20sobre%20marca%20personal"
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
