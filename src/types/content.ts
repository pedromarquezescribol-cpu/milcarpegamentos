import type { ImageMetadata } from 'astro';

/** Contratos compartidos de navegación, SEO y secciones de la landing. */

/**
 * Fuente de imagen compatible con assets locales optimizados (`ImageMetadata`
 * convertido a WebP en build) o URLs/rutas string provisionales.
 */
export type ImageSource = ImageMetadata | string;

/* --- Navegación, SEO y enlaces globales --- */

export interface NavLink {
	href: string;
	label: string;
}

export interface SeoMeta {
	title: string;
	description: string;
}

export type SocialPlatform = 'youtube' | 'instagram' | 'facebook' | 'tiktok';

/** Enlace a una red social mostrada en la sección institucional de Milcar. */
export interface SocialLink {
	platform: SocialPlatform;
	label: string;
	href: string;
}

/* --- Portada --- */

export interface HeroImageSlide {
	kind?: 'image';
	src: ImageSource;
	mobileSrc?: ImageSource | null;
	alt: string;
}

export interface HeroOverviewSlide {
	kind: 'overview';
	backgroundSrc: ImageSource;
	waveSrc: ImageSource;
	cornerLogoSrc: ImageSource;
	fixocolaSrc: ImageSource;
	pegacolaSrc: ImageSource;
	siliconaSrc: ImageSource;
	alt: string;
}

export interface HeroProductFeatureSlide {
	kind: 'product-feature';
	backgroundSrc: ImageSource;
	waveSrc: ImageSource;
	cornerLogoSrc: ImageSource;
	handVisualSrc: ImageSource;
	brandName: string;
	registered?: boolean;
	brandSubtitle: string;
	brandColor: 'red' | 'orange';
	subtitleColor?: 'red' | 'orange' | 'ink';
	stackedTitle?: boolean;
	idealHeading: string;
	idealLines: string[];
	arrowVariant: 'striped' | 'loop' | 'dashed';
	alt: string;
}

export type HeroSlide = HeroImageSlide | HeroOverviewSlide | HeroProductFeatureSlide;

/* --- Aprende con Milcar --- */

/** Tarjeta de video que se abre en el modal nativo de YouTube. */
export interface LearnVideo {
	id: string;
	title: string;
	/** Imagen local/URL opcional; si es `null` o se omite, usa la miniatura de YouTube. */
	thumbnail?: ImageSource | null;
	alt: string;
	/** URL completa de YouTube (`watch`, `youtu.be`, `shorts`) o ID de 11 caracteres. */
	href: string;
}

/** Contenido completo de la sección "Aprende con Milcar". */
export interface LearnContent {
	title: string;
	subtitle: string;
	ctaLabel: string;
	videos: LearnVideo[];
}

/* --- Historia / Desde 2021 --- */

/** Bloque institucional "Desde 2021" con la mascota y descripción de la línea. */
export interface StoryBlock {
	badgeTitle: string;
	title: string;
	paragraphs: string[];
}

/* --- Pegamentos / Un pegamento para cada necesidad --- */

export type BottleShape = 'pegacola' | 'fixocola' | 'silicona';

export interface GlueProduct {
	id: string;
	name: string;
	subtitle: string;
	shape: BottleShape;
	href: string;
	/** Imagen local optimizada (`ImageMetadata`), URL o `null` mientras se use el placeholder SVG. */
	imageSrc: ImageSource | null;
	/** Imagen de contorno naranja (`BORDE-*.png`) superpuesta al envase. */
	borderSrc?: ImageSource | null;
	/** Logotipo de la línea mostrado al hacer hover sobre el envase. */
	logoSrc?: ImageSource | null;
	alt: string;
}

export interface NeedsContent {
	title: string;
	ctaLabel: string;
	products: GlueProduct[];
}

/* --- Cierre institucional de Milcar --- */

export interface MilcarSectionContent {
	description: string;
	menuTitle: string;
	socialTitle: string;
	backToTopLabel: string;
}

/* --- Portada de `/productos` --- */

export interface ProductCategory {
	id: string;
	label: string;
	href: string;
}

export interface ProductHeroSideVisual {
	/** Imagen local optimizada (`ImageMetadata`), URL o `null` mientras se use el placeholder SVG. */
	src: ImageSource | null;
	alt: string;
	placeholderShape: BottleShape;
}

export interface ProductsHeroContent {
	title: string;
	/** Imagen de fondo fija opcional (`null` usa fondo claro provisional). */
	backgroundSrc: ImageSource | null;
	/** Fondo vertical opcional exclusivo para móvil (`< 640px`). */
	mobileBackgroundSrc?: ImageSource | null;
	backgroundAlt: string;
	leftVisual: ProductHeroSideVisual;
	rightVisual: ProductHeroSideVisual;
	categories: ProductCategory[];
}

/* --- Tipos de pegamentos en `/productos` --- */

export interface GlueSizeOption {
	label: string;
	/** Escala visual relativa (0.65 a 1.15) para el placeholder cuando no hay foto final. */
	scale: number;
	imageSrc: ImageSource | null;
	alt: string;
}

export interface GlueSizesBlock {
	title: string;
	subtitle: string;
	showMascot?: boolean;
	mascotSrc?: ImageSource | null;
	items: GlueSizeOption[];
}

export interface GlueIdealForBlock {
	heading: string;
	lines: string[];
	/** Foto optimizada (manos aplicando el pegamento) o `null` para placeholder. */
	imageSrc: ImageSource | null;
	alt: string;
}

export interface GlueTypeItem {
	id: string;
	brandName: string;
	/** Logotipo oficial (`src/assets/images/navbar/*.png`) montado sobre el borde superior. */
	logoSrc?: ImageSource | null;
	registered?: boolean;
	subtitle: string;
	brandColor: 'red' | 'orange';
	shadowSide: 'left' | 'right';
	titleAlign: 'center' | 'left';
	imagePosition: 'left' | 'center' | 'right';
	/** Foto optimizada (mano + botella) o `null` mientras se use placeholder. */
	imageSrc: ImageSource | null;
	alt: string;
	placeholderShape: BottleShape;
	whatIs: string;
	features: string[];
	/** Fondo decorativo opcional detrás del bloque completo del producto. */
	sectionBackgroundSrc?: ImageSource | null;
	/** Sub-bloque opcional de presentaciones/tamaños debajo de la ficha. */
	sizes?: GlueSizesBlock;
	/** Sub-bloque opcional de aplicación ("IDEAL PARA...") debajo de los tamaños. */
	idealFor?: GlueIdealForBlock;
}

export interface GlueTypesContent {
	title: string;
	whatIsHeading: string;
	items: GlueTypeItem[];
}





