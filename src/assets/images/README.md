# Imágenes optimizadas (`src/assets/images`)

Colocá aquí las imágenes finales (`.png`, `.jpg`, `.jpeg`, `.webp`) que envíe marketing:

- `CarrouselInicio/` — Capas y fondos de los 4 slides de la portada principal (`src/data/hero.ts`).
- `flechas/` — Flechas oficiales (`1.png`–`8.png`) para carruseles (`4.png` rotada 180° en siguiente) y acentos visuales.
- `fondos/` — Textura `FONDO-PAPEL.png` aplicada en tarjetas principales.
- `navbar/` — Logos oficiales del navbar (`PEGACOLA.png`, `FIXOCOLA.png`, `SILICONA-LÍQUIDA.png`).
- `logos/` — Logotipo definitivo de Milcar (`milcar-logo-grande.png`).
- `mascota/` — Mascota oficial (`milcarcito-1.png` y `milcarcito-2.png`).
- `hero/` — Fondo de `/productos` cuando marketing lo entregue.
- `learn/` — Miniaturas verticales opcionales de "Aprende con Milcar" (`src/data/learn.ts`).
- `products/` — Fotos sin fondo de botellas, manos aplicando y presentaciones (`src/data/products.ts`).

Al importarlas o referenciarlas, Astro y `<AssetImage />` las convierten automáticamente a **WebP** optimizado al ejecutar `pnpm run build`.
