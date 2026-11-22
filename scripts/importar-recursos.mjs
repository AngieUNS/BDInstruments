#!/usr/bin/env node
/**
 * Importa la sección "Recursos" de la web antigua y genera src/data/recursos.ts:
 *   - Manuales      (https://bdinstruments.com/catalogos-de-equipos/): catálogos en PDF con su portada
 *   - Certificados  (https://bdinstruments.com/certificados/)
 *   - Marcas        (https://bdinstruments.com/marcas/): logo, descripción y sitio web de cada marca
 *
 * Los logos de las marcas se descargan recortados (sin el espacio en blanco sobrante) en
 * public/images/marcas/<slug>.webp.
 *
 * Uso:
 *   node scripts/importar-recursos.mjs           → regenera los datos y descarga los logos que faltan
 *   node scripts/importar-recursos.mjs --force   → vuelve a descargar todos los logos
 *
 * Ojo: regenera src/data/recursos.ts; si lo editaste a mano, revisa el cambio con git.
 */
import { access, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'node-html-parser';
import sharp from 'sharp';
import { UPLOADS, clean, cleanUrl, fetchPage, slugify } from './lib/elementor.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LOGO_DIR = path.join(ROOT, 'public/images/marcas');
const DATA_FILE = path.join(ROOT, 'src/data/recursos.ts');
const force = process.argv.includes('--force');

const oneLine = (t) => clean(t).replace(/\s+/g, ' ');

/** Tildes y erratas de los títulos de la web antigua. */
const fixTitle = (title) =>
  title
    .replace(/\bLinea\b/g, 'Línea')
    .replace(/\bCatalogo\b/g, 'Catálogo')
    .replace(/\bPortatil\b/g, 'Portátil')
    .replace(/\bInstrumental analítico\b/, 'Instrumental Analítico')
    .replace(/^Catálogo camara de control atmostferico$/i, 'Catálogo — Cámara de Atmósfera Controlada')
    .replace(/\bcamara de Lima\b/i, 'Cámara de Comercio de Lima');
const isBreadcrumb = (text) => /^BD\s*In?s?tru/i.test(text);
const exists = (file) => access(file).then(() => true, () => false);

// ---------------------------------------------------------------------------
// Manuales y certificados
// ---------------------------------------------------------------------------
async function readManuals() {
  const page = await fetchPage('catalogos-de-equipos');
  return parse(page.html)
    .querySelectorAll('.elementor-widget-image-box')
    .map((box) => ({
      title: fixTitle(oneLine(box.querySelector('.elementor-image-box-title')?.text).replace(/\s*-\s*/g, ' — ')),
      image: cleanUrl(box.querySelector('img')?.getAttribute('src') ?? ''),
      url: cleanUrl(box.querySelector('a')?.getAttribute('href') ?? ''),
    }))
    .filter((item) => item.title && item.url);
}

async function readCertificates() {
  const page = await fetchPage('certificados');
  const root = parse(page.html);
  // Cada certificado: título (icon-box), imagen y botón "Descargar", en ese orden
  const items = [];
  let current = {};
  for (const widget of root.querySelectorAll('.elementor-widget')) {
    const type = widget.getAttribute('data-widget_type')?.split('.')[0];
    if (type === 'icon-box') {
      const title = oneLine(widget.querySelector('.elementor-icon-box-title')?.text);
      const description = oneLine(widget.querySelector('.elementor-icon-box-description')?.text);
      if (!title || isBreadcrumb(description) || /^certificados$/i.test(title)) continue;
      current.title = fixTitle(title);
    } else if (type === 'image') {
      current.image = cleanUrl(widget.querySelector('img')?.getAttribute('src') ?? '');
    } else if (type === 'button') {
      current.url = cleanUrl(widget.querySelector('a')?.getAttribute('href') ?? '');
      if (current.title && current.url) items.push(current);
      current = {};
    }
  }
  return items;
}

// ---------------------------------------------------------------------------
// Marcas
// ---------------------------------------------------------------------------
/** Nombres que no se pueden deducir bien del nombre del archivo del logo. */
const BRAND_NAMES = {
  'Mesa-de-trabajo-2-1': 'IRIS Technologies (Visum Palm)',
  'Mesa-de-trabajo-2': 'Young In Chromass',
  'Mesa-de-trabajo-2-copia': 'EST Analytical',
  'LAB-MASTER-1': 'LabMaster',
  'TELEDYNE-CETAC': 'Teledyne CETAC',
  'TELEDYNE-LEEMAN-LABS': 'Teledyne Leeman Labs',
  'HYSPEX-NEO': 'HySpex NEO',
  'W.S.-TYLER': 'W.S. Tyler',
  'CHRISTY-AND-TURNER': 'Christy & Turner',
  'KERN-AND-SOHN': 'Kern & Sohn',
  'iuL-INSTRUMENTS': 'IUL Instruments',
  'LORIS-Q': 'LorisQ',
  ADANI: 'ADANI',
  'PALM-SENS': 'PalmSens',
  'MILKOTRONIC-LACTOSCAN': 'Milkotronic Lactoscan',
  'SUPERCRITICAL-FLUIDS-TECHNOLOGIES': 'Supercritical Fluid Technologies',
  KRUSS: 'Krüss',
  'DISCOVER-ECHO': 'Echo',
  NUVE: 'Nüve',
  'BIOER-TECHNOLOGIES': 'Bioer Technology',
  'SCHALLER-HUMIMETER': 'Schaller Humimeter',
  CONCOA: 'CONCOA',
  ENVIROLOGIX: 'EnviroLogix',
  burkle: 'Bürkle',
  Apera: 'Apera Instruments',
  'LAB-TECH': 'Lab Tech',
  'PREMIER-LAB-SUPPLY': 'Premier Lab Supply',
  'NU-INSTRUMENTS': 'Nu Instruments',
  'LAN-SCIENTIFIC': 'LAN Scientific',
  'EE-ELEKTRONIK': 'E+E Elektronik',
  'WEISS-TECHNYK': 'Weiss Technik',
  'WEISS-TECHNIK': 'Weiss Technik',
  bmgLabTech: 'BMG Labtech',
  'BMG-LABTECH': 'BMG Labtech',
  'TELDEYNE-2': 'Teledyne Hanson',
  TELEDYNE: 'Teledyne Hanson',
  'DURR-TECHNIK': 'Dürr Technik',
  QLA: 'QLA',
};

const capitalize = (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();

/** "SKALAR-ANALYTICAL_.png" → "Skalar Analytical" (con las excepciones de BRAND_NAMES). */
function brandNameFromLogo(url) {
  // Primero el nombre exacto del archivo: "Mesa-de-trabajo-2-1" y "Mesa-de-trabajo-2" son marcas distintas
  const raw = decodeURIComponent(url.split('/').pop()).replace(/\.\w+$/, '');
  if (BRAND_NAMES[raw]) return BRAND_NAMES[raw];
  const base = raw.replace(/_+$/, '').replace(/[_-]1$/, '').replace(/_$/, '');
  if (BRAND_NAMES[base]) return BRAND_NAMES[base];
  return base.split(/[-_]+/).filter(Boolean).map(capitalize).join(' ');
}

async function readBrands() {
  const page = await fetchPage('marcas');
  const brands = [];
  let pending = null;
  // El orden de la página es: imagen (logo con enlace a la web de la marca) → texto (descripción)
  for (const widget of parse(page.html).querySelectorAll('.elementor-widget')) {
    const type = widget.getAttribute('data-widget_type')?.split('.')[0];
    if (type === 'image') {
      const image = cleanUrl(widget.querySelector('img')?.getAttribute('src') ?? '');
      const url = cleanUrl(widget.querySelector('a')?.getAttribute('href') ?? '');
      pending = image ? { name: brandNameFromLogo(image), image, url } : null;
    } else if (type === 'text-editor' && pending) {
      brands.push({ ...pending, description: oneLine(widget.text) });
      pending = null;
    }
  }
  return brands;
}

/** Descarga el logo, recorta el borde blanco/transparente y guarda un WebP liviano. */
async function saveLogo(brand) {
  const slug = slugify(brand.name);
  const file = path.join(LOGO_DIR, `${slug}.webp`);
  const logo = `/images/marcas/${slug}.webp`;
  if (!force && (await exists(file))) return logo;
  const res = await fetch(brand.image, { headers: { 'User-Agent': 'bd-site-importer' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const flat = await sharp(Buffer.from(await res.arrayBuffer())).flatten({ background: '#ffffff' }).png().toBuffer();
  const trimmed = await sharp(flat).trim({ background: '#ffffff', threshold: 18 }).toBuffer();
  await sharp(trimmed)
    .resize({ height: 140, width: 560, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile(file);
  return logo;
}

// ---------------------------------------------------------------------------
const [manuals, certificates, rawBrands] = await Promise.all([readManuals(), readCertificates(), readBrands()]);

await mkdir(LOGO_DIR, { recursive: true });
const brands = [];
for (const brand of rawBrands) {
  try {
    brands.push({ name: brand.name, logo: await saveLogo(brand), url: brand.url, description: brand.description });
  } catch (error) {
    console.log(`  ✖ ${brand.name}: ${error.message}`);
  }
}

const q = (value) => JSON.stringify(value ?? '');
const img = (url) => (url.startsWith(UPLOADS) ? `\`\${UPLOADS}${url.slice(UPLOADS.length)}\`` : q(url));

await writeFile(
  DATA_FILE,
  `/**
 * Sección Recursos: manuales, certificados y marcas.
 * Generado con \`node scripts/importar-recursos.mjs\` desde la web antigua (se puede editar a mano).
 */
const UPLOADS = '${UPLOADS}';

export interface Document {
  title: string;
  image: string;
  /** Enlace al PDF (Google Drive). */
  url: string;
}

export interface BrandInfo {
  name: string;
  /** Logo recortado en public/images/marcas/. */
  logo: string;
  /** Sitio web de la marca. */
  url: string;
  description: string;
}

export const manuales: Document[] = [
${manuals.map((m) => `  { title: ${q(m.title)}, image: ${img(m.image)}, url: ${q(m.url)} },`).join('\n')}
];

export const certificados: Document[] = [
${certificates.map((c) => `  { title: ${q(c.title)}, image: ${img(c.image)}, url: ${q(c.url)} },`).join('\n')}
];

export const marcas: BrandInfo[] = [
${brands.map((b) => `  { name: ${q(b.name)}, logo: ${q(b.logo)}, url: ${q(b.url)}, description: ${q(b.description)} },`).join('\n')}
];
`,
  'utf8',
);

console.log(`✔ ${manuals.length} manuales, ${certificates.length} certificados y ${brands.length} marcas → src/data/recursos.ts`);
