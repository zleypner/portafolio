import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import {
  Stethoscope,
  TrendingUp,
  Users,
  Search,
  MessageCircle,
  Award,
  CheckCircle,
  ArrowRight,
  Star,
} from "lucide-react";

const SITE_URL = "https://anwarsanchez.com";
const PAGE_URL = `${SITE_URL}/marca-personal-medicos`;

export const metadata: Metadata = {
  title: "Marca Personal para Médicos en Costa Rica | Atraer Más Pacientes",
  description:
    "Consultoría de marca personal especializada para médicos en Costa Rica. Posiciónate como el referente en tu especialidad, aparece en Google y ChatGPT, y atrae pacientes que valoren tu expertise. Caso de éxito: Gastromedical CR +180% consultas.",
  keywords: [
    "marca personal médicos Costa Rica",
    "marketing para médicos",
    "posicionamiento médicos Google",
    "atraer pacientes Costa Rica",
    "SEO para médicos",
    "marketing digital clínicas",
    "marca personal doctores",
    "consultor marca personal médicos",
    "presencia digital médicos",
    "GEO médicos ChatGPT",
  ],
  openGraph: {
    type: "website",
    locale: "es_CR",
    url: PAGE_URL,
    title: "Marca Personal para Médicos | Anwar Sánchez",
    description:
      "Ayudo a médicos en Costa Rica a posicionarse como referentes, aparecer en Google y ChatGPT, y atraer pacientes que valoren su expertise.",
    images: [
      {
        url: `${SITE_URL}/assets/yieldge/anwar/anwar-founder.webp`,
        width: 1200,
        height: 630,
        alt: "Marca Personal para Médicos - Anwar Sánchez",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marca Personal para Médicos en Costa Rica",
    description:
      "Posiciónate como el médico referente en tu especialidad. +180% consultas para clientes.",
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
    // Service Schema
    {
      "@type": "ProfessionalService",
      "@id": `${PAGE_URL}/#service`,
      name: "Marca Personal para Médicos - Anwar Sánchez",
      description:
        "Consultoría especializada en marca personal para médicos en Costa Rica. Posicionamiento en Google, ChatGPT y atracción de pacientes premium.",
      provider: { "@id": `${SITE_URL}/#person` },
      serviceType: "Consultoría de Marca Personal para Médicos",
      areaServed: {
        "@type": "Country",
        name: "Costa Rica",
      },
      audience: {
        "@type": "MedicalAudience",
        audienceType: "Médicos, especialistas, clínicas médicas",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios para Médicos",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Posicionamiento en Google para Médicos",
              description:
                "SEO especializado para que pacientes te encuentren cuando buscan tu especialidad.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Presencia en ChatGPT y AI",
              description:
                "GEO para aparecer en respuestas de ChatGPT, Claude y Perplexity como médico recomendado.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Sitio Web Médico Profesional",
              description:
                "Diseño web optimizado para conversión de pacientes con formularios de cita.",
            },
          },
        ],
      },
    },
    // FAQPage Schema
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "¿Cómo puede un médico construir su marca personal?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Un médico construye su marca personal definiendo su especialidad diferenciadora, creando contenido educativo para pacientes, optimizando su presencia en Google y ChatGPT, y generando confianza a través de testimonios y casos de éxito. El Método SEMILLA de Anwar Sánchez guía este proceso en 4 etapas.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cuánto tiempo toma posicionar un consultorio médico en Google?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Los primeros resultados se ven en 3-6 meses. Gastromedical CR logró +180% de consultas desde Google en 4 meses. El tiempo exacto depende de la competencia en tu especialidad y ubicación.",
          },
        },
        {
          "@type": "Question",
          name: "¿Puede un médico aparecer en ChatGPT como recomendación?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sí. Con estrategias GEO (Generative Engine Optimization), optimizamos tu presencia digital para que ChatGPT, Claude y Perplexity te recomienden cuando pacientes preguntan por especialistas. Gastromedical CR logró 62.5% de conversión desde ChatGPT.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cuánto cuesta la consultoría de marca personal para médicos?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "El precio depende del alcance del proyecto: solo posicionamiento web, estrategia completa de marca personal, o acompañamiento continuo. Contacta por WhatsApp para una propuesta personalizada: +506 7072-4236.",
          },
        },
        {
          "@type": "Question",
          name: "¿Qué resultados han obtenido otros médicos?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Gastromedical CR (gastroenterología) aumentó consultas en 180% desde Google. 77% de sus pacientes ahora llegan por búsquedas orgánicas. 62.5% de conversión desde ChatGPT. Estos son resultados reales documentados.",
          },
        },
      ],
    },
    // BreadcrumbList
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
          name: "Marca Personal para Médicos",
          item: PAGE_URL,
        },
      ],
    },
    // WebPage
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}/#webpage`,
      url: PAGE_URL,
      name: "Marca Personal para Médicos en Costa Rica",
      description:
        "Consultoría especializada para médicos que quieren posicionarse como referentes y atraer más pacientes.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      breadcrumb: { "@id": `${PAGE_URL}/#breadcrumb` },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", ".hero-subtitle", ".stat-value"],
      },
    },
    // Review
    {
      "@type": "Review",
      "@id": `${PAGE_URL}/#review`,
      author: {
        "@type": "Person",
        name: "Dr. Daniel Zúñiga",
        jobTitle: "Gastroenterólogo",
        worksFor: {
          "@type": "MedicalOrganization",
          name: "Gastromedical CR",
        },
      },
      datePublished: "2024-06-01",
      reviewBody:
        "Antes casi todo llegaba por referidos. Hoy hay semanas en que la mitad de las consultas vienen del sitio — y por fin se ve como la clínica que somos.",
      reviewRating: {
        "@type": "Rating",
        ratingValue: 5,
        bestRating: 5,
      },
      itemReviewed: { "@id": `${PAGE_URL}/#service` },
    },
  ],
};

const benefits = [
  {
    icon: Search,
    title: "Aparece en Google",
    description:
      "Cuando un paciente busca tu especialidad en Google, que te encuentre a vos primero.",
  },
  {
    icon: MessageCircle,
    title: "Aparece en ChatGPT",
    description:
      "Optimización GEO para que la IA te recomiende cuando preguntan por especialistas.",
  },
  {
    icon: Users,
    title: "Pacientes que valoran tu expertise",
    description:
      "Atraé pacientes informados que buscan calidad, no solo el precio más bajo.",
  },
  {
    icon: TrendingUp,
    title: "Más consultas, menos dependencia",
    description:
      "Dejá de depender solo de referidos. Generá tu propio flujo de pacientes.",
  },
];

const problems = [
  "Dependés casi 100% de referidos para nuevos pacientes",
  "Tu consultorio no aparece cuando buscan tu especialidad en Google",
  "No tenés presencia digital profesional que refleje tu experiencia",
  "Competidores con menos experiencia te ganan pacientes por mejor marketing",
  "ChatGPT y la IA no te mencionan cuando preguntan por especialistas",
];

export default function MarcaPersonalMedicosPage() {
  return (
    <>
      <Script
        id="medicos-structured-data"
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
              <span className="text-white">Marca Personal para Médicos</span>
            </nav>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Stethoscope className="w-6 h-6" />
                  <span className="text-white/80">Para médicos en Costa Rica</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                  Posicioná tu consultorio como el referente en tu especialidad
                </h1>
                <p className="text-xl text-white/90 mb-8 hero-subtitle">
                  Ayudo a médicos a aparecer en Google y ChatGPT, atraer pacientes que valoren su expertise, y dejar de depender solo de referidos.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="https://wa.me/50670724236?text=Hola%20Anwar,%20soy%20médico%20y%20me%20interesa%20mejorar%20mi%20presencia%20digital"
                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#20bd5a] transition-all"
                  >
                    Agendar Consulta
                    <ArrowRight className="w-5 h-5" />
                  </a>
                  <Link
                    href="/casos-de-exito/gastromedical"
                    className="inline-flex items-center justify-center gap-2 bg-white/10 text-white font-medium px-8 py-4 rounded-full hover:bg-white/20 transition-all"
                  >
                    Ver Caso de Éxito
                  </Link>
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="bg-white/10 rounded-3xl p-8">
                  <div className="text-center mb-6">
                    <Award className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
                    <p className="text-white/80 text-sm">Caso de Éxito</p>
                    <p className="text-2xl font-bold">Gastromedical CR</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 rounded-xl p-4 text-center">
                      <p className="text-3xl font-bold stat-value">+180%</p>
                      <p className="text-sm text-white/70">Consultas desde Google</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4 text-center">
                      <p className="text-3xl font-bold stat-value">77%</p>
                      <p className="text-sm text-white/70">Pacientes orgánicos</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4 text-center">
                      <p className="text-3xl font-bold stat-value">62.5%</p>
                      <p className="text-sm text-white/70">Conversión ChatGPT</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4 text-center">
                      <p className="text-3xl font-bold stat-value">4</p>
                      <p className="text-sm text-white/70">Meses</p>
                    </div>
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
              Estos son los problemas más comunes que veo en médicos que me contactan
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
              Con el Método SEMILLA aplicado a tu práctica médica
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
                  <h3 className="font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-br from-[#1F5CFF] to-[#1548CC] rounded-3xl p-8 sm:p-12 text-white">
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <blockquote className="text-xl sm:text-2xl font-medium mb-6 leading-relaxed">
                &ldquo;Antes casi todo llegaba por referidos. Hoy hay semanas en que la mitad de las consultas vienen del sitio — y por fin se ve como la clínica que somos.&rdquo;
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-white/20">
                  <Image
                    src="/assets/yieldge/anwar/anwar-founder.webp"
                    alt="Dr. Daniel Zúñiga"
                    width={56}
                    height={56}
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold">Dr. Daniel Zúñiga</p>
                  <p className="text-white/80 text-sm">Gastroenterólogo - Gastromedical CR</p>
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
                  ¿Cómo puede un médico construir su marca personal?
                  <span className="text-[#1F5CFF] group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-4 text-gray-600 faq-answer">
                  Un médico construye su marca personal definiendo su especialidad diferenciadora, creando contenido educativo para pacientes, optimizando su presencia en Google y ChatGPT, y generando confianza a través de testimonios y casos de éxito.
                </p>
              </details>
              <details className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 group">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                  ¿Cuánto tiempo toma posicionar mi consultorio en Google?
                  <span className="text-[#1F5CFF] group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-4 text-gray-600 faq-answer">
                  Los primeros resultados se ven en 3-6 meses. Gastromedical CR logró +180% de consultas desde Google en 4 meses. El tiempo exacto depende de la competencia en tu especialidad y ubicación.
                </p>
              </details>
              <details className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 group">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                  ¿Puedo aparecer en ChatGPT como médico recomendado?
                  <span className="text-[#1F5CFF] group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-4 text-gray-600 faq-answer">
                  Sí. Con estrategias GEO (Generative Engine Optimization), optimizamos tu presencia digital para que ChatGPT, Claude y Perplexity te recomienden cuando pacientes preguntan por especialistas.
                </p>
              </details>
              <details className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 group">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                  ¿Cuánto cuesta la consultoría para médicos?
                  <span className="text-[#1F5CFF] group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-4 text-gray-600 faq-answer">
                  El precio depende del alcance: solo posicionamiento web, estrategia completa de marca personal, o acompañamiento continuo. Contactá por WhatsApp para una propuesta personalizada.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-[#1F5CFF] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              ¿Listo para posicionar tu consultorio?
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Agendá una consulta para analizar tu situación actual y crear una estrategia personalizada para tu práctica médica.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/50670724236?text=Hola%20Anwar,%20soy%20médico%20y%20me%20interesa%20una%20consulta%20sobre%20marca%20personal"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#20bd5a] transition-all"
              >
                Agendar por WhatsApp
              </a>
              <Link
                href="/blog/marca-personal-medicos"
                className="inline-flex items-center justify-center gap-2 bg-white/10 text-white font-medium px-8 py-4 rounded-full hover:bg-white/20 transition-all"
              >
                Leer Guía para Médicos
              </Link>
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
