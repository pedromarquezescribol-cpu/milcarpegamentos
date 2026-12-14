import type { LearnContent } from '../types/content';

/**
 * Datos de la sección "Aprende con Milcar".
 *
 * Para actualizar con el material definitivo solo hay que reemplazar:
 * - `thumbnail`: importar imagen desde `../assets/images/learn/...` (se convierte a WebP en build).
 * - `href`: URL real de YouTube (`watch`, `youtu.be`, `shorts`) o su ID de 11 caracteres.
 */
export const learnContent: LearnContent = {
	title: 'APRENDE CON MILCAR',
	subtitle: 'Conoce nuestros pegamentos y cómo usarlos',
	ctaLabel: 'VER VIDEO',
	videos: [
		{
			id: 'silicona-liquida',
			title: 'SILICONA LÍQUIDA',
			thumbnail:
				'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&h=1000&q=80',
			alt: 'Video tutorial sobre Silicona Líquida Milcar',
			href: 'https://www.youtube.com/watch?v=M7lc1UVf-VE',
		},
		{
			id: 'fixocola',
			title: 'FIXOCOLA',
			thumbnail:
				'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=600&h=1000&q=80',
			alt: 'Video tutorial sobre Fixocola Milcar',
			href: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
		},
		{
			id: 'pegacola',
			title: 'PEGACOLA',
			thumbnail:
				'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&h=1000&q=80',
			alt: 'Video tutorial sobre Pegacola Milcar',
			href: 'https://youtu.be/M7lc1UVf-VE',
		},
		{
			id: 'beneficios',
			title: 'BENEFICIOS',
			thumbnail:
				'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=600&h=1000&q=80',
			alt: 'Video sobre los beneficios de los pegamentos Milcar',
			href: 'https://youtu.be/aqz-KE-bpKQ',
		},
	],
};
