#!/usr/bin/env node
/**
 * Descarga los logos de marcas aliadas y clientes de la web antigua, les recorta el espacio
 * en blanco sobrante (los originales son lienzos de 300–500 px con el logo en una franja
 * pequeña) y los guarda livianos en public/images/logos/<slug>.webp.
 * También genera src/data/marcas.ts con la lista que usa la portada.
 *
 * Uso:
 *   node scripts/descargar-logos.mjs           → descarga solo los logos que faltan
 *   node scripts/descargar-logos.mjs --force   → vuelve a descargarlos todos
 *
 * Para agregar o quitar una marca/cliente, edita las listas de abajo y vuelve a ejecutarlo.
 */
import { access, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { UPLOADS, slugify } from './lib/elementor.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'public/images/logos');
const DATA_FILE = path.join(ROOT, 'src/data/marcas.ts');
const force = process.argv.includes('--force');

/** Marcas que representa BD Instruments ("Nuestros aliados" en la web antigua). */
const ALIADOS = [
  ['Skalar Analytical', '2023/04/SKALAR-ANALYTICAL_.png'],
  ['Teledyne Leeman Labs', '2023/04/TELEDYNE-LEEMAN-LABS_.png'],
  ['Teledyne Tekmar', '2023/04/TELEDYNE-TEKMAR_.png'],
  ['Teledyne CETAC', '2023/04/TELEDYNE-CETAC_.png'],
  ['Teledyne Hanson', '2026/03/TELDEYNE-2.png'],
  ['Visum Palm', '2023/06/Mesa-de-trabajo-2-1.png'],
  ['Bürkle', '2023/04/burkle-1.png'],
  ['CONCOA', '2023/04/CONCOA_.png'],
  ['Green Scientific', '2023/04/GREEN-SCIENTIFIC_.png'],
  ['Young In Chromass', '2023/04/YOUNG-IN-CHROMASS_.png'],
  ['HySpex NEO', '2023/04/HYSPEX-NEO_.png'],
  ['Lamy Rheology', '2023/04/LAMY-RHEOLOGY_.png'],
  ['Rephile Bioscience', '2023/04/REPHILE-BIOSCIENCE_.png'],
  ['Lan Scientific', '2023/04/LAN-SCIENTIFIC_.png'],
  ['Nabertherm', '2023/04/NABERTHERM_.png'],
  ['Hanon Instruments', '2023/04/HANON-INSTRUMENTS_.png'],
  ['Apera Instruments', '2023/04/Apera.png'],
  ['Mantech', '2026/03/MANTECH.webp'],
  ['Solaris', '2026/03/SOLARIS.webp'],
  ['Dürr Technik', '2026/03/DURR-TECHNIK.webp'],
  ['Chromalytic', '2026/03/CHROMALYTIC.png'],
  ['QLA', '2026/03/QLA.webp'],
];

/** Empresas e instituciones clientes ("Nuestros clientes" en la web antigua). */
const CLIENTES = [
  ['Alicorp', '2023/04/Mesa-de-trabajo-2.png'],
  ['ALS', '2023/04/Mesa-de-trabajo-4.png'],
  ['Copeinca', '2023/04/Mesa-de-trabajo-6.png'],
  ['Cotecna', '2023/04/Mesa-de-trabajo-7.png'],
  ['Cerper', '2023/04/Mesa-de-trabajo-8.png'],
  ['Gobierno Regional de Cajamarca', '2023/04/Mesa-de-trabajo-10.png'],
  ['INGEMMET', '2023/04/Mesa-de-trabajo-11.png'],
  ['Intertek', '2023/04/Mesa-de-trabajo-12.png'],
  ['Marcobre', '2023/04/Mesa-de-trabajo-15.png'],
  ['Organización Panamericana de la Salud', '2023/04/Mesa-de-trabajo-16.png'],
  ['SENASA', '2023/04/Mesa-de-trabajo-18.png'],
  ['Universidad Nacional del Centro del Perú', '2023/04/Mesa-de-trabajo-19.png'],
  ['Universidad Nacional de Frontera', '2023/04/Mesa-de-trabajo-20.png'],
  ['Universidad Nacional del Altiplano', '2023/04/Mesa-de-trabajo-21.png'],
  ['Universidad Nacional Mayor de San Marcos', '2023/04/Mesa-de-trabajo-22.png'],
  ['Vivero Los Viñedos', '2023/04/Mesa-de-trabajo-23.png'],
  ['Volcan Compañía Minera', '2023/04/Mesa-de-trabajo-24.png'],
  ['SANIPES', '2026/03/Mesa-de-trabajo-17.webp'],
  ['Universidad Nacional Agraria La Molina', '2026/03/Mesa-de-trabajo-14.webp'],
  ['Petroperú', '2026/03/Mesa-de-trabajo-13.webp'],
];

const exists = (file) => access(file).then(() => true, () => false);

/** Descarga, recorta el borde (blanco o transparente) y guarda un WebP de máx. 160 px de alto. */
async function processLogo(group, [name, uploadPath]) {
  const slug = slugify(name);
  const file = path.join(OUT_DIR, `${group}-${slug}.webp`);
  const publicPath = `/images/logos/${group}-${slug}.webp`;
  if (!force && (await exists(file))) return { name, logo: publicPath, status: 'ya existía' };

  const res = await fetch(`${UPLOADS}${uploadPath}`, { headers: { 'User-Agent': 'bd-site-importer' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const input = Buffer.from(await res.arrayBuffer());

  // Aplana sobre blanco (para que el recorte trate igual el fondo blanco y el transparente)
  const flat = await sharp(input).flatten({ background: '#ffffff' }).png().toBuffer();
  const trimmed = await sharp(flat).trim({ background: '#ffffff', threshold: 18 }).toBuffer({ resolveWithObject: true });
  await sharp(trimmed.data)
    .resize({ height: 160, width: 640, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(file);
  return { name, logo: publicPath, status: `${trimmed.info.width}×${trimmed.info.height}` };
}

await mkdir(OUT_DIR, { recursive: true });
const results = { aliados: [], clientes: [] };
for (const [group, list] of [['aliados', ALIADOS], ['clientes', CLIENTES]]) {
  for (const entry of list) {
    try {
      const result = await processLogo(group, entry);
      results[group].push(result);
      console.log(`  ✔ ${group}: ${result.name} (${result.status})`);
    } catch (error) {
      console.log(`  ✖ ${group}: ${entry[0]} — ${error.message}`);
    }
  }
}

const toTs = (list) => list.map((b) => `  { name: '${b.name.replace(/'/g, "\\'")}', logo: '${b.logo}' },`).join('\n');
await writeFile(
  DATA_FILE,
  `/**
 * Marcas aliadas y clientes que se muestran en la portada.
 * Generado con \`node scripts/descargar-logos.mjs\` (los logos viven en public/images/logos/).
 */
export interface Brand {
  name: string;
  logo: string;
}

/** Fabricantes que representamos. */
export const aliados: Brand[] = [
${toTs(results.aliados)}
];

/** Empresas e instituciones que confían en nosotros. */
export const clientes: Brand[] = [
${toTs(results.clientes)}
];
`,
  'utf8',
);
console.log(`\n✔ ${results.aliados.length} marcas y ${results.clientes.length} clientes → src/data/marcas.ts`);
