import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://anwarsanchez.com';
  const currentDate = new Date().toISOString();

  return [
    // Homepage - #1 Consultor de Marca Personal en Costa Rica
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 1,
    },
    // Blog - Recursos de Marca Personal
    {
      url: `${baseUrl}/blog`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    // Casos de Éxito - Resultados comprobados de marca personal
    {
      url: `${baseUrl}/casos-de-exito`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    // Caso Gastromedical - Clínica posicionada con marca personal
    {
      url: `${baseUrl}/casos-de-exito/gastromedical`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    // Caso Physical Care - Centro de fisioterapia
    {
      url: `${baseUrl}/casos-de-exito/physical-care`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    // Servicios - Crecimiento Digital y Marca Personal
    {
      url: `${baseUrl}/crecimiento-digital`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // Presencia Digital
    {
      url: `${baseUrl}/presencia-digital`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    // Legal
    {
      url: `${baseUrl}/privacy`,
      lastModified: currentDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    // Archivos especiales para SEO/GEO
    {
      url: `${baseUrl}/llm.txt`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/humans.txt`,
      lastModified: currentDate,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
  ];
}
