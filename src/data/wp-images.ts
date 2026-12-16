import type { ImageMetadata } from 'astro';
// @ts-expect-error: módulo JS compartido con los scripts de copia (sin tipos)
import { wpRelativePath } from '../../scripts/wp-image-path.mjs';

/**
 * Imágenes que venían del WordPress antiguo, ahora guardadas en src/assets/wp/.
 * Los datos siguen usando las URLs antiguas (https://bdinstruments.com/wp-content/uploads/...):
 * este módulo las traduce al archivo local para que Astro las optimice sin depender del WordPress.
 */
// Carga diferida: solo se importan (y se publican) las imágenes que alguna página realmente usa.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/wp/**/*.{png,jpg,webp,gif}');

const byPath = new Map<string, () => Promise<{ default: ImageMetadata }>>();
for (const [file, load] of Object.entries(files)) {
  byPath.set(file.replace('../assets/wp/', ''), load);
}

/** Devuelve la imagen local de una URL del WordPress, o undefined si no es del WordPress o no está copiada. */
export async function resolveWpImage(src: string | undefined): Promise<ImageMetadata | undefined> {
  if (!src || !src.includes('/wp-content/uploads/')) return undefined;
  const rel = wpRelativePath(src) as string | undefined;
  const load = rel ? byPath.get(rel) : undefined;
  return load ? (await load()).default : undefined;
}
