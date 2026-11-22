/** Datos públicos de BD Instruments en Lima. */
export const site = {
  name: 'BD Instruments',
  tagline: 'Instrumentación analítica y equipos de laboratorio',
  description:
    'Suministro, instalación y soporte de instrumentación analítica y equipos de laboratorio en Lima, Perú.',
  email: 'ventas@bdinstruments.com',
  infoEmail: 'info@bdinstruments.com',
  phoneDisplay: '(01) 304 3765',
  phoneTel: '+5113043765',
  whatsappDisplay: '+51 925 634 419',
  whatsapp: '51925634419',
  whatsappMessage: 'Hola, deseo información sobre equipos o servicios de BD Instruments.',
  address: 'Av. Marginal 601, Ate – Salamanca',
  city: 'Lima, Perú',
  hours: 'Lunes a viernes, 8:30 a.m. – 5:00 p.m.',
  social: [
    { name: 'Facebook', href: 'https://www.facebook.com/BDInstrumentsPeru' },
    { name: 'Instagram', href: 'https://www.instagram.com/bdinstruments/' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/bd-instruments-a9a2a41a6/' },
    { name: 'X (Twitter)', href: 'https://twitter.com/BDInstrumentos/' },
  ],
} as const;

/** Enlace a la oficina en Google Maps. */
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `BD Instruments, ${site.address}, ${site.city}`,
)}`;

export function whatsappHref(message = site.whatsappMessage) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
