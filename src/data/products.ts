import { SITE } from '../config/site';
import type { GlueTypesContent, NeedsContent, ProductsHeroContent } from '../types/content';

/**
 * Datos de la sección "Un pegamento para cada necesidad".
 *
 * Para usar las fotos reales de las botellas, reemplazar `imageSrc: null`
 * por la ruta de cada PNG sin fondo (ej. `'/images/productos/pegacola.png'`).
 */
export const needsContent: NeedsContent = {
	title: 'UN PEGAMENTO PARA CADA NECESIDAD',
	ctaLabel: 'VER MÁS',
	products: [
		{
			id: 'pegacola',
			name: 'PEGACOLA',
			subtitle: 'Escolar • Manualidades',
			shape: 'pegacola',
			href: `${SITE.routes.products}#pegacola`,
			imageSrc: null,
			alt: 'Botella de Pegacola Milcar 40 ml',
		},
		{
			id: 'fixocola',
			name: 'FIXOCOLA',
			subtitle: 'Escolar - Manualidades',
			shape: 'fixocola',
			href: `${SITE.routes.products}#fixocola`,
			imageSrc: null,
			alt: 'Botella de Fixocola Milcar 40 ml',
		},
		{
			id: 'silicona-liquida',
			name: 'SILICONA LÍQUIDA',
			subtitle: 'Para superficies exigentes',
			shape: 'silicona',
			href: `${SITE.routes.products}#silicona`,
			imageSrc: null,
			alt: 'Botella de Silicona Líquida Milcar',
		},
	],
};

/**
 * Portada fija de `/productos`.
 *
 * Para usar las imágenes definitivas, reemplazar `backgroundSrc`,
 * `leftVisual.src` y `rightVisual.src` por las rutas reales en `public/images/...`.
 */
export const productsHeroContent: ProductsHeroContent = {
	title: 'NUESTROS PRODUCTOS',
	backgroundSrc: null,
	backgroundAlt: 'Fondo de portada de productos Milcar Creativa',
	leftVisual: {
		src: null,
		alt: 'Pegacola Milcar',
		placeholderShape: 'pegacola',
	},
	rightVisual: {
		src: null,
		alt: 'Silicona Líquida Milcar',
		placeholderShape: 'silicona',
	},
	categories: [
		{
			id: 'pegacola',
			label: 'PEGACOLA',
			href: '#pegacola',
		},
		{
			id: 'fixocola',
			label: 'FIXOCOLA',
			href: '#fixocola',
		},
		{
			id: 'silicona-liquida',
			label: 'SILICONA LÍQUIDA',
			href: '#silicona',
		},
	],
};

/**
 * Fichas de "Tipos de Pegamentos" en `/productos`.
 *
 * Para usar las fotos reales (mano sosteniendo la botella), reemplazar
 * `imageSrc: null` por la ruta correspondiente en `public/images/...`.
 */
export const glueTypesContent: GlueTypesContent = {
	title: 'TIPOS DE PEGAMENTOS',
	whatIsHeading: '¿QUÉ ES?',
	items: [
		{
			id: 'pegacola',
			brandName: 'PEGACOLA',
			registered: true,
			subtitle: 'Escolar - Manualidades',
			brandColor: 'red',
			shadowSide: 'right',
			titleAlign: 'center',
			imagePosition: 'left',
			imageSrc: null,
			alt: 'Mano sosteniendo Pegacola Milcar',
			placeholderShape: 'pegacola',
			whatIs: 'PEGAMENTO BLANCO DE BASE ACUOSA',
			features: ['FÁCIL DE APLICAR', 'NO TÓXICO', 'LAVABLE'],
			sizes: {
				title: '5 TAMAÑOS PARA ELEGIR',
				subtitle: 'la cantidad ideal para cada proyecto.',
				showMascot: true,
				items: [
					{ label: '40 ml', scale: 0.62, imageSrc: null, alt: 'Pegacola 40 ml' },
					{ label: '80 ml', scale: 0.72, imageSrc: null, alt: 'Pegacola 80 ml' },
					{ label: '250 ml', scale: 0.86, imageSrc: null, alt: 'Pegacola 250 ml' },
					{ label: '500 ml', scale: 1.0, imageSrc: null, alt: 'Pegacola 500 ml' },
					{ label: '1 L', scale: 1.12, imageSrc: null, alt: 'Pegacola 1 L' },
				],
			},
			idealFor: {
				heading: 'IDEAL PARA',
				lines: ['MATERIALES POROSOS', 'PAPEL - CARTULINA', 'CARTÓN'],
				imageSrc: null,
				alt: 'Manos aplicando Pegacola sobre cartulina y papel',
			},
		},
		{
			id: 'fixocola',
			brandName: 'FIXOCOLA',
			registered: true,
			subtitle: 'Escolar - Manualidades',
			brandColor: 'orange',
			shadowSide: 'left',
			titleAlign: 'left',
			imagePosition: 'center',
			imageSrc: null,
			alt: 'Mano sosteniendo Fixocola Milcar',
			placeholderShape: 'fixocola',
			whatIs: 'ADHESIVO LÍQUIDO BASE PVA CON ALCOHOL',
			features: ['NO TÓXICO', 'LIBRE DE METANOL', 'FÁCIL DE APLICAR', 'SECADO PRÁCTICO'],
		},
		{
			id: 'silicona',
			brandName: 'SILICONA LÍQUIDA',
			registered: false,
			subtitle: 'PARA SUPERFICIES EXIGENTES',
			brandColor: 'orange',
			shadowSide: 'right',
			titleAlign: 'center',
			imagePosition: 'right',
			imageSrc: null,
			alt: 'Mano sosteniendo Silicona Líquida Milcar',
			placeholderShape: 'silicona',
			whatIs: 'ADHESIVO DE UNIÓN TRANSPARENTE, FLEXIBLE Y RESISTENTE',
			features: [
				'NO TÓXICO',
				'PEGAMENTO MULTIUSO',
				'LIBRE DE METANOL',
				'ÚTIL PARA REPARACIONES',
			],
		},
	],
};


