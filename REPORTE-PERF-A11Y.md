# Rendimiento y accesibilidad

Rama `codex/perf-a11y-2026-12-04` · mediciones del 4 y 5 de diciembre de 2026 (America/Buenos_Aires).

## Lighthouse móvil

Lighthouse 13.7.0, perfil móvil predeterminado, mismas tres rutas y cuatro categorías. **Antes** corresponde al baseline de producción desde `https://katialafono.cl` de las 23:40–23:42. **Después** corresponde a la tanda de las 00:04 sobre `npm run build` y `npm run start` en `http://127.0.0.1:4381`. Las diferencias entre entornos incluyen el salto a `www` y la latencia de red.

| Página | Perf | A11y | BP | SEO | FCP | LCP | CLS | TBT | TTI |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Inicio (`/`) | 98 → 100 | 96 → 100 | 77 → 73 | 100 → 100 | 1,9 s → 0,9 s | 1,9 s → 0,9 s | 0 → 0 | 10 ms → 10 ms | 4,3 s → 3,4 s |
| Pilar infantil (`/fonoaudiologa-ninos-chillan`) | 98 → 100 | 94 → 100 | 77 → 73 | 100 → 100 | 1,9 s → 0,9 s | 1,9 s → 0,9 s | 0 → 0 | 40 ms → 10 ms | 4,3 s → 3,4 s |
| Landing de voz (`/ads/voz-disfonia-online`) | 91 → 100 | 96 → 100 | 77 → 73 | 66 → 66 | 1,7 s → 0,9 s | 3,4 s → 1,1 s | 0 → 0 | 20 ms → 10 ms | 4,6 s → 3,3 s |

El paso de BP 77 a 73 aparece también en el baseline local. En `next start`, `/_vercel/insights/script.js` devuelve 404 porque el endpoint de Vercel Analytics lo sirve el alojamiento. La auditoría de cookies de terceros también sigue presente.

En producción, la medición adicional por HTTPS directo a `www` dio LCP de 1,1 s en inicio, 1,1 s en pilar y 1,5 s en voz, con cero redirecciones. El baseline desde el dominio raíz atribuyó cerca de 790 ms simulados al 308 y estimó 120, 40 y 130 ms de CSS bloqueante en inicio, pilar y voz, respectivamente.

### Comparación local con el mismo servidor

Se repitió el build base (`e1e1d9e`) y se usaron el mismo Chrome, runner y puerto. Las cifras de transferencia corresponden a la navegación de Lighthouse. La columna de JS propio suma los scripts de Next descargados, incluidos los solicitados por el prefetch, y excluye los scripts de plataformas externas.

| Página | LCP | TTI | JS propio (KiB) | Peticiones prefetch de rutas | CSS bloqueante estimado | JS sin usar estimado |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Inicio | 0,9 s → 0,9 s | 3,8 s → 3,4 s | 154,7 → 140,8 | 14 → 0 | 90 ms → 150 ms | 87 KiB → 90 KiB |
| Pilar infantil | 0,9 s → 0,9 s | 3,6 s → 3,4 s | 151,7 → 141,3 | 4 → 0 | 120 ms → 140 ms | 89 KiB → 89 KiB |
| Landing de voz | 2,0 s → 1,1 s | 3,4 s → 3,3 s | 155,3 → 140,2 | 4 → 0 | 280 ms → 300 ms | 89 KiB → 90 KiB |

En voz, la transferencia del retrato bajó de 18,3 a 13,1 KiB.

En `.perf-a11y/` quedaron los JSON de Lighthouse, las comprobaciones de contraste, los logs de build y la matriz de redirecciones. Con el servidor levantado, la tanda móvil se reproduce con `zsh .perf-a11y/run-lighthouse.zsh http://127.0.0.1:4381 local-verificacion mobile`.

## Qué cambió y qué se verificó

- **Contraste.** Se ajustaron los verdes de WhatsApp, los enlaces sobre rosa, los secundarios del footer y las reseñas con tonos de la paleta existente. En voz se reforzó el degradado detrás del texto de la foto. Lighthouse y axe pasaron la regla de contraste en las tres rutas. Las 24 comprobaciones manuales de texto sobre fondos con degradado, hechas de 360 a 1.440 px, superaron 4,5:1. [WCAG 2.2, contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- **Semántica.** El pilar tiene un solo `<main>` y su footer queda como landmark independiente. El enlace de reseñas de voz toma su nombre del texto visible `5.0 Google · 42 reseñas`. Se comprobó por rol y nombre con Playwright. La auditoría de discrepancia deja de aplicar al desaparecer la etiqueta ARIA que reemplazaba el texto visible. [WCAG 2.2, etiqueta en el nombre](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html)
- **Foto de voz.** El mismo retrato se sirve en WebP de 240, 480 y 640 px. El HTML declara un `srcset` con el ancho real del contenedor y una sola precarga de prioridad alta. La variante móvil se descarga como asset cacheable del build, por fuera del optimizador bajo demanda.
- **Carga inicial.** Las tarjetas estáticas de reseñas y señales se renderizan en servidor. Se quitó el prefetch de enlaces visibles que anticipaban rutas secundarias o el inicio. El tag de Ads se descarga con prioridad baja y su cola se inicializa antes de hidratar los CTA. Se verificaron el menú móvil, el FAQ, la aparición de los CTA fijos y la apertura de WhatsApp por teclado con el evento de conversión en cola. La prueba usó un tag interceptado.
- **CSS.** Tailwind limita la detección de clases a `app/`. La hoja externa bajó de 16,9 a 16,3 KiB en transferencia local. El experimento con `experimental.inlineCss` eliminó la petición externa, aumentó el HTML de 14–20 KiB a 47–54 KiB y llevó el LCP de voz a 1,4 s. Este build usa CSS externo cacheable. [Next.js, trade-offs de inline CSS](https://nextjs.org/docs/app/api-reference/config/next-config-js/inlineCss#trade-offs)
- **Build.** `npm run build`, ESLint sobre los componentes editados y `git diff --check` pasaron. La landing de voz conserva `<meta name="robots" content="noindex, nofollow">` y su SEO de 66.

## Redirecciones de producción

Se probaron las tres rutas con HTTP y HTTPS en ambos hosts. Para pilar y voz se probaron las variantes con slash final. En voz se comprobó que se preserva el query string a través de ambos 308.

| Variante inicial | Saltos 308 hasta el 200 | Secuencia |
| --- | ---: | --- |
| HTTPS con `www`, URL canónica | 0 | Respuesta directa |
| HTTPS con `www`, slash final en pilar o voz | 1 | Quita el slash |
| HTTPS en el dominio raíz, URL sin slash final en pilar o voz | 1 | Pasa a `www` |
| HTTPS en el dominio raíz, slash final en pilar o voz | 2 | Pasa a `www`, luego quita el slash |
| HTTP con `www` | 1 o 2 | Pasa a HTTPS. Suma un salto si hay slash final en pilar o voz |
| HTTP en el dominio raíz | 2 o 3 | Pasa a HTTPS y luego a `www`. Suma un salto si hay slash final en pilar o voz |

Para el inicio, `/` forma parte de la URL canónica. El salto de HTTPS desde el dominio raíz está en el alojamiento. El orden observado públicamente con slash final es distinto del que devuelve la app local y coincide con un redirect de dominio antes de la normalización de Next.js. Los enlaces internos de las tres páginas auditadas ya apuntaban a rutas sin redirect. La configuración pública de dominios y DNS quedó fuera del cambio. [Vercel, redirecciones de dominio](https://vercel.com/docs/domains/working-with-domains/deploying-and-redirecting)

## Archivos

| Archivos | Cambio |
| --- | --- |
| `app/page.tsx`, `app/_components/Header.tsx`, `app/_components/Breadcrumbs.tsx` | Contraste y control de precarga de navegación |
| `app/_components/Footer.tsx`, `app/_components/GoogleReviewsSection.tsx`, `app/_components/TestimonialCard.tsx` | Contraste del footer y reseñas, render de tarjetas en servidor |
| `app/fonoaudiologa-ninos-chillan/page.tsx`, `app/chillan/lenguaje-infantil/_components/{ConcernCard,StickyWhatsApp,WhatsAppCTA}.tsx` | Landmark, enlaces, CTA y tarjeta estática |
| `app/ads/voz-disfonia-online/page.tsx`, `app/ads/voz-disfonia-online/_assets/retrato-{240,480,640}.webp` | Retrato responsive y contraste del hero y la nota final |
| `app/ads/_components/AdsGoogleTrust.tsx`, `app/ads/layout.tsx` | Nombre accesible y contraste de reseñas, prefetch del enlace de marca |
| `app/_components/GoogleAdsTag.tsx`, `app/globals.css` | Prioridad del tag y alcance del escaneo de Tailwind |
| `docs/ai-self-learn/{INDEX,log}.md`, `REPORTE-PERF-A11Y.md` | Hallazgo sobre redirecciones y evidencia |

## Pendiente

- Medir el deploy autorizado con las tres URLs canónicas y comprobar la conversión de Ads con Tag Assistant. La medición nueva corresponde al build local.
- La auditoría de JS sin usar todavía estima cerca de 89–90 KiB. Aproximadamente 61 KiB corresponden al tag de Google Ads y 28 KiB al bundle base compartido de Next. Los ~14 KiB de JS legacy corresponden a polyfills de ese bundle de Next. Queda pendiente una reducción del framework o del proveedor. [Next.js, polyfills](https://nextjs.org/docs/architecture/supported-browsers#polyfills)
- La hoja CSS sigue en la ruta crítica. La auditoría estima entre 140 y 300 ms en local tras el recorte de transferencia.
- Los accesos públicos por HTTP, por el dominio raíz o con slash final seguirán redirigiendo. Para las mediciones y los enlaces de campañas conviene usar HTTPS con `www` y la ruta canónica.

## Commit de implementación

- `5676a8f` · Corrige accesibilidad y acelera la carga de la landing de voz
