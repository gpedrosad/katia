# Auditoría SEO: katialafono.cl (2026-12-09)

Rama `seo-audit-1209` · commit base `bcbd553` · solo lectura (sin build, sin deploy, sin cambios de código).

## 0. Alcance, método y límites

**Qué se revisó**
- El repo completo: `app/`, `lib/`, `next.config.ts`, `app/sitemap.ts`, `app/robots.ts`, componentes compartidos, `public/llms.txt`, `AGENTS.md`, `docs/ai-self-learn/INDEX.md`, `SEO-CHANGELOG.md` (4.412 líneas), `docs/seo/ctr-tracking.md`, `REPORTE-PERF-A11Y.md` y los informes GSC y Ads de `docs/`.
- Producción, con `curl` el 2026-12-09:
  - `robots.txt`, `sitemap.xml` y cabeceras.
  - Matriz de redirecciones: http/https, apex/www, slash final, mayúsculas, `index.html` y query strings.
  - HTML de **las 167 URLs del sitemap**: status, `<title>`, meta description, canonical, meta robots, H1–H3, JSON-LD parseado, palabras dentro de `<main>` y enlaces internos.

**Qué no se pudo medir (y no se inventa)**
- **GSC en vivo.** No se ejecutó la API (requiere `.env`/`.secrets`, fuera del alcance). Las cifras de GSC salen de `SEO-CHANGELOG.md` y se citan con su fecha. Último corte registrado (2026-12-09, datos al 2026-12-08), 90 d: **191 clics / 29.159 impresiones / CTR 0,66 % / posición 8,8**. 7 d: 15 clics / 4.671 impresiones / CTR 0,32 % / posición 10,5.
- **CWV de campo (CrUX).** No se consultó. Los datos de laboratorio vigentes están en `REPORTE-PERF-A11Y.md` (Lighthouse móvil: Perf 98–100, LCP 0,9–1,9 s, CLS 0). No se volvió a correr Lighthouse.
- **Volumen de búsqueda y CPC.** No hay fuente en el repo con volúmenes reales; el informe SERP de agosto lo aclara. Las prioridades de keywords de este informe son cualitativas o salen de GSC.
- **GBP.** No se pudieron ver las categorías, los servicios ni los posts de la ficha.

**Qué ya estaba hecho y no se repite aquí**
- Sitemap automático con exclusión de noindex y redirects.
- `@id` canónico `#business` y NAP alineado con GBP; horario 10–18.
- Redirecciones legacy y apex→www en una sola cadena.
- Performance y accesibilidad del 4 y 5 de diciembre: contraste, prefetch, retrato WebP y tag de Ads con prioridad baja.
- Más de 41 lotes de CTR sobre titles y metas.
- Clúster informativo infantil (≈90 URLs) y clúster de voz online (≈40 URLs).

---

## 1. Resumen ejecutivo

**El sitio está técnicamente sano.** Las 167 URLs responden 200 con SSG/SSR, canonical propio y coherente, sin noindex accidental, con un solo H1 por página, sin titles, metas ni H1 duplicados, y con 308 correctos a `www` y sin slash. El problema ya no es técnico.

**El problema es de estrategia y de confianza:**

1. **Muchas impresiones informativas, casi ningún clic, y las páginas de negocio diluidas.** El CTR a 90 d bajó a 0,66 %, con 0,32 % en los últimos 7 días. El crecimiento de impresiones viene de comparaciones, glosario, preguntas y voz internacional, que compiten con AI Overviews y PAA. Las consultas que traen pacientes («fonoaudiólogo Chillán», «terapia de lenguaje Chillán», «informe PIE Chillán») se reparten entre 6 y 8 URLs casi iguales.
2. **Canibalización estructural por patología.** Para TEL, dislalia, retraso del lenguaje, retraso del habla, trastorno fonológico y apraxia hay 3–5 URLs: `/chillan/{x}` (señales), `/tratamientos/{x}-chillan`, `/servicios/…`, `/glosario/{x}` y el hub informativo. Según el propio changelog, ninguna rankea bien en la consulta local; por ejemplo, el tratamiento de dislalia está en posición 22–27 y `/chillan/dislalia` en 20–25. Se intentó resolver con metas que explican «el tratamiento está en su página», un texto pensado para el buscador y no para el padre o la madre.
3. **Riesgo de confianza (YMYL) en voz online.**
   - **22 testimonios con nombre, profesión y 5 estrellas** en 11 páginas `/voz-online/*` (por ejemplo, «Fernando A., Abogado en Santiago Centro») que no aparecen en las reseñas de Google registradas en `lib/google-reviews.ts` ni tienen origen documentado en el repo.
   - Promesas como «Cupos mensuales limitados», «¿Qué problemas de voz diagnosticamos remotamente?» y «para evitar pabellón».
   - Las 5 páginas de ciudad (Santiago, Concepción, Temuco, Viña y Antofagasta) son delgadas (330–380 palabras) y tienen patrón de doorway.
4. **Errores de schema concretos:**
   - `aggregateRating` y `review` copiados de Google Maps al JSON-LD del home.
   - `medicalSpecialty: "SpeechTherapy"`, que no es un valor válido de schema.org, en 14 páginas.
   - La entidad Person está fragmentada: 48 Person inline sin `@id`, y `#person` existe solo en `/sobre-…`.
   - Los 54 `Article` no tienen `image`.
   - No hay `WebSite`.
5. **Dos bugs técnicos reales:**
   - **lastmod del sitemap falso**: 157 de 167 URLs tienen `2026-11-30T12:45:33Z`, porque Vercel clona con profundidad 10 y `git log` atribuye todo al commit límite `3189bb5`.
   - **Meta description rota** en `/chillan/retraso-del-lenguaje` («. Evaluación y terapia en Chillán. Agenda por WhatsApp.», 55 caracteres) por una regex mal escrita.
6. **La conversión orgánica no se mide.** No hay GA4. En 39 de 84 archivos de página con WhatsApp hay enlaces sin `trackWhatsAppLead`, entre ellos el botón «Agendar hora» del header y el WhatsApp del footer. Tampoco hay enlace `tel:` en ninguna página. Sin esto, los más de 40 experimentos de CTR no se pueden traducir a pacientes.

---

## 2. SEO técnico

### 2.1 Render, rutas y rastreo

| Ítem | Estado | Evidencia |
| --- | --- | --- |
| Render | ✅ SSG/SSR (App Router). Todo el contenido, el H1 y el JSON-LD están en el HTML inicial. Solo el header móvil y los CTA fijos son client components. | HTML de prod: 49–143 KB, con el texto completo en `<main>` |
| Status de las URLs del sitemap | ✅ 167/167 → 200 | crawl de prod |
| Canonical | ✅ 167/167 autorreferente y absoluto (`www`, sin slash) | `lib/seo.ts` `buildPageMetadata` |
| Noindex accidental | ✅ Ninguno en el sitemap. `/ads/*`, `/meta/*`, `/seo-links` e `/interno/gsc` tienen `noindex, nofollow` | crawl de prod |
| `robots.txt` | ✅ Permite todo salvo `/seo-links` e `/interno`. Declara el sitemap. ⚠️ 9 bloques idénticos por user-agent: redundante, sin efecto | `app/robots.ts` |
| 404 | ✅ 404 real con `noindex` (`/no-existe`, `/chillan/no-existe`, `/glosario/no-existe`) | curl |
| **Hubs 404 por URL «hackeable»** | ⚠️ `/voz-online` y `/tratamientos` dan 404, aunque son el directorio padre de 40 y 6 URLs y el breadcrumb visual muestra «Voz Online» | curl |
| Trailing slash | ✅ `/x/` → 308 → `/x` | curl |
| www / apex | ✅ `https://katialafono.cl` → 308 → `www`. ⚠️ `http://katialafono.cl` hace 2 saltos (http→https apex→www), en el hosting (ya documentado) | curl |
| Mayúsculas, `index.html` | ✅ 404 (aceptable) | curl |
| Query strings (`?utm_…`) | ✅ 200 con canonical limpio | curl |
| hreflang | No aplica: un solo idioma (`es`). Las páginas de país de voz no necesitan hreflang porque todas son `es` con el mismo contenido base. `html lang="es"` podría ser `es-CL` (detalle menor) | `app/layout.tsx:71` |
| `/interno/gsc` público | ⚠️ Responde 200 sin autenticación. Hoy muestra un error que expone la ruta `/var/task/.secrets/…`. Si algún día se cargan credenciales en Vercel, los datos de GSC quedarían públicos (noindex no es control de acceso) | curl |

### 2.2 Sitemap

- 167 URLs, sin `/ads`, `/meta`, `/interno` ni redirects. ✅
- **🔴 lastmod incorrecto.** 157/167 URLs tienen `2026-11-30T12:45:33.000Z`.
  - Esa fecha es el commit `3189bb5`. Vercel hace un clon superficial de 10 commits, y `git log` en `app/sitemap.ts:111` asigna el commit límite a todos los archivos que no cambiaron en esos 10 commits.
  - El respaldo `lib/page-lastmod.json` (122 entradas) nunca se usa, porque git sí devuelve fechas.
  - Efecto: Google ve un lastmod que no corresponde a cambios reales y puede dejar de confiar en él para todo el sitio. El comentario del código dice que esto ya estaba resuelto, pero en producción no lo está.
- `priority` y `changefreq`: Google los ignora. No molestan.
- El lastmod de las páginas generadas desde archivos de datos (`patologias.ts`, `articulos.ts`, `terminos.ts`, `catalogo.ts`) solo mira el `page.tsx`, así que un cambio de contenido en el archivo de datos no mueve el lastmod.

### 2.3 Performance / CWV

No se volvió a medir. Según `REPORTE-PERF-A11Y.md`, con el código revisado:

- **Fuentes:** solo Geist con `display: swap` y preload. ✅
- **Imágenes:** un solo retrato (`/KatiaDominguezFonoaudiologa.jpg`, 1400×1400, 107 KB) servido por `next/image` con `priority` en el LCP y `lazy` en el resto. ✅ `public/katia-guia.png` pesa 274 KB; se usa en `/meta`, fuera del SEO.
- **Terceros:** gtag de Ads con un inline `beforeInteractive` y la librería `afterInteractive` con `fetchPriority=low`, más Vercel Analytics. Sin bloqueo de render. Pendiente ya documentado: ~61 KiB de JS sin usar del tag de Ads y 140–300 ms de CSS bloqueante.
- **Peso del HTML:** el home pesa 143 KB, por el payload RSC y un footer con ~50 enlaces. El pilar pesa 115 KB. Es aceptable.
- **Conclusión:** la performance no es un cuello de botella SEO hoy. No conviene invertir aquí antes de los puntos 3 a 5.

---

## 3. On-page y arquitectura

### 3.1 Titles, metas y headings (las 167 URLs)

| Chequeo | Resultado |
| --- | --- |
| Titles duplicados / metas duplicadas / H1 duplicados | 0 / 0 / 0 ✅ |
| Páginas con H1 ≠ 1 | 0 ✅ |
| Titles > 60 caracteres | 0. < 30: solo `/dislalia` (27) |
| **Meta rota** | 🔴 `/chillan/retraso-del-lenguaje`: «. Evaluación y terapia en Chillán. Agenda por WhatsApp.» |
| Title case inconsistente (estilo inglés) | `/chillan/retraso-del-lenguaje` «Retraso del Lenguaje…», `/chillan/apraxia-del-habla` «…Chillán \| Eval. Especializada», `/glosario/disartria` «¿Qué es la Disartria? \| Alteración…», `/voz-online/fonoaudiologa-voz-temuco`, `/voz-online/tratamiento-disfonia-online`, `/glosario` |
| Metas escritas para el buscador y no para la persona | `/chillan/dislalia`, `/chillan/retraso-del-habla`, `/chillan/trastorno-fonologico` («El tratamiento está en su página»), `/chillan/tel` («Hub local»), `/servicios/tea-trastorno-espectro-autista` («Es el servicio, no la guía de señales»), `/servicios/dificultades-lectoescritura` («La dislexia tiene su página»). Ese texto resta clics: el padre no sabe qué significa «hub» ni le importa la página del lado. |
| Footer | Usa `<h3>` en 6 encabezados («Servicios», «Tratamientos»…), lo que contamina el esquema H2→H3 de cada página. Detalle menor. |

### 3.2 Canibalización (el problema principal)

**a) La consulta de negocio «fonoaudiólogo/a Chillán» tiene 6 candidatas:**

| URL | Title actual |
| --- | --- |
| `/` | Fonoaudióloga en Chillán \| Fonoaudiología infantil |
| `/fonoaudiologa-ninos-chillan` | Fonoaudiología infantil en Chillán \| Evaluación y terapia |
| `/servicios` | Servicios de fonoaudiología infantil en Chillán |
| `/sobre-katia-dominguez-fonoaudiologa-chillan` | Katia Domínguez, fonoaudióloga en Chillán |
| `/contacto-fonoaudiologa-chillan` | Contacto fonoaudióloga infantil en Chillán |
| `/agendar-hora-fonoaudiologo-infantil-chillan` | Agendar Hora Fonoaudiólogo Infantil en Chillán |

Además, las 5 primeras publican el **MedicalBusiness completo** con el mismo `@id` y un `mainEntityOfPage` distinto en cada una. Según el changelog, «fonoaudiologo chillan» aparecía en posiciones 7 a 92 repartida en URLs profundas.

**b) Por patología (3–5 URLs comerciales locales por tema):**

| Tema | Señales local | Tratamiento local | Servicio | Glosario / hub |
| --- | --- | --- | --- | --- |
| TEL/TDL | `/chillan/tel` | `/tratamientos/tel-trastorno-especifico-lenguaje-chillan` | `/servicios/tel-trastorno-especifico-lenguaje` | `/glosario/tel`, `/glosario/tdl`, `/glosario/disfasia` |
| Dislalia | `/chillan/dislalia` | `/tratamientos/dislalia-infantil-chillan` | `/servicios/trastornos-del-habla`, `/servicios/terapia-del-habla-infantil-chillan` (282 palabras) | `/glosario/dislalia`, `/dislalia` |
| Retraso del lenguaje | `/chillan/retraso-del-lenguaje` (meta rota, 321 palabras) | `/tratamientos/retraso-del-lenguaje-chillan` | `/servicios/terapia-lenguaje-infantil`, `/servicios/estimulacion-temprana-del-lenguaje-chillan` | `/glosario/retraso-del-lenguaje` |
| Retraso del habla | `/chillan/retraso-del-habla` | `/tratamientos/retraso-del-habla-chillan` | — | `/glosario/retraso-del-habla` |
| Trastorno fonológico | `/chillan/trastorno-fonologico` | `/tratamientos/trastorno-fonologico-chillan` | — | `/glosario/trastorno-fonologico` |
| Apraxia | `/chillan/apraxia-del-habla` | `/tratamientos/apraxia-del-habla-infantil-chillan` | — | `/glosario/apraxia-del-habla` |
| TEA | `/chillan/tea-comunicacion` (307 palabras, 5 enlaces entrantes) | — | `/servicios/tea-trastorno-espectro-autista` | `/glosario/tea` |
| Evaluación | — | — | `/servicios/evaluacion-fonoaudiologica`, `/servicios/evaluacion-del-lenguaje-infantil-chillan`, `/servicios/evaluacion-del-habla-infantil-chillan`, `/servicios/test-de-lenguaje-infantil-chillan` (344 palabras) | `/recursos/primera-evaluacion-fonoaudiologica-infantil`, `/preguntas/puedo-pedir-solo-una-evaluacion` |

Las páginas `/chillan/{x}` y `/tratamientos/{x}-chillan` responden a la misma intención local (familia en Chillán que sospecha X y busca quién la atiende). Separar «señales» de «tratamiento» en dos URLs locales no corresponde a dos intenciones distintas. Se ve en los datos: ninguna de las dos logra posiciones de página 1 en la consulta local.

**c) Voz online: 5 ciudades de Chile + 12 países + hub.**
- Las ciudades (`/voz-online/fonoaudiologa-voz-{santiago,concepcion,temuco,vina-del-mar,antofagasta}`) tienen el copy de mayo de 2026 (`709bc67`), con testimonios y promesas (ver §5.3).
- El changelog (Lote 27) ya detectó que las 5 ciudades usan «Fonoaudióloga de voz online en {ciudad}» y compiten con el hub.
- Los países tienen copy útil y honesto, pero **la intención no siempre coincide**. En `/voz-online/mexico` («Terapeuta de lenguaje: voz online en México») y `/voz-online/peru` («Terapia de lenguaje y voz online en Perú»), quien busca «terapeuta de lenguaje» en México o Perú suele buscar terapia infantil. La página le dice que no atiende niños online. Eso genera rebote y CTR bajo, y es un patrón de doorway a escala.

### 3.3 Enlazado interno

- **El footer global iguala todo.** Unos 50 enlaces llevan 155–166 enlaces internos a cada página de negocio y también a `/chillan/*`, `/tratamientos/*` y `/servicios/*` a la vez. Así no se marca cuál es la URL principal de cada tema.
- **Anchors que compiten entre sí:**
  - El footer enlaza «Tratamiento dislalia en Chillán» a `/chillan/dislalia`, que es la página de señales, y «Dislalia infantil Chillán» a `/tratamientos/dislalia-infantil-chillan`. Ver `app/_components/Footer.tsx:170` y `:59`.
  - `/sobre-…` enlaza «TEL / TDL» a `/chillan/tel` y «Retraso del lenguaje» a `/tratamientos/…`, con criterios mezclados.
- **Páginas de negocio con pocos enlaces entrantes:**
  - `/servicios/informe-fonoaudiologico-pie-chillan`: 16. Es una consulta muy transaccional y local, y está en CTR test con 0/70 en posición 6,2.
  - `/chillan/tea-comunicacion`: 5.
- **Informativas con 1–2 enlaces entrantes:** `/dislalia/no-pronuncia-la-s` (1), `/preguntas/como-se-diagnostica-el-tel` (1), `/lectoescritura/habilidades-de-conciencia-fonologica` (2, nueva), `/guias-padres/*` (2–3), `/tartamudez/hay-tartamudez-en-la-familia` (2), `/servicios/test-de-lenguaje-infantil-chillan` (2), `/sintomas/mi-hijo-no-comprende-chillan` (2).
- **Navegación:** `/chillan/[slug]` y el pilar no usan el layout `(site)`, así que no tienen header ni footer. Eso es intencional para la landing, pero deja las 12 páginas de patología sin navegación global y con menos enlaces salientes.

### 3.4 Thin content y hubs

Con menos de 350 palabras en `<main>`:

- **Hubs:** `/sintomas` (168), `/chillan` (240), `/dislalia` (265), `/lectoescritura` (279), `/recursos` (286), `/comparaciones` (299), `/tartamudez` (309).
- **Glosario:** `/glosario/disartria` (281), `/disfemia` (293), `/praxias-orofaciales` (311), `/apraxia-del-habla`, `/disfasia`, `/tea` y `/trastorno-fonologico` (≈340).
- **Negocio:** `/servicios/terapia-del-habla-infantil-chillan` (282), `/servicios/test-de-lenguaje-infantil-chillan` (344).
- **Patologías y voz:** `/chillan/tea-comunicacion` (307), `/chillan/retraso-del-lenguaje` (321), `/chillan/disfemia` (322), y las 5 ciudades de voz (331–382).

Que un glosario sea corto es aceptable, porque es una definición. Una página de servicio o de ciudad corta, no.

### 3.5 URLs

- Son legibles y sin parámetros. Hay inconsistencias: el sufijo `-chillan` se usa a veces sí y a veces no (`/servicios/terapia-lenguaje-infantil` vs `/servicios/terapia-del-habla-infantil-chillan`), y conviven `/chillan/{x}` y `/{x}-chillan`. **No conviene renombrar** URLs que ya funcionan. Solo cambiar las que se consoliden (§7, E1).
- `app/(site)/evaluacion-fonoaudiologica-infantil-chillan/page.tsx` es código muerto: `next.config.ts` redirige esa ruta antes de renderizar.

---

## 4. Datos estructurados

### 4.1 Inventario en producción (167 URLs)

`BreadcrumbList` 166 · `FAQPage` 158 · `Service` 59 · `Article` 54 · `WebPage` 40 · `MedicalWebPage` 14 · `CollectionPage` 7 · `MedicalBusiness` 5 · `ContactPage` 2 · `MedicalTest` 2 · `Person` 1 · `ProfessionalService` 1 · `ItemList` 1 · `TherapeuticProcedure` 1. No hay errores de parseo de JSON.

### 4.2 Errores y riesgos

| # | Problema | Dónde | Impacto |
| --- | --- | --- | --- |
| S1 | **`aggregateRating` + 6 `review` copiados de Google Maps** dentro del `MedicalBusiness` del home | `app/page.tsx:102` (`includeReviews: true`) → `lib/local-business-schema.ts:90` | Google no muestra estrellas en reseñas «self-serving» de LocalBusiness y Organization, y sus directrices piden que las reseñas se recojan en el propio sitio, no que se copien de otra plataforma. No da beneficio y deja el sitio expuesto a una acción manual por datos estructurados engañosos. Además publica en JSON-LD nombres completos de terceros. **Conviene también confirmar** que ninguna de las 6 reseñas destacadas sea de personas vinculadas al negocio: la política de reseñas de Google prohíbe el conflicto de interés. |
| S2 | `medicalSpecialty: "SpeechTherapy"` no existe en schema.org; el valor válido es `https://schema.org/SpeechPathology` | 14 archivos (`grep -rl SpeechTherapy app`), por ejemplo `app/(site)/sintomas/*/page.tsx` | El validador lo marca y la propiedad se ignora |
| S3 | Person fragmentada: 25 `provider` con Person inline (`{name, jobTitle}`), 23 `author` inline sin `@id`, y `#person` declarado solo en `/sobre-…` | `app/chillan/[slug]/page.tsx:252`, `app/servicios/*/page.tsx`, artículos | El grafo de entidades no conecta «Katia Domínguez» (persona) con el negocio en todo el sitio, y se pierde la señal E-E-A-T |
| S4 | Los 54 `Article` no tienen `image`; `publisher` es una Organization suelta («Katia Domínguez - Fonoaudióloga») distinta de `#business` | plantillas de artículo (`app/preguntas/_components/PreguntaArticle.tsx`, `app/guias-padres/guia-ui.tsx`, comparaciones…) | `image` es una propiedad recomendada de Article, y sin ella hay menos opciones de presentación. El publisher queda desconectado de la entidad |
| S5 | No existe `WebSite` | — | Google lo usa para el nombre del sitio en la SERP |
| S6 | `MedicalBusiness` completo repetido en 5 páginas, con `mainEntityOfPage` distinto | `/`, pilar, `/servicios`, `/contacto-…`, `/sobre-…` | Hay señales contradictorias sobre cuál es la página principal de la entidad. Basta con declararlo completo en una página y referenciarlo por `@id` en las demás |
| S7 | `BreadcrumbList` duplicado | `/comparaciones/dislalia-vs-disartria`, `/contacto-fonoaudiologa-chillan`, `/sobre-katia-dominguez-fonoaudiologa-chillan` | Ruido; el validador avisa |
| S8 | `speakable.cssSelector: ["article h1", "article > p:first-of-type"]` en un home sin `<article>`. `WebPage.@id` es `https://www.katialafono.cl#webpage` (falta la `/`) | `lib/seo.ts:104`, `app/page.tsx:106` | Selector que no apunta a nada; `@id` inconsistente |
| S9 | `FAQPage` en 158/167 páginas | global | **Desde agosto de 2023 Google solo muestra FAQ enriquecidas para sitios gubernamentales y de salud reconocidos.** Aquí no aporta clics. No hace daño y sirve para GEO/IA. Lo que sí hay que vigilar es que el texto del FAQ coincida con lo visible y no contenga cifras sin fuente |
| S10 | Datos clínicos sin fuente dentro del schema | `app/chillan/[slug]/page.tsx:152` («Aproximadamente el 40% de los niños con TEA tiene retraso significativo del lenguaje») y la meta de `tea-comunicacion` («El 40% tiene…») | Riesgo YMYL; contradice la regla de «no inventar» |
| S11 | Inconsistencia factual en la duración de la evaluación: «60 minutos» en 20 lugares, «60-90 min» en `/agendar-…` (meta y copy) | `app/(site)/agendar-hora-fonoaudiologo-infantil-chillan/page.tsx:40,101` | El mismo dato aparece distinto en snippet y schema según la página |

### 4.3 Oportunidades de schema

- **Grafo central**: `WebSite` + `MedicalBusiness` (sin reviews, con `medicalSpecialty`, `knowsLanguage`, `founder`/`employee` hacia `#person`, `availableService`) + `Person` (`#person`, con `alumniOf`, `hasCredential`, `knowsAbout`, `image` y `sameAs`).
- **Service** en las páginas de servicio y tratamiento, con `provider: {"@id": "#business"}`, `availableChannel` (WhatsApp) y `audience`. Sin `offers` mientras no haya precio publicado; no se inventa.
- **`MedicalWebPage`** en el contenido clínico (glosario, comparaciones, preguntas), con `reviewedBy: {"@id": "#person"}` y `lastReviewed`. Es una señal E-E-A-T para YMYL.
- **Product: no aplica.** Las reseñas, solo como texto visible, sin marcado.

---

## 5. Contenido, copy y conversión

### 5.1 Intención de las landings principales

| Landing | Intención | Diagnóstico |
| --- | --- | --- |
| `/` | Navegacional / marca + «fonoaudióloga Chillán» | Cumple. Hay que diferenciarla del pilar: el home habla de la marca y las dos líneas (infantil presencial + voz online); el pilar habla de la categoría infantil local |
| `/fonoaudiologa-ninos-chillan` | Comercial local (padres en Chillán) | La mejor página del sitio (1.322 palabras, señales, proceso, FAQ). Debería ser **la** URL para «fonoaudiólogo infantil Chillán» y recibir los enlaces contextuales, no solo los del footer |
| `/servicios/evaluacion-fonoaudiologica` | Transaccional (primera cita) | Buena. Compite con 3 subevaluaciones delgadas |
| `/agendar-…` | Transaccional | 417 palabras. Contradice el «60 min» del resto del sitio. No ofrece teléfono |
| `/servicios/informe-fonoaudiologico-pie-chillan` | Transaccional muy local (colegios) | Valiosa y casi sin enlaces internos (16) |
| `/voz-online/fonoaudiologa-de-voz-online` | Comercial online adultos | Bien. «Cupos limitados» (`page.tsx:162`) no está respaldado |
| `/comparaciones/*`, `/recursos/hitos…` | Informativa pura | Muchas impresiones y CTR de 0,1–0,3 %. Probablemente la respuesta queda en AI Overviews o PAA; no se puede medir desde aquí. **Reescribir el snippet ya mostró rendimientos decrecientes**: dislexia vs dislalia lleva 5 títulos en 6 semanas y sigue en 0,07 → 0,12 %. |

### 5.2 Huecos de contenido y clusters locales (Chile)

Prioridad cualitativa. No hay volúmenes reales en el repo.

1. **«Fonoaudiólogo/a Chillán» (head local).** Lo deciden sobre todo el local pack (GBP) y una sola URL fuerte. Acciones: E1/E2 (consolidar) y QW7 (titles). Para GBP, conviene usar UTM en el enlace «Sitio web» para separar ese tráfico.
2. **Comunas de Ñuble.** Chillán Viejo, San Carlos, Bulnes, Coihueco, Quillón, San Ignacio, Yungay y Pinto. El home ya dice «familias de San Carlos, Bulnes, Coihueco». Propuesta: **una sección** en el pilar («Familias de Chillán Viejo y comunas de Ñuble»), **no páginas por comuna** (sería doorway).
3. **Preguntas de fricción que hoy se responden «escríbeme por WhatsApp»:**
   - ¿Atiende con Fonasa o Isapre? ¿Da boleta para reembolso? ¿Cuánto cuesta?
   - ¿Dónde queda (sector, estacionamiento)? ¿Atiende sábados?

   **No se inventa ninguna respuesta.** Hay que pedirle los datos a Katia y, con ellos, crear una página o sección «Valores, pago y reembolso» y su FAQ. Es la duda número uno antes de escribir y una consulta frecuente en salud privada en Chile.
4. **Escuelas de lenguaje / PIE / colegio.** El clúster existe (`/preguntas/escuela-de-lenguaje-o-fonoaudiologa`, `/preguntas/el-pie-reemplaza-la-terapia`, informe PIE). Falta tejerlo hacia la página transaccional del informe PIE.
5. **Voz online.** Hay que priorizar Chile como mercado principal (horario y huso compatibles) y no seguir abriendo países. Antes de crear o mantener cualquier URL de país, hay que medir las impresiones por URL en GSC.
6. **Argentina.** El sitio es chileno; `/voz-online/argentina` es suficiente. No se recomienda contenido para Argentina más allá de eso.

### 5.3 Copy de riesgo (YMYL / confianza / legal)

- **Testimonios sin origen documentado** (22). Ninguno aparece en `lib/google-reviews.ts`:
  - `voz-online/fonoaudiologa-voz-santiago/page.tsx:124,128`
  - `fonoaudiologa-voz-temuco:118,122`
  - `fonoaudiologa-voz-concepcion:121,125`
  - `fonoaudiologa-voz-vina-del-mar:121,125`
  - `fonoaudiologa-voz-antofagasta:125,129`
  - `fonoaudiologa-de-voz-online:394,398`
  - `tratamiento-disfonia-online:148,152`
  - `nodulos-vocales-tratamiento-online:168,172`
  - `fatiga-vocal-tratamiento-online:160,164`
  - `rehabilitacion-vocal-profesionales-voz:173,177`
  - `terapia-vocal-docentes-profesores:190,194`

  Si no son testimonios reales y autorizados, hay que **quitarlos**: Google lo evalúa como señal de baja confianza en YMYL, y en Chile puede constituir publicidad engañosa (Ley 19.496). Si son reales, conviene documentar el origen y el consentimiento.
- **Promesas y urgencia:**
  - «Cupos mensuales limitados»: `fonoaudiologa-voz-santiago:96`, `nodulos-vocales-tratamiento-online:134`, `fonoaudiologa-de-voz-online:162`.
  - «¿Qué problemas de voz diagnosticamos remotamente?» y «evitar pabellón»: `fonoaudiologa-voz-santiago:103,113`. El diagnóstico laríngeo lo hace el otorrino, y el resto del sitio así lo dice.
  - «Pacientes en el Barrio El Golf, Providencia o Maipú están optando…».
- **Cifras sin fuente:** el «40 %» de TEA (§4.2 S10). En `servicios/terapia-lenguaje-infantil`, «casos leves 3-4 meses, moderados 6-12» va en el FAQ y en el schema; hay que confirmar con Katia que lo respalda.

### 5.4 CTA y fricción de conversión

- **Positivo:** el CTA de WhatsApp está siempre visible (header, sticky y bloques), con texto prellenado por tema en muchas páginas.
- **Fricción:**
  1. No hay `tel:` en ninguna página, ni siquiera en `/contacto-…`. Algunos padres prefieren llamar, y Ads ya mide llamadas a ese número.
  2. WhatsApp es el único canal y no se dice cuánto se tarda en responder.
  3. No hay información de precio ni de reembolso (ver 5.2.3).
  4. No hay dirección ni sector. Es una decisión explícita y se respeta, pero conviene decir al menos «sector/centro de Chillán» si Katia lo aprueba.
  5. Los textos prellenados genéricos («Hola, quiero agendar una hora») del header, el footer y el home no permiten saber desde qué página llegó el contacto.
- **Medición:**
  - No hay GA4.
  - `trackWhatsAppLead` solo lo llaman `WhatsAppCTA` y `StickyWhatsApp` (más los de `/chillan/lenguaje-infantil/_components`). El header (`app/_components/Header.tsx:41,84`), el footer (`app/_components/Footer.tsx:340`) y los enlaces sueltos en 39 archivos de página no disparan ningún evento.
  - Resultado: no se puede saber qué landing orgánica genera contactos, y la conversión de Ads también queda subcontada en visitas mixtas.

### 5.5 Proceso SEO (observación)

- **Cambios de title demasiado seguidos.** El ritmo de lotes de CTR (cada 1–3 días, con reintentos sobre las mismas URLs y H1 que cambian junto al title) no deja aislar efectos. El propio changelog los rotula «sin control, no causal».
- **Datos de otros sitios en el changelog.** `SEO-CHANGELOG.md` (entradas del 2026-12-05 y del 2026-12-09) incluye mediciones de URLs ajenas a este sitio: `medidas-y-madera-puertas`, `puertas-de-madera-con-vidrio`, `agenda-para-psicologos`, `kit-pergola`, `agendapp-vs-agendapro` y `cuanto-cobra-un-psicologo`. El bot que escribe el registro mezcla propiedades, y eso contamina la memoria que leen los agentes.

---

## 6. Top 10 quick wins (alto impacto, bajo esfuerzo)

Orden por impacto/esfuerzo. Cada uno indica el archivo y el cambio concreto. Si tocan URLs, canonicals o el sitemap, hay que **validar en GSC después del deploy** (reenviar el sitemap y hacer URL Inspection).

### QW1 · Arreglar la meta rota de `/chillan/retraso-del-lenguaje` y el bug de la regex
**Archivo:** `app/chillan/[slug]/page.tsx`

1. En `DESCRIPTION_OVERRIDES` (línea ~15), agregar:
   ```ts
   "retraso-del-lenguaje":
     "Retraso del lenguaje en Chillán: pocas palabras a los 2 años o no junta dos. Evaluación presencial con informe y terapia. Agenda por WhatsApp.", // 142 car.
   ```
2. En `TITLE_OVERRIDES`, agregar `"retraso-del-lenguaje": "Retraso del lenguaje en Chillán: señales y evaluación"` (sentence case).
3. Corregir la regex de `buildPatologiaMetadataDescription` (línea ~190). Dentro de la clase, `?-–` es un **rango** de U+003F a U+2013 que incluye todas las letras, así que borra el texto completo. Esto se comprobó con Node:
   ```ts
   .replace(/[.,;:!?\-–—\s]+$/u, "");
   ```

### QW2 · lastmod real en el sitemap
**Archivo:** `app/sitemap.ts` (`loadGitDates`, líneas 107–136, y `lastModifiedFor`)

Hay que ignorar los commits del límite del clon superficial y **omitir** `lastModified` cuando no haya una fecha confiable. Es mejor no mandar lastmod que mandar uno falso.

```ts
function shallowBoundary(): Set<string> {
  try {
    const file = execFileSync("git", ["rev-parse", "--git-path", "shallow"], {
      cwd: process.cwd(), encoding: "utf8", stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (!fs.existsSync(file)) return new Set();
    return new Set(fs.readFileSync(file, "utf8").split("\n").map((s) => s.trim()).filter(Boolean));
  } catch {
    return new Set();
  }
}
// en loadGitDates: usar --pretty=format:%H %cI ; si el hash está en shallowBoundary(), current = null
// lastModifiedFor(): devolver Date | undefined; quitar el fallback a fs.statSync(file).mtime
```

Alternativa o complemento: activar el clon completo en Vercel (variable `VERCEL_DEEP_CLONE=true`; verificar en la documentación vigente de Vercel). Después del deploy, comprobar con `curl -s https://www.katialafono.cl/sitemap.xml | grep -o '<lastmod>[^<]*' | sort | uniq -c` que no quede un solo valor dominante, y **reenviar el sitemap en GSC**.

### QW3 · Quitar o verificar los testimonios y las promesas de voz online
**Archivos:** los 11 de §5.3 (`app/(site)/voz-online/*/page.tsx`).

- Si los testimonios no tienen origen verificable, **eliminar los bloques `<TestimonialCard …>`**. En su lugar, se puede usar el componente de reseñas reales (`GoogleReviewsSection` / `lib/google-reviews.ts`) o nada.
- Quitar «Cupos mensuales limitados» y «Agenda abierta. Cupos limitados».
- En Santiago, cambiar «¿Qué problemas de voz diagnosticamos remotamente en la RM?» por «¿Qué problemas de voz se trabajan por videollamada?».
- Quitar «para evitar pabellón».

Es una corrección de confianza y legal, y es la de mayor prioridad aunque no mueva rankings de inmediato.

### QW4 · Sacar `aggregateRating` y `review` del JSON-LD
**Archivo:** `app/page.tsx:102`. Cambiar `includeReviews: true` por `includeReviews: false`, o eliminar la opción en `lib/local-business-schema.ts:90-95`. Las reseñas siguen **visibles** en `GoogleReviewsSection` con su enlace a Maps.

### QW5 · `medicalSpecialty` válido
**Archivos:** los 14 que devuelve `grep -rl '"SpeechTherapy"' app`. Reemplazar `medicalSpecialty: "SpeechTherapy"` por `medicalSpecialty: "https://schema.org/SpeechPathology"`.

### QW6 · Grafo de entidad único: WebSite + Person + publisher
**Archivo:** `lib/local-business-schema.ts`. Agregar:

```ts
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function buildPersonJsonLd() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Katia Domínguez",
    jobTitle: "Fonoaudióloga infantil",
    url: `${SITE_URL}/sobre-katia-dominguez-fonoaudiologa-chillan`,
    image: `${SITE_URL}/KatiaDominguezFonoaudiologa.jpg`,
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad de Chile" },
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "Fonoaudióloga, Universidad de Chile" },
      { "@type": "EducationalOccupationalCredential", credentialCategory: "certificate", name: "Postítulo en trastorno fonológico" },
      // + registro de prestador individual de la Superintendencia de Salud, SOLO si Katia entrega el número
    ],
    knowsAbout: ["lenguaje infantil", "trastornos del habla", "TEL/TDL", "trastorno fonológico", "lectoescritura", "terapia de voz"],
    knowsLanguage: "es",
    worksFor: { "@id": MEDICAL_BUSINESS_ID },
    sameAs: [INSTAGRAM_PROFILE_URL],
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: "Katia Domínguez",
    alternateName: ["Katia Domínguez Fonoaudióloga", "katialafono.cl"],
    inLanguage: "es-CL",
    publisher: { "@id": MEDICAL_BUSINESS_ID },
  };
}
```

Luego, con búsqueda y reemplazo:
- `provider: { "@type": "Person", name: "Katia Domínguez", jobTitle: "Fonoaudióloga" }` → `provider: { "@id": MEDICAL_BUSINESS_ID }`. Aparece 25 veces; la primera en `app/chillan/[slug]/page.tsx:252`.
- `author: { "@type": "Person", … }` → `author: { "@id": PERSON_ID }`.
- `publisher: { "@type": "Organization", … }` → `publisher: { "@id": MEDICAL_BUSINESS_ID }`.
- Agregar `image: \`${SITE_URL}/opengraph-image\`` en las plantillas de `Article`.

### QW7 · Titles y metas de las páginas de negocio para separar intenciones
Ver los textos completos en §8. Respetar las ventanas de medición vigentes:

- home: Lote 41, 2026-12-01 → aplicar desde el **2026-12-15**.
- evaluación y terapia: 2026-11-08 → ya medibles.
- agendar: 2026-11-10 → ya medible.
- `/chillan/*`, contacto y sobre: sin cambios recientes.

**Un solo lote, y después 28 días sin tocar estas URLs.**

### QW8 · Medir todos los clics de WhatsApp y agregar `tel:`
- `app/_components/Header.tsx:41,84`: convertir los `<a>` de «Agendar hora» en `WhatsAppCTA`, o agregar `onClick={() => trackWhatsAppLead("header")}` (requiere que el componente ya sea `"use client"`, y lo es).
- `app/_components/Footer.tsx:340`: lo mismo. Como el Footer es un server component, conviene extraer un `<TrackedWhatsAppLink>` client.
- En `/contacto-fonoaudiologa-chillan` y `/agendar-…`, agregar `<a href="tel:+56995497838">+56 9 9549 7838</a>` junto a WhatsApp, usando `BUSINESS_PHONE_E164` de `lib/site.ts`.
- Revisar los 39 archivos con `wa.me`/`whatsappUrl(` sin tracking (lista con el comando del Anexo A).

### QW9 · Redirigir los hubs 404
**Archivo:** `next.config.ts`, dentro de `redirects()`. Agregar las mismas reglas también a `REDIRECT_PATHS` de `app/sitemap.ts`.

```ts
{ source: "/voz-online", destination: "/voz-online/fonoaudiologa-de-voz-online", permanent: true },
{ source: "/tratamientos", destination: "/chillan", permanent: true },
```

Usar 308 hasta que exista un hub real (E5).

### QW10 · Consistencia de datos y limpieza menor
- **Duración de la evaluación:** `app/(site)/agendar-hora-fonoaudiologo-infantil-chillan/page.tsx:40,101` dice «60-90 min» y el resto del sitio dice «60 minutos». **Hay que confirmar con Katia** y unificar.
- **El «40 %» de TEA:** quitarlo, o citar la fuente, en `app/chillan/[slug]/page.tsx:17,152`.
- **Breadcrumbs duplicados:** quitar el `BreadcrumbList` manual en las 3 páginas de S7, porque `Breadcrumbs.tsx` ya emite uno.
- **Sentence case** en los titles de §3.1.
- **`public/llms.txt`:** actualizar. Dice «voz online para adultos en todo Chile» y el hub dice «cualquier país de habla hispana». El home (`app/page.tsx:40`) dice lo mismo que `llms.txt`; hay que elegir una versión.
- **`/interno/gsc`:** proteger con `middleware.ts` (Basic Auth o un header secreto), o excluirla en producción con `if (process.env.VERCEL_ENV === "production") notFound()`.

---

## 7. Top 5 mejoras estructurales

### E1 · Una URL por intención en las patologías (consolidar `/chillan/{x}` con `/tratamientos/{x}-chillan`)

**Archivos:** `next.config.ts`, `app/sitemap.ts` (`REDIRECT_PATHS`), `app/chillan/[slug]/patologias.ts`, `app/_components/Footer.tsx`, `lib/seo-routes.ts`, `public/llms.txt`, y las páginas destino en `app/(site)/tratamientos/*`.

| Mover (301/308) | Hacia (página que queda) | Contenido a migrar |
| --- | --- | --- |
| `/chillan/dislalia` | `/tratamientos/dislalia-infantil-chillan` | Lista de señales por edad + FAQ «tasa por casa» |
| `/chillan/retraso-del-lenguaje` | `/tratamientos/retraso-del-lenguaje-chillan` | Señales (50 palabras a los 2 años, no junta dos) |
| `/chillan/retraso-del-habla` | `/tratamientos/retraso-del-habla-chillan` | Señales |
| `/chillan/trastorno-fonologico` | `/tratamientos/trastorno-fonologico-chillan` | Señales |
| `/chillan/apraxia-del-habla` | `/tratamientos/apraxia-del-habla-infantil-chillan` | Señales (errores inconsistentes) |
| `/chillan/tel` **y** `/servicios/tel-trastorno-especifico-lenguaje` | `/tratamientos/tel-trastorno-especifico-lenguaje-chillan` | Señales + evaluación/diagnóstico + TDL |
| `/chillan/tea-comunicacion` | `/servicios/tea-trastorno-espectro-autista` | Señales; quitar el «40 %» |
| `/servicios/terapia-del-habla-infantil-chillan` (282 palabras) | `/servicios/trastornos-del-habla` | — |
| `/servicios/test-de-lenguaje-infantil-chillan` (344 palabras) | `/servicios/evaluacion-del-lenguaje-infantil-chillan` | Mención de pruebas estandarizadas |

**Se mantienen** `/chillan/dislexia`, `/chillan/lectoescritura` y `/chillan/disfemia`, porque no tienen gemela en `/tratamientos`. Hay que reforzarlas, o moverlas a `/tratamientos/` en una segunda fase. El hub `/chillan` pasa a listar las 6 páginas de tratamiento más esas 3 (es el hub «Tratamientos en Chillán»).

La plantilla de cada página de tratamiento queda así:
- H1 «{Patología} en niños: tratamiento en Chillán».
- Bloque «Señales para consultar» (lo migrado).
- Cómo es la terapia.
- Evaluación.
- FAQ.
- CTA.
- Enlace al glosario («qué es») y al hub informativo («guías para padres»).

**Antes de ejecutar:** sacar de GSC las impresiones y consultas por URL a 90 días de cada par, para confirmar cuál conserva el tráfico. Si la de `/chillan/*` recibe más, invertir el sentido de la redirección. **Después del deploy:** reenviar el sitemap, inspeccionar las URLs destino y medir a 28 días. Es la recomendación de mayor impacto para «{patología} Chillán», y además simplifica el mantenimiento.

### E2 · Jerarquía de la entidad local: home = marca, pilar = categoría, schema completo solo en una página

- **Home** (`app/page.tsx`): entidad, marca y las dos líneas. Grafo `WebSite` + `MedicalBusiness` completo (sin reviews) + `Person` + `WebPage` (ver §8.1).
- **Pilar** (`app/fonoaudiologa-ninos-chillan/page.tsx`): la página principal de «fonoaudiólogo/a infantil Chillán». Su `MedicalBusiness` (líneas 42–80) pasa a `Service` + `{"@id": "#business"}`.
- **`/servicios`, `/contacto-…` y `/sobre-…`:** cambiar `buildMedicalBusinessJsonLd({...})` por una referencia `{"@id": MEDICAL_BUSINESS_ID}`. `/sobre-…` conserva `Person` (§QW6) y `/contacto-…` conserva `ContactPage`.
- **Enlaces contextuales:** desde las ~90 páginas informativas infantiles, cambiar el enlace genérico de cierre por uno al **pilar** con anchor variable («fonoaudióloga infantil en Chillán», «evaluación de lenguaje en Chillán»). Hoy el pilar recibe casi todos sus enlaces del footer.
- **Comunas:** nueva sección en el pilar: «Familias de Chillán Viejo, San Carlos, Bulnes, Coihueco y otras comunas de Ñuble» (texto breve; la atención es presencial en Chillán). Sin URLs por comuna.
- **GBP:** el «Sitio web» de la ficha apunta a `https://www.katialafono.cl/?utm_source=google&utm_medium=organic&utm_campaign=gbp`. El canonical ya limpia el parámetro. Revisar la categoría principal («Logopeda» / «Fonoaudiólogo», según lo que ofrezca GBP en Chile), los servicios y la frecuencia de reseñas. Nada de esto se puede ver desde el repo.

### E3 · Voz online: menos URLs, más confianza

**Archivos:** `app/(site)/voz-online/*`, `app/(site)/voz-online/_components/LatamVoiceLinks.tsx`, `app/_components/Footer.tsx:109-127` y `next.config.ts`.

1. **Las 5 ciudades de Chile** (`fonoaudiologa-voz-{santiago,concepcion,temuco,vina-del-mar,antofagasta}`): 301 al hub `/voz-online/fonoaudiologa-de-voz-online`. Antes, sacar las impresiones por URL en GSC; si alguna tiene tráfico propio, reescribirla con el patrón honesto de las páginas de país. En el hub se agrega una sección «Desde Santiago, Concepción, Viña, Temuco o Antofagasta» que cubre la consulta sin crear doorways. Hay que quitar también los 5 enlaces del footer.
2. **Los 12 países:** mantener los que tengan impresiones en GSC a 90 días. Para el resto, juntarlos en `/voz-online/terapia-de-voz-desde-otro-pais` (ya existe), con una sección por país.
3. **México y Perú:** el title no debe empezar por «Terapeuta/Terapia de lenguaje». Propuesta para México: «Terapia de voz online para adultos en México, en español». La aclaración sobre la terminología va en el cuerpo, no en el title.
4. **Limpiar las páginas de tema** (nódulos, disfonía, fatiga, profesionales, docentes): quitar testimonios no verificados y la urgencia (QW3). Agregar `reviewedBy` y `lastReviewed` (E4).

### E4 · E-E-A-T para contenido de salud (YMYL)

- **`/sobre-katia-dominguez-fonoaudiologa-chillan`:** agregar el **número de registro de prestador individual de la Superintendencia de Salud**, verificable en el registro público, solo si Katia lo entrega. También la formación con año, la experiencia concreta (instituciones o colegios con los que trabaja, si lo autoriza), una foto profesional y los enlaces a perfiles públicos.
- **Plantillas de contenido clínico** (`app/preguntas/_components/PreguntaArticle.tsx`, `app/guias-padres/guia-ui.tsx`, `app/glosario/[slug]/page.tsx`, comparaciones): agregar un bloque visible «Escrito y revisado por Katia Domínguez, fonoaudióloga (U. de Chile) · Actualizado: {fecha}» y, en JSON-LD, `MedicalWebPage` con `reviewedBy: {"@id": "#person"}` y `lastReviewed`.
- **Fuentes:** una política única de citas (ASHA, MINSAL, MINEDUC/Decreto 170 cuando corresponda) y eliminar las cifras sin fuente.
- **Nueva página «Valores, pago y reembolso»**, o sección en `/agendar-…`, con datos reales: forma de pago, boleta, reembolso Isapre/seguro y si hay convenio Fonasa. **Solo con información confirmada por Katia.** Reduce la principal fricción antes del WhatsApp.

### E5 · Arquitectura de navegación, medición y proceso

1. **Hubs reales.** `/tratamientos` como índice de tratamientos (puede ser `/chillan` renombrado en la navegación) y `/voz-online` como índice de voz. Reemplazan los redirects de QW9.
2. **Footer reducido** (`app/_components/Footer.tsx`). Pasar de unos 50 enlaces a unos 15: pilar, servicios, evaluación, agendar, contacto, sobre, voz online y los hubs informativos. Lo demás queda en los hubs y en enlaces contextuales. Los encabezados del footer pasan de `<h3>` a `<p>` o `<h2>` con estilo.
3. **Módulo de enlaces internos por tema.** Ampliar `RelatedGuides` para que cada página informativa enlace a: (a) su página de tratamiento en Chillán (E1), (b) evaluación y (c) 2–3 hermanas. Primero hay que subir los enlaces entrantes de `/servicios/informe-fonoaudiologico-pie-chillan` (16) desde todo el clúster colegio/PIE/lectoescritura.
4. **Medición:**
   - GA4 (o eventos personalizados de Vercel Analytics) con el evento `whatsapp_click` y los parámetros `page_path` y `cta_position`, disparado por el mismo `trackWhatsAppLead`.
   - Panel «orgánico → contacto» por landing.
   - Sin esto, los titles se siguen optimizando con datos ciegos.
5. **Proceso:**
   - Una sola modificación de snippet por URL cada 28 días, con un grupo de control (URLs similares sin cambio), y sin cambiar el H1 junto al title.
   - Suspender los reintentos sobre comparaciones e hitos, que ya muestran rendimientos decrecientes, y pasar esas horas a E1–E4.
   - **Limpiar `SEO-CHANGELOG.md`** de las mediciones de otros sitios, y revisar la configuración del bot para que filtre por propiedad (`sc-domain:katialafono.cl`).

---

## 8. Titles, metas y JSON-LD listos para aplicar

Largo del title ≤ 60 y de la meta ≤ 156 caracteres, contados con Python. Solo se usan datos ya presentes en el sitio o en `lib/site.ts`.

| Página / archivo | Title propuesto | Meta propuesta |
| --- | --- | --- |
| `/` · `app/page.tsx:38-40` | Fonoaudióloga en Chillán para niños \| Katia Domínguez (53) | Fonoaudióloga infantil en Chillán, +20 años. Evaluación de lenguaje y habla con informe y terapia presencial. Voz online para adultos. Agenda por WhatsApp. (155) |
| `/fonoaudiologa-ninos-chillan` · `page.tsx:15-18` | Fonoaudiólogo infantil en Chillán: evaluación y terapia (55) | ¿Tu hijo habla poco, no arma frases o no se le entiende? Fonoaudióloga infantil presencial en Chillán: evaluación de 60 min, informe y plan. +20 años. (150) |
| `/servicios/evaluacion-fonoaudiologica` · `page.tsx:16-18` | Evaluación fonoaudiológica infantil en Chillán con informe (58) | Unos 60 minutos, presencial en Chillán: entrevista contigo, pruebas de lenguaje y habla según la edad, informe escrito y plan. Agenda por WhatsApp. (147) |
| `/agendar-hora-fonoaudiologo-infantil-chillan` · `page.tsx:38-40` | Agendar hora con fonoaudióloga infantil en Chillán (50) | Escribe por WhatsApp con la edad de tu hijo y el motivo. La primera cita es una evaluación con informe y plan. Lunes a viernes, 10:00 a 18:00. (142) |
| `/contacto-fonoaudiologa-chillan` · `page.tsx:27-29` | Contacto: fonoaudióloga infantil en Chillán \| WhatsApp (54) | WhatsApp +56 9 9549 7838, lunes a viernes de 10:00 a 18:00. Atención presencial en Chillán; el lugar exacto se confirma al agendar la evaluación. (145) |
| `/sobre-katia-dominguez-fonoaudiologa-chillan` · `page.tsx:22-24` | Katia Domínguez: fonoaudióloga infantil en Chillán (50) | Fonoaudióloga titulada en la Universidad de Chile, con postítulo en trastorno fonológico y más de 20 años en lenguaje, habla y lectoescritura infantil. (151) |
| `/servicios/terapia-lenguaje-infantil` · `page.tsx:16-18` | Terapia de lenguaje infantil en Chillán \| Presencial (52) | Para niños que hablan poco, no arman frases o no comprenden bien. Terapia presencial en Chillán, con la familia y ejercicios para casa. Agenda por WhatsApp. (156) |
| `/servicios/informe-fonoaudiologico-pie-chillan` | Informe fonoaudiológico para PIE en Chillán (43) | Evaluación presencial de unos 60 minutos con pruebas estandarizadas e informe para el PIE del colegio. En Chillán. Agenda por WhatsApp. (135) |
| `/voz-online/fonoaudiologa-de-voz-online` | *(mantener el actual)* | Ronquera, voz cansada, nódulos o disfonía: terapia de voz por videollamada en español, con fonoaudióloga desde Chile. Lun–vie, 10:00–18:00 hora de Chile. (153) |
| `/chillan/retraso-del-lenguaje` (QW1) | Retraso del lenguaje en Chillán: señales y evaluación (52) | Retraso del lenguaje en Chillán: pocas palabras a los 2 años o no junta dos. Evaluación presencial con informe y terapia. Agenda por WhatsApp. (142) |

Notas:
- **Pilar:** se usa «Fonoaudiólogo infantil» en el title (forma con más impresiones según el changelog) y «fonoaudióloga» en la meta y el H1, para cubrir las dos variantes sin repetir. **El H1 no cambia.**
- **Home:** la marca va al final y «para niños» separa la intención del pilar. Si el sitio quiere priorizar la voz online en el home, invertir el orden.

### 8.1 JSON-LD del home (reemplaza `app/page.tsx:98-112`)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.katialafono.cl/#website",
      "url": "https://www.katialafono.cl",
      "name": "Katia Domínguez",
      "alternateName": ["Katia Domínguez Fonoaudióloga", "katialafono.cl"],
      "inLanguage": "es-CL",
      "publisher": { "@id": "https://www.katialafono.cl/#business" }
    },
    {
      "@type": "MedicalBusiness",
      "@id": "https://www.katialafono.cl/#business",
      "name": "Katia Domínguez",
      "alternateName": "Fonoaudiologa Katia Dominguez - Chillan",
      "description": "Fonoaudióloga infantil en Chillán: evaluación y terapia de lenguaje y habla para niños, presencial. Terapia de voz online para adultos.",
      "url": "https://www.katialafono.cl",
      "image": "https://www.katialafono.cl/opengraph-image",
      "logo": "https://www.katialafono.cl/icon",
      "telephone": "+56995497838",
      "medicalSpecialty": "https://schema.org/SpeechPathology",
      "knowsLanguage": "es",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Chillán",
        "addressRegion": "Región de Ñuble",
        "addressCountry": "CL"
      },
      "geo": { "@type": "GeoCoordinates", "latitude": -36.5814696, "longitude": -72.0705339 },
      "areaServed": [
        { "@type": "City", "name": "Chillán" },
        { "@type": "City", "name": "Chillán Viejo" },
        { "@type": "AdministrativeArea", "name": "Región de Ñuble" }
      ],
      "hasMap": "https://www.google.com/maps?cid=8785110851903218280",
      "sameAs": [
        "https://www.google.com/maps?cid=8785110851903218280",
        "https://www.instagram.com/katialafono/"
      ],
      "openingHoursSpecification": [{
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "10:00",
        "closes": "18:00"
      }],
      "founder": { "@id": "https://www.katialafono.cl/#person" },
      "employee": { "@id": "https://www.katialafono.cl/#person" },
      "availableService": [
        { "@id": "https://www.katialafono.cl/servicios/evaluacion-fonoaudiologica#service" },
        { "@id": "https://www.katialafono.cl/servicios/terapia-lenguaje-infantil#service" },
        { "@id": "https://www.katialafono.cl/voz-online/fonoaudiologa-de-voz-online#service" }
      ]
    },
    {
      "@type": "Person",
      "@id": "https://www.katialafono.cl/#person",
      "name": "Katia Domínguez",
      "jobTitle": "Fonoaudióloga infantil",
      "url": "https://www.katialafono.cl/sobre-katia-dominguez-fonoaudiologa-chillan",
      "image": "https://www.katialafono.cl/KatiaDominguezFonoaudiologa.jpg",
      "alumniOf": { "@type": "CollegeOrUniversity", "name": "Universidad de Chile" },
      "worksFor": { "@id": "https://www.katialafono.cl/#business" }
    },
    {
      "@type": "WebPage",
      "@id": "https://www.katialafono.cl/#webpage",
      "url": "https://www.katialafono.cl",
      "name": "Fonoaudióloga en Chillán para niños | Katia Domínguez",
      "isPartOf": { "@id": "https://www.katialafono.cl/#website" },
      "about": { "@id": "https://www.katialafono.cl/#business" },
      "inLanguage": "es-CL"
    }
  ]
}
```

Notas:
- Se quitó el `sameAs` al `google.com/search?kgmid=…`: es una URL de resultados de búsqueda, no un perfil de la entidad.
- «Chillán Viejo» en `areaServed` solo si Katia confirma que atiende a esas familias. El home ya menciona San Carlos, Bulnes y Coihueco, así que se pueden agregar con el mismo criterio.
- Los `@id` de `availableService` deben existir en esas páginas. Hoy `#service` existe en terapia de lenguaje, así que hay que verificarlo en evaluación y voz.

### 8.2 Service para `/servicios/evaluacion-fonoaudiologica`

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.katialafono.cl/servicios/evaluacion-fonoaudiologica#service",
  "name": "Evaluación fonoaudiológica infantil",
  "serviceType": "Evaluación fonoaudiológica",
  "description": "Evaluación presencial de unos 60 minutos: entrevista con la familia, pruebas de lenguaje y habla según la edad, informe escrito y plan de tratamiento.",
  "url": "https://www.katialafono.cl/servicios/evaluacion-fonoaudiologica",
  "provider": { "@id": "https://www.katialafono.cl/#business" },
  "areaServed": { "@type": "City", "name": "Chillán" },
  "audience": { "@type": "PeopleAudience", "audienceType": "Familias con niños con dudas sobre lenguaje o habla" },
  "availableChannel": {
    "@type": "ServiceChannel",
    "serviceUrl": "https://wa.me/56995497838",
    "servicePhone": { "@type": "ContactPoint", "telephone": "+56995497838", "contactType": "reservas", "availableLanguage": "es" }
  }
}
```

Para TEL, dislalia y el resto de tratamientos se usa el mismo patrón (`@id` `…#service`, `provider` por `@id`), después de la consolidación E1.

### 8.3 Artículo clínico (plantilla para preguntas, comparaciones y glosario)

```json
{
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "@id": "{URL}#webpage",
  "url": "{URL}",
  "name": "{title}",
  "inLanguage": "es-CL",
  "medicalSpecialty": "https://schema.org/SpeechPathology",
  "audience": { "@type": "PeopleAudience", "audienceType": "Padres y madres" },
  "reviewedBy": { "@id": "https://www.katialafono.cl/#person" },
  "lastReviewed": "{YYYY-MM-DD}",
  "isPartOf": { "@id": "https://www.katialafono.cl/#website" },
  "mainEntity": {
    "@type": "Article",
    "headline": "{title}",
    "image": "https://www.katialafono.cl/opengraph-image",
    "datePublished": "{YYYY-MM-DD}",
    "dateModified": "{YYYY-MM-DD}",
    "author": { "@id": "https://www.katialafono.cl/#person" },
    "publisher": { "@id": "https://www.katialafono.cl/#business" }
  }
}
```

---

## 9. Orden sugerido de ejecución

| Semana | Qué | Por qué en ese orden |
| --- | --- | --- |
| 1 | QW1, QW2, QW3, QW4, QW5, QW9, QW10 | Bugs, riesgos y schema inválido; no tocan titles en medición |
| 1 | QW8 + configurar GA4 o eventos (E5.4) | Para medir todo lo que sigue |
| 2 | QW6 + E2 (grafo y jerarquía local) y, desde el 2026-12-15, QW7 | Una sola ventana de cambio de snippets |
| 3–4 | E1 (consolidación de patologías), con export de GSC por URL antes de empezar | Es el cambio de mayor impacto; requiere validación en GSC |
| 4–6 | E3 (voz) + E4 (E-E-A-T y página de valores con datos de Katia) | Dependen de decisiones y datos del negocio |
| 6+ | E5 (hubs, footer, módulo de enlaces y proceso) | Consolida la arquitectura |

**Después de cada deploy que toque URLs, redirects o el sitemap:** reenviar `sitemap.xml` en GSC, hacer URL Inspection a las URLs destino y comprobar con curl que no queden cadenas de redirección (§2.1).

---

## Anexo A · Comandos de verificación usados

```bash
curl -s https://www.katialafono.cl/robots.txt
curl -s https://www.katialafono.cl/sitemap.xml | grep -o '<lastmod>[^<]*' | sort | uniq -c | sort -rn | head
curl -s -o /dev/null -D - https://katialafono.cl/              # 308 → www
curl -s -o /dev/null -w '%{http_code}\n' https://www.katialafono.cl/voz-online      # 404
curl -s -o /dev/null -w '%{http_code}\n' https://www.katialafono.cl/tratamientos    # 404
git log -1 --format='%h %cI' 3189bb5                               # 2026-11-30T09:45:33-03:00 = lastmod dominante
grep -rl '"SpeechTherapy"' app | wc -l                             # 14
grep -rn -A4 '<TestimonialCard' app | grep 'name='                  # 22 testimonios en voz-online
for f in $(grep -rl --include='*.tsx' -e 'wa.me' -e 'whatsappUrl(' app | grep -v '^app/ads' | grep -v interno); do
  grep -q -e trackWhatsAppLead -e WhatsAppCTA -e StickyWhatsApp "$f" || echo "$f"; done   # 39 archivos
```

El rastreo de las 167 URLs se hizo con un script Python que lee el HTML de producción, sin JavaScript, porque todo el contenido llega en el SSR. Extrae title, meta, canonical, robots, H1–H3, los tipos JSON-LD, las palabras dentro de `<main>` y los enlaces internos. El script y el HTML quedaron en el scratchpad de la sesión, fuera del repo.
