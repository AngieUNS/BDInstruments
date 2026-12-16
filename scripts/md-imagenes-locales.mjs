/**
 * Cambia las imágenes del WordPress dentro del texto de los .md de src/content
 * por rutas relativas a src/assets/wp (Astro las optimiza al compilar).
 * El frontmatter no se toca: esas URLs las resuelve src/data/wp-images.ts.
 */
import { readdir, readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { wpRelativePath } from './wp-image-path.mjs';

const root = path.resolve('src/content');
const assets = path.resolve('src/assets/wp');
let files = 0, replaced = 0;
const missing = [];

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (entry.name.endsWith('.md')) yield full;
  }
}

for await (const file of walk(root)) {
  const text = await readFile(file, 'utf8');
  const fm = /^---\r?\n[\s\S]*?\r?\n---/.exec(text);
  const head = fm ? fm[0] : '';
  let body = text.slice(head.length);
  let count = 0;
  const jobs = [];
  body.replace(/(!\[[^\]]*\]\()(https?:\/\/[^)\s]+\/wp-content\/uploads\/[^)\s]+)(\))/g, (m, a, url) => {
    jobs.push(url);
    return m;
  });
  for (const url of new Set(jobs)) {
    const rel = wpRelativePath(url);
    const target = path.join(assets, ...rel.split('/'));
    try {
      await access(target);
    } catch {
      missing.push(`${path.relative(root, file)}: ${url}`);
      continue;
    }
    const relative = path.relative(path.dirname(file), target).split(path.sep).join('/');
    body = body.split(`](${url})`).join(`](${relative.startsWith('.') ? relative : './' + relative})`);
    count++;
  }
  if (count) {
    await writeFile(file, head + body);
    files++;
    replaced += count;
  }
}
console.log(`Archivos cambiados: ${files}, imágenes: ${replaced}`);
if (missing.length) console.log('Sin copia local:\n' + missing.join('\n'));
