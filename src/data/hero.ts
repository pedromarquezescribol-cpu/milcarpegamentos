import fixocolaBottle from '../assets/images/CarrouselInicio/1-FIXOCOLA.png';
import bgSlide1 from '../assets/images/CarrouselInicio/1-FONDO.png';
import pegacolaBottle from '../assets/images/CarrouselInicio/1-PEGACOLA.png';
import siliconaBottle from '../assets/images/CarrouselInicio/1-SILICONA-LIQUIDA.png';
import bgSlide2 from '../assets/images/CarrouselInicio/2-FONDO.png';
import handPegacola from '../assets/images/CarrouselInicio/2-MANO-PEGACOLA.png';
import bgSlide3 from '../assets/images/CarrouselInicio/3-FONDO.png';
import handFixocola from '../assets/images/CarrouselInicio/3-MANO-FIXOCOLA.png';
import bgSlide4 from '../assets/images/CarrouselInicio/4-FONDO-.png';
import handSilicona from '../assets/images/CarrouselInicio/4-MANO-SILICONA.png';
import waveOrange from '../assets/images/CarrouselInicio/FRANJA-NARANJA-.png';
import logoMilcarCreativa from '../assets/images/CarrouselInicio/MILCAR-CREATIVA.png';
import logoMilcar from '../assets/images/CarrouselInicio/_MILCAR.png';
import type { HeroSlide } from '../types/content';

/**
 * Slides compuestos de la portada principal (`/`), replicando los 4 artes
 * oficiales de marketing con capas animadas en CSS puro.
 */
export const heroSlides: HeroSlide[] = [
	{
		kind: 'overview',
		backgroundSrc: bgSlide1,
		waveSrc: waveOrange,
		cornerLogoSrc: logoMilcar,
		fixocolaSrc: fixocolaBottle,
		pegacolaSrc: pegacolaBottle,
		siliconaSrc: siliconaBottle,
		alt: 'Línea de pegamentos Milcar: Fixocola, Pegacola y Silicona Líquida',
	},
	{
		kind: 'product-feature',
		backgroundSrc: bgSlide2,
		waveSrc: waveOrange,
		cornerLogoSrc: logoMilcarCreativa,
		handVisualSrc: handPegacola,
		brandName: 'PEGACOLA',
		registered: true,
		brandSubtitle: 'Escolar - Manualidades',
		brandColor: 'red',
		subtitleColor: 'red',
		idealHeading: 'IDEAL PARA',
		idealLines: ['MATERIALES POROSOS', 'PAPEL - CARTULINA', 'CARTÓN'],
		arrowVariant: 'striped',
		alt: 'Pegacola Milcar Creativa ideal para papel, cartulina y cartón',
	},
	{
		kind: 'product-feature',
		backgroundSrc: bgSlide3,
		waveSrc: waveOrange,
		cornerLogoSrc: logoMilcarCreativa,
		handVisualSrc: handFixocola,
		brandName: 'FIXOCOLA',
		registered: true,
		brandSubtitle: 'Escolar - Manualidades',
		brandColor: 'orange',
		subtitleColor: 'orange',
		idealHeading: 'IDEAL PARA',
		idealLines: ['CARTÓN - PLASTOFORMO', 'PAPEL - GOMA EVA'],
		arrowVariant: 'loop',
		alt: 'Fixocola Milcar Creativa ideal para cartón, plastoformo, papel y goma eva',
	},
	{
		kind: 'product-feature',
		backgroundSrc: bgSlide4,
		waveSrc: waveOrange,
		cornerLogoSrc: logoMilcar,
		handVisualSrc: handSilicona,
		brandName: 'SILICONA LÍQUIDA',
		registered: false,
		brandSubtitle: 'PARA SUPERFICIES EXIGENTES',
		brandColor: 'orange',
		subtitleColor: 'ink',
		stackedTitle: true,
		idealHeading: 'IDEAL PARA',
		idealLines: [
			'CARTÓN - PLÁSTICO - VIDRIO',
			'CUERO - MADERA - TELA',
			'PAPEL - GOMA EVA',
		],
		arrowVariant: 'dashed',
		alt: 'Silicona Líquida Milcar para superficies exigentes',
	},
];
