/**
 * Datos estructurados (schema.org) que ayudan a Google a entender quién es BD Instruments:
 * empresa local en Lima con dirección, horario, teléfono, correo y redes sociales.
 * Se incluyen en todas las páginas desde MainLayout.astro.
 */
import { site } from './site';

const SITE_URL = 'https://bdinstruments.com';

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#empresa`,
  name: site.name,
  legalName: 'BD Instruments S.A.C.',
  description: site.description,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/logo-bd-instruments.png`,
  image: `${SITE_URL}/images/og-bd-instruments.jpg`,
  telephone: site.phoneTel,
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Av. Marginal 601, Salamanca',
    addressLocality: 'Ate',
    addressRegion: 'Lima',
    addressCountry: 'PE',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -12.0794627,
    longitude: -76.9776035,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:30',
      closes: '17:00',
    },
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: `+${site.whatsapp}`,
      email: site.email,
      areaServed: 'PE',
      availableLanguage: 'es',
    },
  ],
  areaServed: { '@type': 'Country', name: 'Perú' },
  sameAs: site.social.map((network) => network.href),
};

/** Datos del sitio web (solo en la portada). */
export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#sitio`,
  name: site.name,
  url: `${SITE_URL}/`,
  inLanguage: 'es',
  publisher: { '@id': `${SITE_URL}/#empresa` },
};
