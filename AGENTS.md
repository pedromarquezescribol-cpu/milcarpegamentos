# AGENTS.md — reglas para editar este proyecto

Landing estática de **Milcar Creativa / Pegamentos** (Pegacola, Fixocola y Silicona Líquida), una línea de **Milcar**.
Astro 7 + Tailwind 4 + TypeScript. Sin frameworks de UI y sin librerías de
animación. Todo el contenido visible y los comentarios de código van en español.

> **Estado actual (diciembre 2026):** proyecto inicializado tomando como
> referencia la arquitectura de `../webexample` (prohibido editar `../webexample`).
> Hoy existen el **navbar**, el **footer**, el `Layout` con el modal nativo de
> YouTube, la portada completa con el **carrusel hero** (`HeroCarousel.astro`),
> **“Aprende con Milcar”** (`LearnSection.astro`), **“Desde 2021”**
> (`HistorySection.astro` con mascota SVG provisional), **“Un pegamento para
> cada necesidad”** (`NeedsSection.astro` con botellas SVG provisionales y
> hover con nombre y `VER MÁS`), el **cierre institucional de Milcar**
> (`MilcarSection.astro`) y `/productos` con la **portada fija animada**
> (`ProductsHero.astro`) y las fichas de **“Tipos de Pegamentos”**
> (`GlueTypesSection.astro`), con botones cuadrados de sombra desplazada
> según la línea gráfica de pegamentos.

Leé `README.md` para el mapa general; este archivo contiene las **reglas de
trabajo** y las decisiones que no conviene revertir sin permiso.

## 1. Comandos y entorno

- Node recomendado: `>=22.23.4` (Astro 7.5.1).
- pnpm: hay `pnpm-lock.yaml`. Instalación: `pnpm install`.
- Servidor en segundo plano (obligatorio usar `--background`):

  ```sh
  pnpm astro dev --background
  pnpm astro dev status
  pnpm astro dev logs
  pnpm astro dev stop
  ```

- No levantar un segundo servidor mientras el background siga activo: conflicto
  en el puerto 4321.
- Verificación obligatoria antes de dar por terminado un cambio:

  ```sh
  pnpm run build      # genera dist/ estático
  pnpm run build:dev  # genera dist/ con PUBLIC_NOINDEX=true (.env.dev)
  pnpm run check      # verificación de tipos con astro check (TypeScript 6)
  ```

## 2. Documentación oficial de Astro

- Documentación completa: https://docs.astro.build
- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## 3. Estructura actual

```text
src/
├── assets/images/           imágenes finales (PNG/JPG → WebP automático en build)
│   ├── CarrouselInicio/     artes compuestos de los 4 slides de portada (`/`)
│   ├── flechas/             flechas oficiales (`1.png`–`8.png`) usadas en carruseles y secciones
│   ├── fondos/              textura `FONDO-PAPEL.png` para tarjetas principales
│   ├── hero/                fondo de `/productos`
│   ├── learn/               miniaturas verticales de "Aprende con Milcar" (o YouTube automático)
│   ├── logos/               logotipo definitivo de Milcar (`milcar-logo-grande.png`)
│   ├── mascota/             `milcarcito-1.png` (presentando) y `milcarcito-2.png` (señalando)
│   ├── navbar/              logos oficiales del navbar (`PEGACOLA`, `FIXOCOLA`, `SILICONA-LÍQUIDA`)
│   └── products/            fotos sin fondo de botellas, manos y tamaños
├── components/layout/
│   ├── Navbar.astro         header naranja con marcas y botones cuadrados
│   └── Footer.astro         footer naranja con texto legal y contacto
├── components/sections/
│   ├── HeroCarousel.astro   portada (imagen simple, composed o feature), auto cada 5 s y flechas verdes
│   ├── LearnSection.astro   "Aprende con Milcar" con slider infinito en bucle continuo
│   ├── HistorySection.astro "Desde 2021" con mascota oficial Milcarcito
│   ├── NeedsSection.astro   "Un pegamento para cada necesidad" (2 cols móvil, 3 cols desktop)
│   ├── MilcarSection.astro  cierre institucional de Milcar
│   ├── ProductsHero.astro   portada fija animada de /productos
│   ├── GlueTypesOverviewSection.astro 3 fichas resumidas de tipos de pegamentos en /productos
│   └── GlueCatalogCarousel.astro carrusel completo de /catalogo (Pegacola, Fixocola, Silicona Líquida)
├── components/ui/
│   ├── ArrowIcon.astro      flecha reutilizable para carruseles
│   ├── AssetImage.astro     optimiza a WebP (`src/assets/`) y soporta `mobileSrc` vía `<picture>`
│   ├── BottlePlaceholder.astro botella SVG provisional
│   ├── BottleVisual.astro   resuelve imagen optimizada o placeholder SVG
│   ├── GlueCard.astro       tarjeta de producto con contorno naranja y zoom hover
│   ├── GlueIdealForBlock.astro bloque "IDEAL PARA..." debajo de cada ficha
│   ├── GlueSizesBlock.astro bloque de presentaciones/tamaños escalados
│   ├── GlueTypeCard.astro   ficha individual de tipo de pegamento
│   ├── LearnVideoCard.astro tarjeta vertical de video con modal nativo
│   ├── Mascot.astro         mascota oficial (`pointing` / `presenting`)
│   ├── MilcarLogo.astro     logotipo vectorial de Milcar
│   ├── PaintIntroOverlay.astro telón inicial de entrada exclusivo de `/`
│   ├── SectionTitle.astro   título naranja reutilizable con contorno blanco
│   ├── SocialIcon.astro     iconos circulares de redes sociales
│   ├── SquareButton.astro   botón cuadrado reutilizable con sombra verde
│   └── VideoModal.astro     modal nativo <dialog> de YouTube
├── config/site.ts           marca, rutas, navLinks, socialLinks, SEO y tiempos
├── data/                    datos desacoplados (hero, learn, history, milcar, products)
├── layouts/Layout.astro     head, navbar, main, footer, noindex y modal de video
├── lib/                     utilidades puras (images.ts, navigation.ts, youtube.ts)
├── pages/                   index.astro, productos.astro, catalogo.astro y 404.astro
├── scripts/                 interactividad mínima (hero-carousel.ts, learn-carousel.ts, catalog-carousel.ts, paint-intro.ts, video-modal.ts)
├── styles/global.css        tokens de color/fuente y transiciones
└── types/content.ts         contratos compartidos (incluye ImageSource y HeroSlide)
public/                      favicon.ico, M.webp y .htaccess (Hostinger)
```

- **Dependencia correcta:** página → sección (props) → tipos/UI. Las páginas son
  puntos de composición; no deben contener markup largo ni reglas de negocio.
- Cuando se agreguen secciones, cada una va en `src/components/sections/` y
  recibe sus datos por props desde `src/pages/*.astro`.
- Textos largos o reutilizados van en `src/data/`; los textos cortos de una
  sección pueden vivir en el componente.

## 4. Paleta y tipografía

Todo se centraliza en `@theme` dentro de `src/styles/global.css`:

| Token | Valor | Uso |
|---|---|---|
| `--color-brand` | `#FE8300` | primario / navbar |
| `--color-brand-deep` | `#FE6B00` | primario 2 / footer / botones |
| `--color-brand-soft` | `#FFF1DC` | fondo suave auxiliar |
| `--color-brand-green` | `#90D500` | flechas de carrusel / sombra de CTA / hover |
| `--color-brand-yellow` | `#FFC61E` | franja amarilla de la onda |
| `--color-brand-red` | `#D91E28` | acento rojo Pegacola |
| `--color-heading` | `#FE6B00` | títulos |
| `--color-ink` | `#000000` | texto principal |
| `--color-whatsapp` | `#25D366` | icono de WhatsApp |

- Usar las utilidades generadas (`bg-brand`, `text-heading`, `bg-brand-green`,
  etc.). **No hardcodear colores nuevos** en componentes.
- Tipografías en `Layout.astro` y `global.css`:
  - `--font-sans` (`font-sans`): **Montserrat** (600, 700, 800) para cuerpo y botones.
  - `--font-display` (`font-display`): **Montserrat** (900 Black) para títulos con contorno blanco.
  - `--font-hand` (`font-hand`): **Sweetest Cat Ever** con respaldo **Patrick Hand** para detalles manuscritos.

## 5. Decisiones actuales

1. **Botones cuadrados (diferencia clave respecto a `webexample`):** los botones
   de navegación (`INICIO`, `PRODUCTOS`) y los CTA (`VER MÁS`) son **cuadrados /
   rectangulares** (`rounded-[3px]`, mayúsculas, `font-sans font-extrabold`) con
   sombra sólida desplazada:
   - En Navbar: activo y hover en `bg-white text-brand-deep shadow-[3px_3px_0_0_rgba(0,0,0,0.2)]`,
     inactivo en `bg-brand-deep text-white shadow-[3px_3px_0_0_#ffffff]`.
   - En CTA (`VER MÁS`): `bg-brand-deep text-white shadow-[0_4px_0_0_#90D500]`.
2. **Navbar:** fondo `bg-brand`, logos PNG oficiales (`PEGACOLA`, `FIXOCOLA`, `SILICONA-LÍQUIDA`) con halo blanco a la izquierda y botones cuadrados a la derecha.
3. **Footer:** idéntico al de `webexample` (`bg-brand-deep`, texto legal centrado
   y bloque de contacto a la derecha en desktop). `body` usa `flex min-h-screen flex-col`
   y `main` usa `flex flex-1 flex-col` para mantenerlo abajo.
4. **Portada:** `HeroCarousel.astro` ocupa el ancho completo con 4 slides compuestos
   (`src/data/hero.ts` + `src/assets/images/CarrouselInicio/`), animaciones en cola (~1 s
   alternando orden), responsive con `cqw`/`clamp()`, avanza cada **5 s** (`heroCarousel.intervalMs`)
   y usa la flecha circular oficial `flechas/4.png` (rotada 180° para siguiente).
5. **Aprende con Milcar y modal de YouTube:** `LearnSection.astro` muestra el
   título con contorno, subtítulo y una franja `bg-brand-green` con 4 tarjetas
   verticales (`LearnVideoCard.astro`). Al pulsar una tarjeta, `VideoModal.astro`
   abre el reproductor nativo de YouTube (`<iframe>` en `<dialog>`) sin salir de
   la página. Para cargar el material real, editar `src/data/learn.ts`.
6. **Favicon y título:** `public/M.webp` + `public/favicon.ico`, título de pestaña
   `SITE.browserTitle = 'milcarpegamentos'`.
7. **Transiciones:** solo CSS nativo (`@view-transition` en `global.css`).
