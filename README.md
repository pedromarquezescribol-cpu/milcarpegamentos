# Milcar Pegamentos (`milcarpegamentos`)

Landing estática para la línea de pegamentos **Milcar Creativa** (**Pegacola**, **Fixocola** y **Silicona Líquida**), construida con **Astro 7**, **Tailwind CSS v4** y **TypeScript**.

## Requisitos y comandos

- Node.js `>=22.23.4`
- `pnpm install`

```sh
pnpm astro dev --background   # inicia el servidor de desarrollo en segundo plano (puerto 4321)
pnpm astro dev status         # verifica estado del servidor
pnpm astro dev stop           # detiene el servidor en segundo plano
pnpm run check                # verificación de tipos con astro check (TypeScript 6)
pnpm run build                # genera el sitio estático de producción en dist/
pnpm run build:dev            # genera dist/ con PUBLIC_NOINDEX=true (.env.dev)
```

## Dónde colocar los artes finales de marketing

Todas las imágenes que entregue diseño gráfico (`.png`, `.jpg`, `.jpeg`, `.webp`) se guardan dentro de `src/assets/images/` y se referencian por ruta string (ej. `'/src/assets/images/products/pegacola.png'`) o import estático en `src/data/*.ts`. `src/lib/images.ts` + `<AssetImage />` las convierten automáticamente a **WebP** optimizado durante `pnpm run build` (y soportan `mobileSrc` vía `<picture>` nativo sin JS).

| Sección / Uso | Carpeta destino | Archivo de datos / componente | Estado actual |
|---|---|---|---|
| Portada principal `/` (4 slides compuestos) | `src/assets/images/CarrouselInicio/` | `src/data/hero.ts` + `HeroCarousel.astro` | **Integrado (WebP en build)** |
| Logos del Navbar | `src/assets/images/navbar/` | `src/components/layout/Navbar.astro` | **Integrado (WebP en build)** |
| Flechas de carruseles y secciones (`1.png`–`8.png`) | `src/assets/images/flechas/` | `ArrowIcon.astro`, `HeroCarousel.astro`, `NeedsSection.astro`, `GlueTypesSection.astro`, `GlueSizesBlock.astro` | **Integrado (WebP en build)** |
| Fondo papel y fondo de inicio | `src/assets/images/fondos/` | `NeedsSection.astro`, `GlueTypeCard.astro`, `index.astro` (`FONDO-INICIO.png`) | **Integrado (WebP en build)** |
| Mascota oficial Milcarcito (`milcarcito-1.png` y `milcarcito-2.png`) | `src/assets/images/mascota/` | `src/components/ui/Mascot.astro` | **Integrado (WebP en build)** |
| Logotipo definitivo de Milcar (`milcar-logo-grande.png`) | `src/assets/images/logos/` | `src/components/ui/MilcarLogo.astro` | **Integrado (WebP en build)** |
| Videos "Aprende con Milcar" (miniatura automática de YouTube) | `src/assets/images/learn/` | `src/data/learn.ts` | Video real `B_rgGFDYOK4` + miniaturas YouTube |
| Envases de "Un pegamento para cada necesidad" | `src/assets/images/products/` | `src/data/products.ts` (`needsContent`) | **Integrado (WebP en build)** |
| Portada y fondo de `/productos` | `src/assets/images/vistaproductos/` | `src/data/products.ts` (`productsHeroContent`), `ProductsHero.astro`, `productos.astro` | **Integrado (WebP en build)** |
| Fichas "Tipos de Pegamentos" (`Pegacola`, `Fixocola`, `Silicona Líquida`) | `src/assets/images/vistaproductos/` | `src/data/products.ts` (`glueTypesContent`) | **Integrado (WebP en build)** |

## Estructura principal

- `src/config/site.ts` — configuración global de marca, rutas, enlaces, SEO e intervalos.
- `src/styles/global.css` — tokens de color y tipografía (`@theme`: Montserrat 600–900) y `@view-transition`.
- `src/layouts/Layout.astro` — documento base con `Navbar`, `Footer`, `PUBLIC_NOINDEX` y `VideoModal`.
- `src/lib/images.ts` — índice `import.meta.glob` para resolver rutas de `src/assets/` a WebP.
- `src/components/ui/PaintIntroOverlay.astro` — telón inicial de entrada solo en `/` (primera carga o `reload`).
- `src/components/sections/HeroCarousel.astro` — carrusel de portada (imagen simple, `composed` o `feature`), 5 s, flechas verdes.
- `src/components/sections/LearnSection.astro` — slider infinito en bucle continuo con modal nativo `<dialog>` de YouTube.
- `src/components/sections/ProductsHero.astro` — portada fija animada de `/productos` con botones `category-drop`.
- `src/components/sections/GlueCatalogCarousel.astro` — carrusel completo de `/catalogo` (muestra un pegamento a la vez con flechas verdes).
- `src/pages/index.astro`, `src/pages/productos.astro`, `src/pages/catalogo.astro`, `src/pages/404.astro` — rutas estáticas.
- `public/.htaccess` y `.env.dev` — configuración para Hostinger (HTTPS, caché, `404.html` y `noindex` en dev).
