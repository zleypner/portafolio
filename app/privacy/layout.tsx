import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidad | Anwar Sánchez',
  description: 'Política de privacidad de Anwar Sánchez, el consultor #1 de marca personal en Costa Rica. Información sobre cómo recopilamos, usamos y protegemos sus datos personales.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://anwarsanchez.com/privacy',
  },
  openGraph: {
    title: 'Política de Privacidad | Anwar Sánchez',
    description: 'Información sobre cómo Anwar Sánchez recopila, usa y protege sus datos personales.',
    url: 'https://anwarsanchez.com/privacy',
    siteName: 'Anwar Sánchez - #1 en Marca Personal Costa Rica',
    locale: 'es_CR',
    type: 'website',
  },
};

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
