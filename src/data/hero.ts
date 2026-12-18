import type { HeroSlide } from '../types/content';

/**
 * Slides de la portada.
 *
 * Soporta 3 formatos sin tocar componentes:
 * 1) Imagen simple (`kind?: 'image'`): `{ src, mobileSrc?, alt }`
 * 2) Slide compuesto por capas (`kind: 'composed'`): fondo + centro + envases laterales + sello.
 * 3) Slide destacado (`kind: 'feature'`): envase a un lado + título y lista animada al otro.
 *
 * Las URLs actuales son placeholders temporales. Reemplazar `src` por las
 * imágenes finales (o rutas de `src/assets/images/hero/...`) cuando estén disponibles.
 */
export const heroSlides: HeroSlide[] = [
	{
		src: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1920&h=1080&q=80',
		alt: 'Pegamentos Milcar Creativa: Pegacola, Fixocola y Silicona Líquida',
	},
	{
		src: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1920&h=1080&q=80',
		alt: 'Proyectos creativos y manualidades escolares con Milcar Creativa',
	},
	{
		src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1920&h=1080&q=80',
		alt: 'Útiles escolares y materiales para manualidades',
	},
];
