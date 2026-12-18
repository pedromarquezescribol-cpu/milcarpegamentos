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

| Sección / Uso | Carpeta destino | Archivo de datos a actualizar | Estado actual |
|---|---|---|---|
| Portada principal `/` (desktop y `mobileSrc` opcional, `composed` o `feature`) | `src/assets/images/hero/` | `src/data/hero.ts` | Placeholders Unsplash |
| Miniaturas verticales "Aprende con Milcar" + URLs reales de YouTube | `src/assets/images/learn/` | `src/data/learn.ts` | Placeholders Unsplash + videos demo |
| Mascota oficial Milcarcito (`milcarcito-1.png` y `milcarcito-2.png`) | `src/assets/images/mascota/` | `src/components/ui/Mascot.astro` | **Ya integrado (WebP en build)** |
| Envases de "Un pegamento para cada necesidad" | `src/assets/images/products/` | `src/data/products.ts` (`needsContent`) | Placeholders SVG |
| Portada de `/productos` (fondo, `mobileBackgroundSrc` y visuales laterales) | `src/assets/images/hero/` y `products/` | `src/data/products.ts` (`productsHeroContent`) | Fondo claro + placeholders SVG |
| Fichas "Tipos de Pegamentos" (mano + botella, 5 tamaños y "IDEAL PARA") | `src/assets/images/products/` | `src/data/products.ts` (`glueTypesContent`) | Placeholders SVG |
| Logotipo definitivo de Milcar (si reemplaza el vectorial) | `src/assets/images/logos/` | `src/components/ui/MilcarLogo.astro` | Vectorial SVG |

## Estructura principal

- `src/config/site.ts` — configuración global de marca, rutas, enlaces, SEO e intervalos.
- `src/styles/global.css` — tokens de color y tipografía (`@theme`: Montserrat 600–900) y `@view-transition`.
- `src/layouts/Layout.astro` — documento base con `Navbar`, `Footer`, `PUBLIC_NOINDEX` y `VideoModal`.
- `src/lib/images.ts` — índice `import.meta.glob` para resolver rutas de `src/assets/` a WebP.
- `src/components/ui/PaintIntroOverlay.astro` — telón inicial de entrada solo en `/` (primera carga o `reload`).
- `src/components/sections/HeroCarousel.astro` — carrusel de portada (imagen simple, `composed` o `feature`), 5 s, flechas verdes.
- `src/components/sections/LearnSection.astro` — slider infinito en bucle continuo con modal nativo `<dialog>` de YouTube.
- `src/components/sections/ProductsHero.astro` — portada fija animada de `/productos` con sello Industria Nacional y botones `category-drop`.
- `src/pages/index.astro`, `src/pages/productos.astro`, `src/pages/404.astro` — rutas estáticas.
- `public/.htaccess` y `.env.dev` — configuración para Hostinger (HTTPS, caché, `404.html` y `noindex` en dev).
