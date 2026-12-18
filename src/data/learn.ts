import type { LearnContent } from '../types/content';

/**
 * Datos de la sección "Aprende con Milcar".
 *
 * Para actualizar con el material definitivo solo hay que reemplazar:
 * - `thumbnail`: importar imagen desde `../assets/images/learn/...` (o dejar `null` para usar la miniatura automática de YouTube).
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
			thumbnail: null,
			alt: 'Video tutorial sobre Silicona Líquida Milcar',
			href: 'https://www.youtube.com/watch?v=B_rgGFDYOK4',
		},
		{
			id: 'fixocola',
			title: 'FIXOCOLA',
			thumbnail: null,
			alt: 'Video tutorial sobre Fixocola Milcar',
			href: 'https://www.youtube.com/watch?v=B_rgGFDYOK4',
		},
		{
			id: 'pegacola',
			title: 'PEGACOLA',
			thumbnail: null,
			alt: 'Video tutorial sobre Pegacola Milcar',
			href: 'https://www.youtube.com/watch?v=B_rgGFDYOK4',
		},
		{
			id: 'beneficios',
			title: 'BENEFICIOS',
			thumbnail: null,
			alt: 'Video sobre los beneficios de los pegamentos Milcar',
			href: 'https://www.youtube.com/watch?v=B_rgGFDYOK4',
		},
	],
};
