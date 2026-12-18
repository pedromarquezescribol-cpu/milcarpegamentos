import type { ImageMetadata } from 'astro';
import type { ImageSource } from '../types/content';

/**
 * Índice automático de todas las imágenes locales en `src/assets/`.
 * Permite usar rutas string (p. ej. `'/src/assets/images/products/pegacola.png'`)
 * o imports estáticos y convertirlos a WebP optimizado en build.
 */
const assetModules = import.meta.glob<{ default: ImageMetadata }>(
	'/src/assets/**/*.{png,jpg,jpeg,webp,avif}',
	{ eager: true },
);

function normalizeAssetPath(path: string): string {
	const cleaned = path.trim().replace(/\\/g, '/');
	if (cleaned.startsWith('/src/assets/')) return cleaned;
	if (cleaned.startsWith('src/assets/')) return `/${cleaned}`;
	if (cleaned.startsWith('assets/')) return `/src/${cleaned}`;
	return cleaned;
}

/**
 * Resuelve una ruta string hacia su `ImageMetadata` si existe dentro de `src/assets/`.
 * Si ya es `ImageMetadata` o es una URL externa/ruta en `public/`, la devuelve sin cambios.
 */
export function resolveAssetImage(src: ImageSource | null | undefined): ImageSource | null {
	if (!src) return null;
	if (typeof src !== 'string') return src;

	const normalized = normalizeAssetPath(src);
	const matched = assetModules[normalized];
	return matched ? matched.default : src;
}
