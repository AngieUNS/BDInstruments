/**
 * Convierte una URL de imagen del WordPress antiguo en su ruta dentro de src/assets/wp/.
 * La usan el script de copia (scripts/copiar-imagenes-wp.mjs) y el resolvedor del sitio
 * (src/data/wp-images.ts), así ambos generan siempre el mismo nombre de archivo.
 *
 * https://bdinstruments.com/wp-content/uploads/2023/04/Industria-Alimentaria​.png
 *   → 2023/04/industria-alimentaria.png
 */
export function wpRelativePath(url) {
  const match = /\/wp-content\/uploads\/(.+)$/.exec(url);
  if (!match) return undefined;
  let rel;
  try {
    rel = decodeURIComponent(match[1]);
  } catch {
    rel = match[1];
  }
  const parts = rel.split('/');
  const file = parts.pop() ?? '';
  const dot = file.lastIndexOf('.');
  const ext = file.slice(dot + 1).toLowerCase().replace('jpeg', 'jpg');
  const base = file
    .slice(0, dot)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f\u200b-\u200f\ufeff]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return [...parts, `${base || 'imagen'}.${ext}`].join('/');
}
