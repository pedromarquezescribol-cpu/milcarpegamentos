# Imágenes optimizadas (`src/assets/images`)

Colocá aquí las imágenes finales (`.png`, `.jpg`, `.jpeg`, `.webp`) que envíe marketing:

- `hero/` — Banners de la portada principal (`src/data/hero.ts`) y fondo de `/productos`.
- `learn/` — Miniaturas verticales de "Aprende con Milcar" (`src/data/learn.ts`).
- `products/` — Fotos sin fondo de botellas, manos aplicando y presentaciones (`src/data/products.ts`).
- `logos/` — Logotipo definitivo de Milcar y mascota sin fondo.

Al importarlas en `src/data/*.ts` (ej. `import pegacolaImg from '../assets/images/products/pegacola.png'`),
Astro y `<AssetImage />` las convierten automáticamente a **WebP** optimizado al ejecutar `pnpm run build`.
