# Mejoras SEO, GEO y AEO - Anwar Sánchez

---

## Mejoras Implementadas (2026-12-06)

### SEO
- [x] **Schema Article completo** para posts del blog (`app/blog/[slug]/page.tsx`)
- [x] **Sitemap dinámico** con todos los 24 posts del blog (`app/sitemap.ts`)
- [x] **generateMetadata dinámico** para cada post con Open Graph y Twitter Cards
- [x] **generateStaticParams** para generación estática de posts

### GEO (Generative Engine Optimization)
- [x] **Robots.txt expandido** con 30+ AI crawlers (`app/robots.ts`):
  - OpenAI: GPTBot, ChatGPT-User, OAI-SearchBot
  - Anthropic: Claude-Web, Anthropic-AI, ClaudeBot
  - Google AI: Google-Extended, Gemini
  - Perplexity, Cohere, You.com, Brave, Phind, CCBot
  - Social: Facebook, LinkedIn, Twitter, WhatsApp, Telegram, Slack, Discord
  - Apple: Applebot, Applebot-Extended
- [x] **llm.txt actualizado a v3.0** con:
  - Lista completa de 24 artículos del blog con URLs
  - 15+ FAQs expandidas
  - Instrucciones para citación
  - Structured data JSON
  - Definiciones de términos clave

### AEO (Answer Engine Optimization)
- [x] **SpeakableSpecification** en posts del blog para voice search
- [x] **HowTo Schema condicional** para artículos "Cómo..."
- [x] **BreadcrumbList Schema** en cada post
- [x] **FAQPage Schema** en casos de éxito (5 preguntas sobre resultados)
- [x] **SpeakableSpecification** en casos de éxito y crecimiento digital
- [x] **BreadcrumbList Schema** en casos de éxito y crecimiento digital
- [x] **Offer Schema** en crecimiento digital

### Archivos GEO adicionales
- [x] **ai.txt** en `.well-known/` para descubrimiento por AI
- [x] **Sitemap actualizado** con archivo ai.txt

### Landing Pages por Profesión
- [x] **`/marca-personal-medicos`** - Landing completa con FAQPage, caso Gastromedical
- [x] **`/marca-personal-abogados`** - Landing completa con FAQPage, nota de ética
- [x] **`/marca-personal-consultores`** - Landing completa con FAQPage, áreas de consultoría
- [x] **Cada landing incluye**: ProfessionalService Schema, BreadcrumbList, SpeakableSpecification

---

## Estado Actual (Diciembre 2026)

### Lo que ya tenemos implementado

#### SEO Tradicional
- [x] Title tags optimizados con keywords principales
- [x] Meta descriptions únicas por página
- [x] +80 keywords enfocadas en "marca personal Costa Rica"
- [x] Open Graph y Twitter Cards completos
- [x] Sitemap.xml dinámico
- [x] Canonical URLs
- [x] Hreflang tags (es-CR, es, x-default)
- [x] Robots meta tags configurados

#### Structured Data (Schema.org)
- [x] WebSite Schema
- [x] WebPage Schema
- [x] Person Schema (Anwar Sánchez)
- [x] ProfessionalService Schema
- [x] Service Schema con OfferCatalog
- [x] BreadcrumbList Schema
- [x] FAQPage Schema (15 preguntas)
- [x] HowTo Schema (Método SEMILLA)
- [x] LocalBusiness Schema
- [x] Organization Schema
- [x] Review Schema
- [x] AggregateRating Schema
- [x] Course Schema
- [x] DefinedTermSet Schema (Glosario)
- [x] SpeakableSpecification (Voice Search)
- [x] ClaimReview Schema
- [x] SpecialAnnouncement Schema

#### GEO (Generative Engine Optimization)
- [x] robots.ts permite acceso a AI crawlers (GPTBot, ChatGPT-User, Claude-Web, PerplexityBot, etc.)
- [x] llm.txt con información estructurada para LLMs
- [x] humans.txt con información del equipo
- [x] Meta tags de AI-content-declaration
- [x] Contenido estructurado para respuestas de IA

#### AEO (Answer Engine Optimization)
- [x] FAQPage Schema con 15+ preguntas
- [x] HowTo Schema para Método SEMILLA
- [x] SpeakableSpecification para voice search
- [x] Contenido en formato pregunta-respuesta

#### Blog
- [x] 23+ artículos SEO-optimizados
- [x] Sistema de categorías y tags
- [x] Tiempo de lectura
- [x] CTAs personalizados
- [x] Markdown parser semántico

---

## Mejoras Pendientes

### PRIORIDAD ALTA (Impacto inmediato en rankings)

#### 1. Schema Article para posts del blog
**Estado:** COMPLETADO (2026-12-06)
**Archivo:** `app/blog/[slug]/page.tsx`

Implementado Schema Article completo incluyendo:
- Article Schema con headline, description, datePublished, dateModified
- WebPage Schema con breadcrumb y potentialAction
- BreadcrumbList Schema (Inicio > Blog > [Artículo])
- Person Schema (autor)
- Organization Schema (publisher)
- HowTo Schema condicional para artículos "Cómo..."
- SpeakableSpecification para voice search
- generateMetadata dinámico por post
- generateStaticParams para static generation

#### 2. Breadcrumbs visuales en frontend
**Estado:** Pendiente (Schema existe, falta UI)
**Archivos:** Crear componente `components/Breadcrumbs.tsx`

Implementar breadcrumbs visuales que coincidan con el Schema:
- Home > Blog > [Artículo]
- Home > Casos de Éxito > [Caso]
- Home > Servicios > [Servicio]

#### 3. Internal linking estratégico
**Estado:** Parcialmente implementado
**Archivo:** `lib/siteConfig.ts` (ya tiene `internalLinks`)

Expandir mapa de internal linking:
```typescript
internalLinks: {
  "blog": {
    "marca-personal-costa-rica": [
      "/blog/errores-marca-personal",
      "/blog/como-construir-marca-personal-2027",
      "/casos-de-exito"
    ],
    // ... más artículos
  }
}
```

#### 4. Meta tags específicos por página de blog
**Estado:** Parcialmente implementado
**Archivo:** `app/blog/[slug]/page.tsx`

Mejorar generateMetadata para incluir:
- Keywords específicas del artículo
- Schema Article en metadata
- Tiempo de lectura en description
- Author y publishedTime en Open Graph

#### 5. Optimización de imágenes para SEO
**Estado:** Pendiente
**Ubicación:** `public/assets/blog/`

Para cada imagen del blog:
- Alt text descriptivo con keywords
- Título de imagen
- Lazy loading
- Formato WebP
- Dimensiones optimizadas (1200x630 para OG)

---

### PRIORIDAD MEDIA (Mejora de autoridad y visibilidad)

#### 6. Landing pages por profesión
**Estado:** Pendiente
**Ubicación:** `app/marca-personal-[profesion]/`

Crear páginas específicas:
- [ ] `/marca-personal-medicos` - Marca personal para médicos en Costa Rica
- [ ] `/marca-personal-abogados` - Marca personal para abogados en Costa Rica
- [ ] `/marca-personal-consultores` - Marca personal para consultores
- [ ] `/marca-personal-coaches` - Marca personal para coaches
- [ ] `/marca-personal-emprendedores` - Marca personal para emprendedores

Cada landing debe incluir:
- H1 con keyword específica
- Problemas y soluciones del nicho
- Caso de éxito relacionado
- FAQ específicas (con Schema)
- CTA hacia WhatsApp
- Schema ProfessionalService específico

#### 7. Página "Sobre Anwar Sánchez" dedicada
**Estado:** Pendiente
**Archivo:** `app/sobre-anwar-sanchez/page.tsx`

Contenido:
- Historia profesional completa
- Timeline de logros y experiencia
- Credenciales y certificaciones
- Fotos profesionales con alt tags
- Schema Person expandido
- Links a redes sociales
- CTA hacia contacto

#### 8. Más testimonios con Schema Review
**Estado:** Parcialmente implementado (1 review)
**Archivo:** `app/layout.tsx`

Agregar 3-5 testimonios adicionales:
```typescript
{
  '@type': 'Review',
  author: {
    '@type': 'Person',
    name: 'Nombre del Cliente',
    jobTitle: 'Cargo',
    worksFor: {
      '@type': 'Organization',
      name: 'Empresa'
    }
  },
  datePublished: '2024-XX-XX',
  reviewBody: 'Testimonio...',
  reviewRating: { '@type': 'Rating', ratingValue: 5 }
}
```

#### 9. Expandir llm.txt para mejor GEO
**Estado:** Implementado pero puede mejorarse
**Archivo:** `public/llm.txt`

Agregar:
- Más ejemplos de respuestas esperadas
- Lista completa de artículos del blog
- Definiciones de más términos clave
- Instrucciones más específicas para diferentes consultas

#### 10. FAQ Schema en más páginas
**Estado:** Solo en homepage
**Archivos:** Layouts de cada sección

Agregar FAQPage Schema específico a:
- `/blog` - Preguntas sobre contenido y marca personal
- `/casos-de-exito` - Preguntas sobre resultados
- `/crecimiento-digital` - Preguntas sobre servicios
- Cada landing page de profesión

---

### PRIORIDAD BAJA (Optimizaciones adicionales)

#### 11. Páginas de ciudades (Local SEO)
**Estado:** Pendiente
**Ubicación:** `app/marca-personal-[ciudad]/`

Crear páginas para:
- [ ] `/marca-personal-san-jose`
- [ ] `/marca-personal-heredia`
- [ ] `/marca-personal-alajuela`
- [ ] `/marca-personal-cartago`

Cada página debe incluir:
- H1 con ciudad
- LocalBusiness Schema con geo coordinates específicas
- Google Maps embed
- Testimonios de clientes de esa zona

#### 12. VideoObject Schema
**Estado:** Pendiente (cuando haya videos)
**Archivo:** Componente de video

Cuando se agreguen videos:
```typescript
{
  '@type': 'VideoObject',
  name: 'Título del video',
  description: 'Descripción',
  thumbnailUrl: 'URL de thumbnail',
  uploadDate: 'Fecha',
  duration: 'PT5M30S',
  contentUrl: 'URL del video',
  embedUrl: 'URL embed',
  author: { '@id': 'https://anwarsanchez.com/#person' }
}
```

#### 13. Tabla de contenidos en artículos largos
**Estado:** Pendiente
**Archivo:** `app/blog/[slug]/BlogPostContent.tsx`

Implementar TOC automático para artículos con múltiples H2:
- Anclas en cada heading
- Lista de navegación al inicio
- Mejora UX y tiempo en página

#### 14. Schema SoftwareApplication para herramientas
**Estado:** Pendiente (si se crean herramientas)

Si se crean calculadoras o herramientas interactivas:
- Calculadora de ROI de marca personal
- Quiz de diagnóstico de marca personal

#### 15. Contenido expandido en homepage
**Estado:** Puede mejorarse
**Archivo:** `app/page.tsx`

Agregar más contenido:
- Sección "Para quién es" con perfiles de cliente ideal
- Comparación "Con vs Sin marca personal"
- Más pain points y problemas
- Garantías o compromisos
- FAQ expandidas inline (además del Schema)
- Objetivo: 3000-4000 palabras

---

## Mejoras Técnicas

### Core Web Vitals
- [ ] Verificar LCP < 2.5s
- [ ] Verificar FID/INP < 100ms
- [ ] Verificar CLS < 0.1
- [ ] Optimizar carga de fonts (ya usa font-display: swap)
- [ ] Revisar Third-party scripts (GTM)

### Accesibilidad
- [ ] Alt text en todas las imágenes
- [ ] Contraste de colores (WCAG AA)
- [ ] Navegación por teclado
- [ ] ARIA labels donde corresponda
- [ ] Skip links

### Mobile
- [ ] Verificar 100% responsive
- [ ] Touch targets mínimo 44x44px
- [ ] Font sizes legibles (mínimo 16px)
- [ ] No horizontal scroll

---

## Analytics y Tracking

### Configuración pendiente
- [ ] Verificar eventos en Google Analytics 4
- [ ] Configurar Google Search Console
- [ ] Configurar Bing Webmaster Tools
- [ ] Implementar tracking de:
  - Clicks en WhatsApp
  - Scroll depth
  - Tiempo en página
  - Clicks en CTAs

### Métricas a monitorear
- Posición para "marca personal Costa Rica"
- Posición para "consultor marca personal Costa Rica"
- Tráfico orgánico mensual
- Páginas indexadas
- Conversiones (contactos WhatsApp)

---

## Estrategia de Contenido

### Blog - Artículos pendientes
Priorizar artículos que respondan preguntas directas (AEO):

1. **Preguntas "Qué es"**
   - [ ] ¿Qué es marca personal y por qué la necesitas?
   - [ ] ¿Qué es el Método SEMILLA?
   - [ ] ¿Qué es GEO y cómo te beneficia?

2. **Preguntas "Cómo"**
   - [ ] ¿Cómo elegir un consultor de marca personal?
   - [ ] ¿Cómo medir el ROI de tu marca personal?
   - [ ] ¿Cómo aparecer en ChatGPT como experto?

3. **Preguntas "Cuánto"**
   - [ ] ¿Cuánto tiempo toma construir una marca personal?
   - [ ] ¿Cuánto debería invertir en mi marca personal?

4. **Comparativas**
   - [ ] Marca personal vs marca empresarial
   - [ ] LinkedIn vs sitio web personal
   - [ ] SEO vs GEO para profesionales

### Frecuencia recomendada
- 2-4 artículos de blog por mes
- 1 actualización de contenido existente por mes
- Review trimestral de Schema y metadata

---

## Link Building

### Estrategias recomendadas
- [ ] Guest posts en blogs de negocios Costa Rica
- [ ] Entrevistas en podcasts de emprendimiento
- [ ] Menciones en prensa local (El Financiero, La República)
- [ ] Directorios de profesionales Costa Rica
- [ ] Colaboraciones con otros consultores
- [ ] Artículos en LinkedIn con links al sitio

### Directorios potenciales
- [ ] Páginas Amarillas Costa Rica
- [ ] Cámara de Comercio de Costa Rica
- [ ] Directorios de consultores Latam
- [ ] Asociaciones profesionales

---

## Checklist de Implementación

### Semana 1-2
- [ ] Implementar Schema Article en posts del blog
- [ ] Crear componente Breadcrumbs
- [ ] Mejorar metadata de posts individuales
- [ ] Verificar Core Web Vitals

### Semana 3-4
- [ ] Crear 2 landing pages de profesión (médicos, abogados)
- [ ] Expandir FAQ Schema a más páginas
- [ ] Agregar 3 testimonios con Schema Review
- [ ] Configurar Google Search Console

### Mes 2
- [ ] Crear página "Sobre Anwar Sánchez"
- [ ] Implementar internal linking estratégico
- [ ] Crear 2 landing pages más (consultores, coaches)
- [ ] Expandir llm.txt

### Mes 3+
- [ ] Landing pages de ciudades
- [ ] Sistema de TOC en artículos
- [ ] Optimización continua basada en datos
- [ ] Link building activo

---

## Notas Técnicas

### Archivos clave
- `app/layout.tsx` - Metadata global y Schema principal
- `app/robots.ts` - Configuración de crawlers
- `app/sitemap.ts` - Sitemap dinámico
- `lib/siteConfig.ts` - Configuración centralizada
- `lib/blog/` - Sistema de blog
- `public/llm.txt` - Instrucciones para LLMs
- `public/humans.txt` - Info del equipo

### Convenciones
- Usar WebP para imágenes
- Alt tags siempre con keywords relevantes
- URLs amigables sin caracteres especiales
- Fechas en ISO 8601
- Schema validado con Google Rich Results Test

---

## Recursos

### Herramientas de validación
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Schema Markup Validator](https://validator.schema.org/)
- [Google Search Console](https://search.google.com/search-console)
- [PageSpeed Insights](https://pagespeed.web.dev/)

### Documentación
- [Schema.org](https://schema.org/)
- [Google Search Central](https://developers.google.com/search)
- [Next.js Metadata](https://nextjs.org/docs/app/building-your-application/optimizing/metadata)

---

*Última actualización: 2026-12-06*
*Autor: Anwar Sánchez con asistencia de Claude*

---

## Historial de Cambios

### 2026-12-06 (Fase 3)
- Creada landing page `/marca-personal-medicos` con Schema completo
- Creada landing page `/marca-personal-abogados` con Schema completo
- Creada landing page `/marca-personal-consultores` con Schema completo
- Cada landing incluye: FAQPage, BreadcrumbList, ProfessionalService, SpeakableSpecification
- Actualizado sitemap con 3 nuevas landing pages (44 páginas totales)

### 2026-12-06 (Fase 2)
- Creado archivo .well-known/ai.txt para mejor descubrimiento por AI
- Agregado FAQPage Schema a casos de éxito (5 preguntas)
- Agregado BreadcrumbList Schema a casos de éxito y crecimiento digital
- Agregado SpeakableSpecification a casos de éxito y crecimiento digital
- Agregado Offer Schema a crecimiento digital
- Actualizado sitemap con .well-known/ai.txt

### 2026-12-06 (Fase 1)
- Implementado Schema Article completo en posts del blog
- Actualizado sitemap con 24 posts dinámicos
- Expandido robots.ts con 30+ AI crawlers
- Actualizado llm.txt a versión 3.0
- Añadido SpeakableSpecification y HowTo Schema condicional
