## Qué cambió y qué se verificó

- **Contraste.** Se ajustaron los verdes de WhatsApp, los enlaces sobre rosa, los secundarios del footer y las reseñas con tonos de la paleta existente. En voz se reforzó el degradado justo detrás del texto de la foto. Lighthouse pasó la regla de contraste en las tres rutas y axe volvió a revisarla en móvil y escritorio, incluidas las secciones que difieren su render fuera de pantalla. El umbral para los textos normales revisados es 4,5:1. [WCAG 2.2, contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- **Semántica.** El pilar tiene un solo `<main>` y su footer queda como landmark independiente. El enlace de reseñas de voz toma su nombre del texto visible `5.0 Google · 42 reseñas`. Se comprobó por rol y nombre con Playwright. La auditoría de discrepancia deja de aplicar al desaparecer la etiqueta ARIA que reemplazaba el texto visible. [WCAG 2.2, etiqueta en el nombre](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html)
- **Foto de voz.** El mismo retrato se sirve en WebP de 240, 480 y 640 px. El HTML declara un `srcset` con el ancho real del contenedor y una sola precarga de prioridad alta. La variante móvil se descarga como asset cacheable del build, por fuera del optimizador bajo demanda.
- **Carga inicial.** Las tarjetas estáticas de reseñas y señales se renderizan en servidor. Se quitó el prefetch de enlaces visibles que anticipaban rutas secundarias o el inicio. El tag de Ads mantiene la inicialización de la cola y la conversión original. Se verificaron el menú móvil, el FAQ, la aparición de los CTA fijos y la apertura de WhatsApp por teclado con el evento de conversión en cola. La prueba usó un tag interceptado.
- **CSS.** Tailwind limita la detección de clases a `app/`. La hoja externa bajó de 16,9 a 16,3 KiB en transferencia local. Lighthouse sigue detectando una hoja bloqueante. El experimento con `experimental.inlineCss` eliminó la petición externa, pero el HTML pasó de 14–20 KiB a 47–54 KiB y el LCP de voz subió a 1,4 s. Este build usa CSS externo cacheable. [Next.js, trade-offs de inline CSS](https://nextjs.org/docs/app/api-reference/config/next-config-js/inlineCss#trade-offs)
- **Build.** `npm run build`, ESLint sobre los componentes editados y `git diff --check` pasaron. La landing de voz conserva `<meta name="robots" content="noindex, nofollow">` y su SEO de 66.

## Redirecciones de producción

Se probaron las tres rutas con HTTP y HTTPS en ambos hosts. Para pilar y voz se probaron las variantes con slash final. En voz se comprobó que se preserva el query string a través de ambos 308.

| Variante inicial | Saltos 308 hasta el 200 | Secuencia |
| --- | ---: | --- |
| HTTPS con `www`, URL canónica | 0 | Respuesta directa |
| HTTPS con `www`, slash final en pilar o voz | 1 | Quita el slash |
| HTTPS en el dominio raíz, URL sin slash final en pilar o voz | 1 | Pasa a `www` |
| HTTPS en el dominio raíz, slash final en pilar o voz | 2 | Pasa a `www`, luego quita el slash |
| HTTP con `www` | 1 o 2 | Pasa a HTTPS; suma un salto si hay slash final en pilar o voz |
| HTTP en el dominio raíz | 2 o 3 | Pasa a HTTPS y luego a `www`; suma un salto si hay slash final en pilar o voz |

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
- La hoja CSS sigue en la ruta crítica. Sus tiempos simulados no mejoraron de forma consistente con el recorte de transferencia.
- Los accesos públicos por HTTP, por el dominio raíz o con slash final seguirán redirigiendo. Para las mediciones y los enlaces de campañas conviene usar HTTPS con `www` y la ruta canónica.
