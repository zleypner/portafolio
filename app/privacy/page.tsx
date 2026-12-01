'use client';

import Link from 'next/link';

interface SectionProps {
  title: string;
  children: React.ReactNode;
  number: number;
}

function Section({ title, children, number }: SectionProps) {
  return (
    <section className="privacy-section">
      <div className="privacy-section-header">
        <span className="privacy-section-number">{String(number).padStart(2, '0')}</span>
        <h2 className="privacy-section-title">{title}</h2>
      </div>
      <div className="privacy-section-content">
        {children}
      </div>
    </section>
  );
}

interface ListItemProps {
  children: React.ReactNode;
  index: number;
}

function ListItem({ children, index }: ListItemProps) {
  return (
    <li className="privacy-list-item">
      <span className="privacy-list-number">{index + 1}</span>
      <span>{children}</span>
    </li>
  );
}

export default function Privacy() {
  const sections = [
    {
      title: 'Información que Recopilamos',
      content: (
        <>
          <p>
            Recopilamos información que usted nos proporciona directamente cuando utiliza nuestros servicios de consultoría de marca personal:
          </p>
          <ul className="privacy-list">
            <ListItem index={0}>
              <strong>Información personal:</strong> Nombre, apellidos y datos de identificación profesional.
            </ListItem>
            <ListItem index={1}>
              <strong>Información de contacto:</strong> Correo electrónico, número de teléfono y WhatsApp.
            </ListItem>
            <ListItem index={2}>
              <strong>Información profesional:</strong> Ocupación, empresa, industria y objetivos de marca personal.
            </ListItem>
            <ListItem index={3}>
              <strong>Información técnica:</strong> Dirección IP, tipo de navegador, dispositivo y datos de navegación.
            </ListItem>
            <ListItem index={4}>
              <strong>Comunicaciones:</strong> Mensajes, consultas y cualquier comunicación que mantenga con nosotros.
            </ListItem>
          </ul>
        </>
      ),
    },
    {
      title: 'Cómo Utilizamos su Información',
      content: (
        <>
          <p>
            Utilizamos la información recopilada para los siguientes propósitos:
          </p>
          <ul className="privacy-list">
            <ListItem index={0}>
              <strong>Prestación de servicios:</strong> Proporcionar consultoría de marca personal y servicios relacionados.
            </ListItem>
            <ListItem index={1}>
              <strong>Comunicación:</strong> Responder a sus consultas y mantenerlo informado sobre el progreso de su proyecto.
            </ListItem>
            <ListItem index={2}>
              <strong>Mejora de servicios:</strong> Analizar y mejorar nuestras metodologías, incluyendo el Método SEMILLA.
            </ListItem>
            <ListItem index={3}>
              <strong>Marketing:</strong> Enviar información sobre nuevos servicios, contenido educativo y ofertas relevantes (con su consentimiento).
            </ListItem>
            <ListItem index={4}>
              <strong>Cumplimiento legal:</strong> Cumplir con obligaciones legales y regulatorias aplicables en Costa Rica.
            </ListItem>
          </ul>
        </>
      ),
    },
    {
      title: 'Protección de Datos',
      content: (
        <>
          <p>
            Implementamos medidas de seguridad técnicas y organizativas para proteger su información personal:
          </p>
          <ul className="privacy-list">
            <ListItem index={0}>
              <strong>Acceso restringido:</strong> Solo personal autorizado tiene acceso a información personal.
            </ListItem>
            <ListItem index={1}>
              <strong>Cifrado:</strong> Utilizamos conexiones seguras (HTTPS) para todas las comunicaciones.
            </ListItem>
            <ListItem index={2}>
              <strong>Almacenamiento seguro:</strong> Los datos se almacenan en servidores con medidas de seguridad avanzadas.
            </ListItem>
            <ListItem index={3}>
              <strong>Actualizaciones:</strong> Mantenemos nuestros sistemas actualizados para prevenir vulnerabilidades.
            </ListItem>
          </ul>
          <p className="privacy-disclaimer">
            Aunque implementamos medidas de seguridad robustas, ningún sistema es completamente seguro. No podemos garantizar la seguridad absoluta de su información transmitida a través de Internet.
          </p>
        </>
      ),
    },
    {
      title: 'Compartición de Información',
      content: (
        <>
          <p>
            No vendemos, alquilamos ni compartimos su información personal con terceros, excepto en las siguientes circunstancias:
          </p>
          <ul className="privacy-list">
            <ListItem index={0}>
              <strong>Proveedores de servicios:</strong> Empresas que nos ayudan a operar nuestro negocio (hosting, analytics, email).
            </ListItem>
            <ListItem index={1}>
              <strong>Requisitos legales:</strong> Cuando sea requerido por ley o por orden judicial.
            </ListItem>
            <ListItem index={2}>
              <strong>Con su consentimiento:</strong> Cuando usted nos autorice expresamente a compartir información.
            </ListItem>
          </ul>
          <p className="privacy-highlight">
            Nunca vendemos su información personal a terceros con fines de marketing.
          </p>
        </>
      ),
    },
    {
      title: 'Cookies y Tecnologías de Seguimiento',
      content: (
        <>
          <p>
            Utilizamos cookies y tecnologías similares para mejorar su experiencia en nuestro sitio web:
          </p>
          <ul className="privacy-list">
            <ListItem index={0}>
              <strong>Cookies esenciales:</strong> Necesarias para el funcionamiento básico del sitio.
            </ListItem>
            <ListItem index={1}>
              <strong>Cookies analíticas:</strong> Nos ayudan a entender cómo los visitantes interactúan con el sitio (Google Analytics).
            </ListItem>
            <ListItem index={2}>
              <strong>Cookies de preferencias:</strong> Recuerdan sus preferencias para futuras visitas.
            </ListItem>
          </ul>
          <p>
            Puede configurar su navegador para rechazar cookies, aunque esto puede afectar algunas funcionalidades del sitio.
          </p>
        </>
      ),
    },
    {
      title: 'Sus Derechos',
      content: (
        <>
          <p>
            De acuerdo con las leyes de protección de datos aplicables, usted tiene los siguientes derechos:
          </p>
          <ul className="privacy-list">
            <ListItem index={0}>
              <strong>Acceso:</strong> Solicitar una copia de la información personal que tenemos sobre usted.
            </ListItem>
            <ListItem index={1}>
              <strong>Rectificación:</strong> Solicitar la corrección de información inexacta o incompleta.
            </ListItem>
            <ListItem index={2}>
              <strong>Eliminación:</strong> Solicitar la eliminación de su información personal.
            </ListItem>
            <ListItem index={3}>
              <strong>Oposición:</strong> Oponerse al procesamiento de su información para ciertos fines.
            </ListItem>
            <ListItem index={4}>
              <strong>Portabilidad:</strong> Recibir sus datos en un formato estructurado y transferible.
            </ListItem>
          </ul>
          <p>
            Para ejercer cualquiera de estos derechos, contáctenos a través de los canales indicados al final de esta política.
          </p>
        </>
      ),
    },
    {
      title: 'Retención de Datos',
      content: (
        <p>
          Conservamos su información personal mientras sea necesario para los fines descritos en esta política,
          o según lo requiera la ley. Los criterios para determinar el período de retención incluyen:
          la duración de nuestra relación comercial, obligaciones legales, y la resolución de disputas o
          reclamaciones. Cuando ya no necesitemos su información, la eliminaremos de forma segura.
        </p>
      ),
    },
    {
      title: 'Enlaces a Terceros',
      content: (
        <p>
          Nuestro sitio web puede contener enlaces a sitios web de terceros. No somos responsables de las
          prácticas de privacidad de estos sitios. Le recomendamos revisar las políticas de privacidad de
          cualquier sitio web que visite a través de enlaces desde nuestro sitio.
        </p>
      ),
    },
    {
      title: 'Generación de Clientes Potenciales (Meta)',
      content: (
        <>
          <p>
            Utilizamos las funciones de generación de clientes potenciales de Meta (Facebook e Instagram) para
            conectar con profesionales interesados en nuestros servicios de marca personal. Esta sección describe
            cómo manejamos los datos obtenidos a través de estas plataformas.
          </p>
          <ul className="privacy-list">
            <ListItem index={0}>
              <strong>Datos recopilados:</strong> Nombre, correo electrónico, número de teléfono y cualquier otra
              información que usted decida proporcionar a través de los formularios de Meta.
            </ListItem>
            <ListItem index={1}>
              <strong>Uso de los datos:</strong> Utilizamos estos datos únicamente para contactarlo respecto a los
              servicios de consultoría de marca personal que solicitó o mostró interés.
            </ListItem>
            <ListItem index={2}>
              <strong>No dirigido a menores:</strong> Nuestras campañas de generación de clientes potenciales no
              están dirigidas a menores de edad.
            </ListItem>
            <ListItem index={3}>
              <strong>Prohibición de venta:</strong> Nunca vendemos los datos de clientes potenciales obtenidos a
              través de Meta bajo ninguna circunstancia.
            </ListItem>
            <ListItem index={4}>
              <strong>Seguridad:</strong> Implementamos medidas técnicas y organizativas apropiadas para proteger
              los datos de clientes potenciales contra procesamiento ilegal, pérdida accidental o daño.
            </ListItem>
          </ul>
          <p>
            El uso de estas funciones está sujeto a las{' '}
            <a href="https://www.facebook.com/legal/terms" target="_blank" rel="noopener noreferrer" className="privacy-link">
              Condiciones del servicio de Meta
            </a>
            {' '}y las{' '}
            <a href="https://transparency.meta.com/policies/ad-standards/" target="_blank" rel="noopener noreferrer" className="privacy-link">
              Normas de publicidad de Meta
            </a>.
          </p>
          <p className="privacy-disclaimer">
            Si proporcionó sus datos a través de un anuncio de Meta y desea ejercer sus derechos de acceso,
            rectificación o eliminación, contáctenos directamente usando los canales indicados en la sección de Contacto.
          </p>
        </>
      ),
    },
    {
      title: 'Cambios a esta Política',
      content: (
        <p>
          Podemos actualizar esta Política de Privacidad periódicamente para reflejar cambios en nuestras
          prácticas o por razones operativas, legales o regulatorias. Publicaremos cualquier cambio en esta
          página con la fecha de actualización. Le recomendamos revisar esta política regularmente.
        </p>
      ),
    },
    {
      title: 'Contacto',
      content: (
        <>
          <p>
            Si tiene preguntas sobre esta Política de Privacidad o sobre cómo manejamos su información personal,
            puede contactarnos a través de:
          </p>
          <div className="privacy-contact">
            <div className="privacy-contact-item">
              <span className="privacy-contact-label">Email</span>
              <a href="mailto:hola@anwarsanchez.com" className="privacy-contact-value">
                hola@anwarsanchez.com
              </a>
            </div>
            <div className="privacy-contact-item">
              <span className="privacy-contact-label">WhatsApp</span>
              <a href="https://wa.me/50670724236" className="privacy-contact-value" target="_blank" rel="noopener noreferrer">
                +506 7072-4236
              </a>
            </div>
            <div className="privacy-contact-item">
              <span className="privacy-contact-label">Ubicación</span>
              <span className="privacy-contact-value">San José, Costa Rica</span>
            </div>
          </div>
        </>
      ),
    },
  ];

  return (
    <div className="privacy-page">
      {/* Navigation */}
      <nav className="privacy-nav">
        <Link href="/" className="privacy-nav-logo">
          ANWAR SÁNCHEZ
        </Link>
      </nav>

      {/* Hero */}
      <header className="privacy-hero">
        <div className="privacy-hero-content">
          <span className="privacy-hero-eyebrow">Última actualización: Diciembre 2026</span>
          <h1 className="privacy-hero-title">Política de Privacidad</h1>
          <p className="privacy-hero-intro">
            En Anwar Sánchez, el consultor #1 de marca personal en Costa Rica, nos comprometemos a proteger
            su privacidad y a ser transparentes sobre cómo recopilamos, usamos y protegemos su información personal.
          </p>
        </div>
      </header>

      {/* Content */}
      <main className="privacy-main">
        <div className="privacy-container">
          {sections.map((section, index) => (
            <Section key={index} title={section.title} number={index + 1}>
              {section.content}
            </Section>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="privacy-footer">
        <Link href="/" className="privacy-back-link">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Volver al inicio
        </Link>
        <p className="privacy-footer-text">
          © {new Date().getFullYear()} Anwar Sánchez. Todos los derechos reservados.
        </p>
      </footer>

      <style jsx>{`
        .privacy-page {
          background: #000;
          min-height: 100vh;
          color: #fff;
        }

        .privacy-nav {
          padding: 25px 40px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          justify-content: center;
        }

        .privacy-nav-logo {
          font-family: var(--font-serif);
          font-size: 14px;
          letter-spacing: 0.3em;
          color: #fff;
          text-decoration: none;
          text-transform: uppercase;
        }

        .privacy-hero {
          padding: 80px 40px 60px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .privacy-hero-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .privacy-hero-eyebrow {
          display: inline-block;
          font-size: 11px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.5);
          margin-bottom: 20px;
        }

        .privacy-hero-title {
          font-family: var(--font-serif);
          font-size: clamp(2.5rem, 6vw, 4rem);
          font-weight: 400;
          letter-spacing: -0.02em;
          margin-bottom: 24px;
          line-height: 1.1;
        }

        .privacy-hero-intro {
          font-size: 1.125rem;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.7);
          max-width: 650px;
        }

        .privacy-main {
          padding: 60px 40px;
        }

        .privacy-container {
          max-width: 800px;
          margin: 0 auto;
        }

        .privacy-section {
          margin-bottom: 50px;
          padding-bottom: 50px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .privacy-section:last-child {
          border-bottom: none;
          margin-bottom: 0;
        }

        .privacy-section-header {
          display: flex;
          align-items: baseline;
          gap: 16px;
          margin-bottom: 24px;
        }

        .privacy-section-number {
          font-size: 12px;
          letter-spacing: 0.1em;
          color: rgba(255, 255, 255, 0.4);
          font-family: var(--font-sans);
        }

        .privacy-section-title {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          font-weight: 400;
          letter-spacing: -0.01em;
        }

        .privacy-section-content {
          color: rgba(255, 255, 255, 0.8);
          line-height: 1.8;
        }

        .privacy-section-content p {
          margin-bottom: 16px;
        }

        .privacy-section-content p:last-child {
          margin-bottom: 0;
        }

        .privacy-list {
          list-style: none;
          margin: 20px 0;
          padding: 0;
        }

        .privacy-list-item {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 16px;
        }

        .privacy-list-item:last-child {
          margin-bottom: 0;
        }

        .privacy-list-number {
          flex-shrink: 0;
          width: 28px;
          height: 28px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.6);
        }

        .privacy-disclaimer {
          margin-top: 24px;
          padding: 20px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 8px;
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.6);
        }

        .privacy-highlight {
          margin-top: 24px;
          padding: 20px;
          background: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.2);
          border-radius: 8px;
          color: #86efac;
          font-weight: 500;
        }

        .privacy-contact {
          margin-top: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .privacy-contact-item {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 16px 20px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 8px;
        }

        .privacy-contact-label {
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.4);
          min-width: 80px;
        }

        .privacy-contact-value {
          color: #fff;
          text-decoration: none;
          transition: opacity 0.2s;
        }

        .privacy-contact-value:hover {
          opacity: 0.7;
        }

        .privacy-link {
          color: #fff;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: opacity 0.2s;
        }

        .privacy-link:hover {
          opacity: 0.7;
        }

        .privacy-footer {
          padding: 40px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }

        .privacy-back-link {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #fff;
          text-decoration: none;
          font-size: 14px;
          letter-spacing: 0.05em;
          padding: 12px 24px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 4px;
          transition: all 0.2s;
        }

        .privacy-back-link:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.3);
        }

        .privacy-footer-text {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.4);
        }

        @media (max-width: 768px) {
          .privacy-nav {
            padding: 20px;
          }

          .privacy-hero {
            padding: 60px 20px 40px;
          }

          .privacy-main {
            padding: 40px 20px;
          }

          .privacy-section {
            margin-bottom: 40px;
            padding-bottom: 40px;
          }

          .privacy-section-header {
            flex-direction: column;
            gap: 8px;
          }

          .privacy-contact-item {
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
          }

          .privacy-contact-label {
            min-width: auto;
          }

          .privacy-footer {
            padding: 30px 20px;
          }
        }
      `}</style>
    </div>
  );
}
