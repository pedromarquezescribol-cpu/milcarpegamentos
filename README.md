# Milcar Pegamentos (`milcarpegamentos`)

Landing estática para la línea de pegamentos **Milcar Creativa** (**Pegacola**, **Fixocola** y **Silicona Líquida**), construida con **Astro 7**, **Tailwind CSS v4** y **TypeScript**.

## Requisitos y comandos

- Node.js `>=22.23.4`
- `pnpm install`

```sh
pnpm astro dev --background   # inicia el servidor de desarrollo en segundo plano (puerto 4321)
pnpm astro dev status         # verifica estado del servidor
pnpm astro dev stop           # detiene el servidor en segundo plano
pnpm run check                # verificación de tipos con astro check
pnpm run build                # genera el sitio estático en dist/
```

## Imágenes y optimización SEO (WebP automático)

Las imágenes finales que entregue marketing (`.png`, `.jpg`, `.webp`) se guardan en `src/assets/images/` (`hero/`, `learn/`, `products/`, `logos/`) y se importan directamente en `src/data/*.ts`. El componente `AssetImage.astro` usa `astro:assets` para convertirlas automáticamente a **WebP** optimizado durante `pnpm run build`.

## Estructura principal

- `src/config/site.ts` — configuración global de marca, rutas, enlaces, SEO e intervalos.
- `src/styles/global.css` — tokens de color y tipografía (`@theme`) y `@view-transition`.
- `src/layouts/Layout.astro` — documento base con `Navbar` y `Footer`.
- `src/components/layout/Navbar.astro` — cabecera naranja con las marcas y botones cuadrados.
- `src/components/layout/Footer.astro` — pie de página con texto legal y contacto por WhatsApp.
- `src/components/sections/HeroCarousel.astro` — carrusel de portada con flechas circulares verdes, distintivo Milcar Creativa y botón cuadrado `VER MÁS`.
- `src/data/hero.ts` — slides del carrusel de portada.
- `src/pages/index.astro` — página de inicio (`/`).
- `src/pages/productos.astro` — página de productos (`/productos`).
