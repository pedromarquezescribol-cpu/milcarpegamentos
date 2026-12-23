import manoFixocolaHero from '../assets/images/CarrouselInicio/3-MANO-FIXOCOLA.png';
import manoSiliconaLeft from '../assets/images/CarrouselInicio/4-MANO-SILICONA.png';
import fixocolaNavLogo from '../assets/images/navbar/FIXOCOLA.png';
import pegacolaNavLogo from '../assets/images/navbar/PEGACOLA.png';
import siliconaNavLogo from '../assets/images/navbar/SILICONA-LIQUIDA.png';
import fixocolaBorderImg from '../assets/images/products/BORDE-FIXOCOLA.png';
import pegacolaBorderImg from '../assets/images/products/BORDE-PEGACOLA.png';
import siliconaBorderImg from '../assets/images/products/BORDE-SILICONA-.png';
import fixocolaImg from '../assets/images/products/FIXOCOLA-40-.png';
import pegacolaImg from '../assets/images/products/PEGACOLA-40.png';
import siliconaImg from '../assets/images/products/SILICONA-30.png';
import manoPegacolaHero from '../assets/images/vistaproductos/2-MANO-PEGACOLA.png';
import fondoBannerHero from '../assets/images/vistaproductos/FONDO-BANNER.png';
import manoFixocolaTop from '../assets/images/vistaproductos/MANO-FIXOCOLA-ARRIBA.png';
import manoSiliconaHero from '../assets/images/vistaproductos/MANO-SILICONA-DERECHA.png';
import fixocola250ml from '../assets/images/vistaproductos/fixocola/FIXOCOLA-250-ML.png';
import fixocola40ml from '../assets/images/vistaproductos/fixocola/FIXOCOLA-40-ML.png';
import fixocola455ml from '../assets/images/vistaproductos/fixocola/FIXOCOLA-455-ML.png';
import fixocola80ml from '../assets/images/vistaproductos/fixocola/FIXOCOLA-80-ML.png';
import fixocola950ml from '../assets/images/vistaproductos/fixocola/FIXOCOLA-950-ML.png';
import fondoFixocola from '../assets/images/vistaproductos/fixocola/FONDO-FIXOCOLA.png';
import milcarcitoFixocola from '../assets/images/vistaproductos/fixocola/MILCARCITO-FIXOCOLA.png';
import usandoFixocola from '../assets/images/vistaproductos/fixocola/USANDO-FIXOCOLA.png';
import fondoPegacola from '../assets/images/vistaproductos/pegacola/FONDO-PEGACOLA.png';
import milcarcitoPegacola from '../assets/images/vistaproductos/pegacola/MILCARCITO-PEGACOLA.png';
import pegacola1L from '../assets/images/vistaproductos/pegacola/PEGACOLA-1-L.png';
import pegacola250ml from '../assets/images/vistaproductos/pegacola/PEGACOLA-250-ML.png';
import pegacola40ml from '../assets/images/vistaproductos/pegacola/PEGACOLA-40-ML.png';
import pegacola500ml from '../assets/images/vistaproductos/pegacola/PEGACOLA-500-ML.png';
import pegacola80ml from '../assets/images/vistaproductos/pegacola/PEGACOLA-80-ML.png';
import usandoPegacola from '../assets/images/vistaproductos/pegacola/USANDO-PEGACOLA.png';
import fondoSilicona from '../assets/images/vistaproductos/siliconaLiquida/FONDO-SILICONA-LIQUIDA.png';
import milcarcitoSilicona from '../assets/images/vistaproductos/siliconaLiquida/MILCARCITO-SILICONA-LIQUIDA.png';
import silicona1L from '../assets/images/vistaproductos/siliconaLiquida/SILICONA-1-L.png';
import silicona100ml from '../assets/images/vistaproductos/siliconaLiquida/SILICONA-100-ML.png';
import silicona250ml from '../assets/images/vistaproductos/siliconaLiquida/SILICONA-250-ML.png';
import silicona30ml from '../assets/images/vistaproductos/siliconaLiquida/SILICONA-30-ML.png';
import silicona500ml from '../assets/images/vistaproductos/siliconaLiquida/SILICONA-500-ML.png';
import usandoSilicona from '../assets/images/vistaproductos/siliconaLiquida/USANDO-SILICONA-LIQUIDA.png';
import { SITE } from '../config/site';
import type { GlueTypesContent, NeedsContent, ProductsHeroContent } from '../types/content';

/**
 * Datos de la sección "Un pegamento para cada necesidad".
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
			href: `${SITE.routes.catalog}#pegacola`,
			imageSrc: pegacolaImg,
			borderSrc: pegacolaBorderImg,
			logoSrc: pegacolaNavLogo,
			alt: 'Botella de Pegacola Milcar 40 ml',
		},
		{
			id: 'fixocola',
			name: 'FIXOCOLA',
			subtitle: 'Escolar - Manualidades',
			shape: 'fixocola',
			href: `${SITE.routes.catalog}#fixocola`,
			imageSrc: fixocolaImg,
			borderSrc: fixocolaBorderImg,
			logoSrc: fixocolaNavLogo,
			alt: 'Botella de Fixocola Milcar 40 ml',
		},
		{
			id: 'silicona-liquida',
			name: 'SILICONA LÍQUIDA',
			subtitle: 'Para superficies exigentes',
			shape: 'silicona',
			href: `${SITE.routes.catalog}#silicona`,
			imageSrc: siliconaImg,
			borderSrc: siliconaBorderImg,
			logoSrc: siliconaNavLogo,
			alt: 'Botella de Silicona Líquida Milcar 30 ml',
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
	backgroundSrc: fondoBannerHero,
	backgroundAlt: 'Fondo de portada de productos Milcar Creativa',
	leftVisual: {
		src: manoPegacolaHero,
		alt: 'Mano sosteniendo Pegacola Milcar',
		placeholderShape: 'pegacola',
	},
	rightVisual: {
		src: manoSiliconaHero,
		alt: 'Mano sosteniendo Silicona Líquida Milcar',
		placeholderShape: 'silicona',
	},
	categories: [
		{
			id: 'pegacola',
			label: 'PEGACOLA',
			href: `${SITE.routes.catalog}#pegacola`,
		},
		{
			id: 'fixocola',
			label: 'FIXOCOLA',
			href: `${SITE.routes.catalog}#fixocola`,
		},
		{
			id: 'silicona-liquida',
			label: 'SILICONA LÍQUIDA',
			href: `${SITE.routes.catalog}#silicona`,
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
			logoSrc: pegacolaNavLogo,
			registered: true,
			subtitle: 'Escolar - Manualidades',
			brandColor: 'red',
			shadowSide: 'right',
			titleAlign: 'center',
			imagePosition: 'left',
			imageSrc: manoPegacolaHero,
			alt: 'Mano sosteniendo Pegacola Milcar',
			placeholderShape: 'pegacola',
			whatIs: 'PEGAMENTO BLANCO DE BASE ACUOSA',
			features: ['FÁCIL DE APLICAR', 'NO TÓXICO', 'LAVABLE'],
			sectionBackgroundSrc: fondoPegacola,
			sizes: {
				title: '5 TAMAÑOS\nPARA ELEGIR',
				subtitle: 'la cantidad ideal para cada proyecto.',
				showMascot: true,
				mascotSrc: milcarcitoPegacola,
				items: [
					{ label: '40 ml', scale: 0.62, imageSrc: pegacola40ml, alt: 'Pegacola 40 ml' },
					{ label: '80 ml', scale: 0.74, imageSrc: pegacola80ml, alt: 'Pegacola 80 ml' },
					{ label: '250 ml', scale: 0.88, imageSrc: pegacola250ml, alt: 'Pegacola 250 ml' },
					{ label: '500 ml', scale: 1.04, imageSrc: pegacola500ml, alt: 'Pegacola 500 ml' },
					{ label: '1 L', scale: 1.18, imageSrc: pegacola1L, alt: 'Pegacola 1 L' },
				],
			},
			idealFor: {
				heading: 'IDEAL PARA',
				lines: ['MATERIALES POROSOS', 'PAPEL - CARTULINA', 'CARTÓN'],
				imageSrc: usandoPegacola,
				alt: 'Manos aplicando Pegacola sobre cartulina y papel',
			},
		},
		{
			id: 'fixocola',
			brandName: 'FIXOCOLA',
			logoSrc: fixocolaNavLogo,
			registered: true,
			subtitle: 'Escolar - Manualidades',
			brandColor: 'orange',
			shadowSide: 'right',
			titleAlign: 'center',
			imagePosition: 'left',
			imageSrc: manoFixocolaHero,
			alt: 'Mano sosteniendo Fixocola Milcar',
			placeholderShape: 'fixocola',
			whatIs: 'ADHESIVO LÍQUIDO BASE PVA CON ALCOHOL',
			features: ['NO TÓXICO', 'FÁCIL DE APLICAR', 'LIBRE DE METANOL', 'SECADO PRÁCTICO'],
			sectionBackgroundSrc: fondoFixocola,
			sizes: {
				title: 'TENEMOS 5\nPRESENTACIONES',
				subtitle: 'para cada necesidad.',
				showMascot: true,
				mascotSrc: milcarcitoFixocola,
				items: [
					{ label: '40 ml', scale: 0.62, imageSrc: fixocola40ml, alt: 'Fixocola 40 ml' },
					{ label: '80 ml', scale: 0.74, imageSrc: fixocola80ml, alt: 'Fixocola 80 ml' },
					{ label: '250 ml', scale: 0.88, imageSrc: fixocola250ml, alt: 'Fixocola 250 ml' },
					{ label: '455 ml', scale: 1.04, imageSrc: fixocola455ml, alt: 'Fixocola 455 ml' },
					{ label: '950 ml', scale: 1.18, imageSrc: fixocola950ml, alt: 'Fixocola 950 ml' },
				],
			},
			idealFor: {
				heading: 'IDEAL PARA',
				lines: ['CARTÓN - PLASTOFORMO', 'PAPEL - GOMA EVA'],
				imageSrc: usandoFixocola,
				alt: 'Mano aplicando Fixocola sobre goma eva y plastoformo',
			},
		},
		{
			id: 'silicona',
			brandName: 'SILICONA LÍQUIDA',
			logoSrc: siliconaNavLogo,
			registered: false,
			subtitle: 'PARA SUPERFICIES EXIGENTES',
			brandColor: 'orange',
			shadowSide: 'right',
			titleAlign: 'center',
			imagePosition: 'left',
			imageSrc: manoSiliconaLeft,
			alt: 'Mano sosteniendo Silicona Líquida Milcar',
			placeholderShape: 'silicona',
			whatIs: 'ADHESIVO DE UNIÓN TRANSPARENTE, FLEXIBLE Y RESISTENTE',
			features: [
				'NO TÓXICO',
				'PEGAMENTO MULTIUSO',
				'LIBRE DE METANOL',
				'ÚTIL PARA REPARACIONES',
			],
			sectionBackgroundSrc: fondoSilicona,
			sizes: {
				title: '5 TAMAÑOS\nPARA ADAPTARSE',
				subtitle: 'a tus necesidades.',
				showMascot: true,
				mascotSrc: milcarcitoSilicona,
				items: [
					{ label: '30 ml', scale: 0.62, imageSrc: silicona30ml, alt: 'Silicona Líquida 30 ml' },
					{ label: '100 ml', scale: 0.74, imageSrc: silicona100ml, alt: 'Silicona Líquida 100 ml' },
					{ label: '250 ml', scale: 0.88, imageSrc: silicona250ml, alt: 'Silicona Líquida 250 ml' },
					{ label: '500 ml', scale: 1.04, imageSrc: silicona500ml, alt: 'Silicona Líquida 500 ml' },
					{ label: '1 L', scale: 1.18, imageSrc: silicona1L, alt: 'Silicona Líquida 1 L' },
				],
			},
			idealFor: {
				heading: 'IDEAL PARA',
				lines: [
					'CARTÓN - PLÁSTICO - VIDRIO',
					'CUERO - MADERA - TELA',
					'PAPEL - GOMA EVA',
				],
				imageSrc: usandoSilicona,
				alt: 'Manos aplicando Silicona Líquida sobre tela',
			},
		},
	],
};

/**
 * Fichas resumidas de "Tipos de Pegamentos" mostradas en `/productos`
 * (sin presentaciones ni bloques "IDEAL PARA", que viven en `/catalogo`).
 */
export const glueTypesOverviewContent: GlueTypesContent = {
	title: 'TIPOS DE PEGAMENTOS',
	whatIsHeading: '¿QUÉ ES?',
	items: [
		{
			id: 'pegacola',
			brandName: 'PEGACOLA',
			logoSrc: pegacolaNavLogo,
			registered: true,
			subtitle: 'Escolar - Manualidades',
			brandColor: 'red',
			shadowSide: 'right',
			titleAlign: 'center',
			imagePosition: 'left',
			imageSrc: manoPegacolaHero,
			alt: 'Mano sosteniendo Pegacola Milcar',
			placeholderShape: 'pegacola',
			whatIs: 'PEGAMENTO BLANCO DE BASE ACUOSA',
			features: ['FÁCIL DE APLICAR', 'NO TÓXICO', 'LAVABLE'],
		},
		{
			id: 'fixocola',
			brandName: 'FIXOCOLA',
			logoSrc: fixocolaNavLogo,
			registered: true,
			subtitle: 'Escolar - Manualidades',
			brandColor: 'orange',
			shadowSide: 'left',
			titleAlign: 'left',
			imagePosition: 'center',
			imageSrc: manoFixocolaTop,
			alt: 'Mano sosteniendo Fixocola Milcar desde la tapa',
			placeholderShape: 'fixocola',
			whatIs: 'ADHESIVO LÍQUIDO BASE PVA CON ALCOHOL',
			features: ['NO TÓXICO', 'LIBRE DE METANOL', 'FÁCIL DE APLICAR', 'SECADO PRÁCTICO'],
		},
		{
			id: 'silicona',
			brandName: 'SILICONA LÍQUIDA',
			logoSrc: siliconaNavLogo,
			registered: false,
			subtitle: 'PARA SUPERFICIES EXIGENTES',
			brandColor: 'orange',
			shadowSide: 'right',
			titleAlign: 'center',
			imagePosition: 'right',
			imageSrc: manoSiliconaHero,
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


