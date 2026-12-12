import type { NavLink, SeoMeta, SocialLink } from '../types/content';

/** Rutas y textos globales. Cambia aquí, no en los componentes. */
export const SITE = {
	/** Marca protagonista de la web. */
	name: 'Milcar Creativa',
	/** Empresa matriz, dueña de la marca. */
	parent: 'Milcar',
	/** Nombre que muestra la pestaña del navegador. */
	browserTitle: 'milcarpegamentos',
	lang: 'es',
	year: 2026,
	/** Razón social que aparece en el footer. */
	legalName: 'Escribol S.A.',
	/** Crédito de creación del sitio. */
	credit: 'Escribol S.A.',
	contact: {
		label: 'Contáctanos',
		/** TODO: reemplazar por el enlace real de WhatsApp. */
		whatsapp: '#contacto',
	},
	routes: {
		home: '/',
		products: '/productos',
	},
} as const;

/** Tiempo entre slides de la portada. */
export const heroCarousel = {
	intervalMs: 5000,
} as const;

export const navLinks: NavLink[] = [
	{ href: SITE.routes.home, label: 'INICIO' },
	{ href: SITE.routes.products, label: 'PRODUCTOS' },
];

/** TODO: reemplazar por los enlaces reales de redes sociales. */
export const socialLinks: SocialLink[] = [
	{ platform: 'youtube', label: 'YouTube', href: '#redes' },
	{ platform: 'instagram', label: 'Instagram', href: '#redes' },
	{ platform: 'facebook', label: 'Facebook', href: '#redes' },
	{ platform: 'tiktok', label: 'TikTok', href: '#redes' },
];

export const seo: Record<'default' | 'home' | 'products', SeoMeta> = {
	default: {
		title: SITE.browserTitle,
		description:
			'Pegamentos escolares y para manualidades Milcar Creativa: Pegacola, Fixocola y Silicona Líquida.',
	},
	home: {
		title: SITE.browserTitle,
		description:
			'Pegacola, Fixocola y Silicona Líquida de Milcar Creativa para uso escolar, manualidades y superficies exigentes.',
	},
	products: {
		title: `Productos | ${SITE.browserTitle}`,
		description: 'Catálogo de pegamentos Milcar Creativa: Pegacola, Fixocola y Silicona Líquida.',
	},
};
