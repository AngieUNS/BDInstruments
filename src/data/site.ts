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
  whatsappDisplay: '+51 907 785 455',
  whatsapp: '51907785455',
  /** Segundo número de WhatsApp de ventas. */
  whatsapp2Display: '+51 907 852 972',
  whatsapp2: '51907852972',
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

export function whatsappHref(message: string = site.whatsappMessage, number: string = site.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** WhatsApp con un mensaje listo para pedir cotización o asesoría sobre algo concreto. */
export function quoteHref(subject?: string, kind: 'cotización' | 'asesoría' | 'información' = 'cotización') {
  const message = subject
    ? `Hola, deseo solicitar ${kind} sobre: ${subject}.`
    : `Hola, deseo solicitar ${kind} de BD Instruments.`;
  return whatsappHref(message);
}

/** Enlace mailto al correo de ventas con asunto y mensaje listos (cotización, asesoría o información). */
export function quoteMailHref(subject?: string, kind: 'cotización' | 'asesoría' | 'información' = 'cotización') {
  const title = subject ? `Solicitud de ${kind}: ${subject}` : `Solicitud de ${kind}`;
  const what = kind === 'cotización' ? 'una cotización del equipo' : kind === 'asesoría' ? 'asesoría sobre' : 'información sobre';
  const body = subject
    ? `Hola, deseo solicitar ${what} ${subject}.\n\nEmpresa:\nNombre:\nTeléfono:\nComentarios:\n`
    : `Hola, deseo solicitar ${kind} a BD Instruments.\n\nEmpresa:\nNombre:\nTeléfono:\nComentarios:\n`;
  return `mailto:${site.email}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
}
