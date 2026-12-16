/**
 * Copia las imágenes descargadas del WordPress a src/assets/wp/ con nombres limpios.
 * Las que miden más de 1600 px de ancho se reducen a 1600 px (el sitio nunca las muestra más grandes).
 *
 * Uso: node scripts/copiar-imagenes-wp.mjs <carpeta-descargas> <lista-de-urls.txt>
 */
import { mkdir, readFile, copyFile, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { wpRelativePath } from './wp-image-path.mjs';

const [source, listFile] = process.argv.slice(2);
const MAX_WIDTH = 1600;
const dest = path.resolve('src/assets/wp');
const urls = (await readFile(listFile, 'utf8')).split(/\r?\n/).filter(Boolean);

const seen = new Map();
let copied = 0, resized = 0, before = 0, after = 0;
for (const url of urls) {
  const rel = wpRelativePath(url);
  if (seen.has(rel) && seen.get(rel) !== url) throw new Error(`Nombre repetido: ${rel}\n  ${seen.get(rel)}\n  ${url}`);
  seen.set(rel, url);

  const downloaded = decodeURIComponent(url.split('/wp-content/uploads/')[1]).replaceAll('\u200b', '');
  const from = path.join(source, ...downloaded.split('/'));
  const to = path.join(dest, ...rel.split('/'));
  await mkdir(path.dirname(to), { recursive: true });
  before += (await stat(from)).size;

  const meta = await sharp(from, { animated: true }).metadata();
  if (meta.width && meta.width > MAX_WIDTH && meta.format !== 'gif' && meta.format !== 'svg') {
    const img = sharp(from).resize({ width: MAX_WIDTH, withoutEnlargement: true });
    if (meta.format === 'png') await img.png({ compressionLevel: 9, palette: false }).toFile(to);
    else if (meta.format === 'webp') await img.webp({ quality: 85 }).toFile(to);
    else await img.jpeg({ quality: 85, mozjpeg: true }).toFile(to);
    resized++;
  } else {
    await copyFile(from, to);
  }
  after += (await stat(to)).size;
  copied++;
}
console.log(`Copiadas: ${copied} (reducidas a ${MAX_WIDTH}px: ${resized})`);
console.log(`Tamaño: ${(before / 1e6).toFixed(1)} MB → ${(after / 1e6).toFixed(1)} MB`);
