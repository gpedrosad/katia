# Consolidación de canibalización SEO — katialafono.cl

- **Fecha:** 2026-12-22
- **Rama:** `seo-consolidacion-canibalizacion`
- **Base:** pendiente de `docs/seo/auditoria-seo-2026-12-21.md` (§ 3.4 «Canibalización»), contrastado con `docs/gsc-informe-2026-08-23.md`, `docs/seo/ctr-tracking.md`, `SEO-CHANGELOG.md` y el contenido real de cada página.
- **Criterio aplicado:** enfoque conservador. Solo se consolidaron páginas con la misma intención de búsqueda y solapamiento real de contenido/keywords; las páginas con intención diferenciada (glosario/definición, guías por escenario para padres, preguntas puntuales, comparaciones, síntomas coloquiales sin jerga o páginas con tracción propia en GSC) se mantuvieron separadas.

---

## Resumen de decisiones

- **Redirecciones permanentes (`308`, `permanent: true`) agregadas en `next.config.ts`:** **10** (más sus 10 variantes `apexToCanonical` para `katialafono.cl` → `https://www.katialafono.cl/...`, ubicadas antes de la regla general de apex).
- **Cadenas de redirección verificadas:** **0** (ninguna redirección previa en `next.config.ts` apuntaba a ninguna de las 10 URLs consolidadas).
- **Rutas excluidas del sitemap (`REDIRECT_PATHS` en `app/sitemap.ts`):** las 10 URLs redirigidas.
- **Slugs retirados de generación estática/datos dinámicos:**
  - `app/chillan/[slug]/patologias.ts`: `dislalia`, `tel`, `lectoescritura`.
  - `app/glosario/terminos.ts`: `tdl` (también retirado de `STATIC_GLOSSARY_SLUGS` y de `relatedSlugs`).
  - `app/tartamudez/articulos.ts`: `/tartamudez/no-quiere-hablar-en-el-jardin`.
  - `lib/seo-routes.ts`: retiradas todas las rutas redirigidas.
- **Enlaces internos actualizados:** todos los enlaces en `app/`, `lib/` y `public/llms.txt` apuntan directo a la URL canónica (0 enlaces internos hacia URLs redirigidas).
- **No modificados:** landings de Ads (`app/ads/*`), `lib/ads-tracking.ts`, tracking de Google Ads (`AW-18364805586`) ni CTAs de WhatsApp (`wa.me/56995497838`).

---

## Análisis y decisiones por grupo

### 1. Dislalia

| Página analizada | Decisión | Canónica | Motivo | Contenido trasladado |
| --- | --- | --- | --- | --- |
| `/tratamientos/dislalia-infantil-chillan` | **Mantener (canónica local)** | `/tratamientos/dislalia-infantil-chillan` | Cubre señales por edad (3 a 7+ años), evaluación OFA/frenillo y terapia presencial de dislalia en Chillán; mejor posición en GSC (pos. 4,1 vs. 6,9). | Recibió de `/chillan/dislalia`: mención explícita a distorsión de fonemas (`r`, `s`, `l`), señal persistente a los 5-6 años y FAQ «¿Dónde se atiende la dislalia en Chillán?». |
| `/chillan/dislalia` | **Consolidar (308)** | `/tratamientos/dislalia-infantil-chillan` | Misma intención local («dislalia en Chillán»: evaluación, señales y terapia). Era una plantilla corta en caída en GSC (-164 impr, 0 clics, pos. 6,9) con FAQ ya duplicada en tratamientos. Retirada de `PATOLOGIAS`. | Señales no cubiertas y FAQ de atención presencial movidas a `/tratamientos/dislalia-infantil-chillan`. |
| `/dislalia` | **Mantener separada** | `/dislalia` | Intención de hub de guías prácticas para padres (`CollectionPage`) sobre dudas específicas (`no-pronuncia-la-s`, `cambia-sonidos-al-hablar`, `lo-entienden-en-casa-no-afuera`). | — |
| `/glosario/dislalia` | **Mantener separada** | `/glosario/dislalia` | Intención informativa de definición y clasificación clínica («qué es dislalia», funcional/orgánica/audiógena, rotacismo, sigmatismo, lambdacismo, deltacismo). | — |
| `/sintomas/nino-pronuncia-mal-chillan` | **Mantener separada** | `/sintomas/nino-pronuncia-mal-chillan` | Intención por síntoma cotidiano sin terminología clínica («no se le entiende al hablar», «habla como bebé», «pronuncia mal»); cubre dislalia, trastorno fonológico y frenillo; marcada como oportunidad SERP LOW. | — |
| `/servicios/trastornos-del-habla` | **Mantener separada** | `/servicios/trastornos-del-habla` | Intención amplia de categoría paraguas que ordena 5 trastornos del habla (dislalia, trastorno fonológico, apraxia, tartamudez y disartria). | — |

---

### 2. TEL / TDL

| Página analizada | Decisión | Canónica | Motivo | Contenido trasladado |
| --- | --- | --- | --- | --- |
| `/glosario/tel` | **Mantener (canónica definición TEL/TDL)** | `/glosario/tel` | Ya tiene H1 «¿Qué es el TEL (TDL)?», cita ASHA, tipos expresivo/mixto e historial en GSC (31 impr, pos. 8,6). | Recibió de `/glosario/tdl`: sección «Causas posibles» (base multifactorial), ejemplos cotidianos por edad (3 y 4-5 años) y FAQ «¿El TDL afecta el aprendizaje escolar?». |
| `/glosario/tdl` | **Consolidar (308)** | `/glosario/tel` | Sinónimo exacto del mismo trastorno («TEL y TDL son el mismo diagnóstico con distinto nombre»). Estuvo huérfana hasta el Lote 12 y registró 0 impresiones. Retirada de `GLOSARIO_TERMINOS` y `STATIC_GLOSSARY_SLUGS`. | Causas posibles, ejemplos cotidianos y FAQ de aprendizaje escolar trasladados a `/glosario/tel`. |
| `/glosario/disfasia` | **Mantener separada** | `/glosario/disfasia` | Término histórico específico buscado como «qué es la disfasia»; mantiene relevancia directa para esa consulta y enlaza a `/glosario/tel` y `/tratamientos/tel-trastorno-especifico-lenguaje-chillan`. | — |
| `/tratamientos/tel-trastorno-especifico-lenguaje-chillan` | **Mantener (canónica local TEL/TDL)** | `/tratamientos/tel-trastorno-especifico-lenguaje-chillan` | Lidera en GSC entre las 3 páginas locales de TEL/TDL (180 impr, +175 delta, pos. 5,5) e incluye pruebas locales (TEPROSIF-R, TECAL, STSG), escuela de lenguaje e informe PIE. | Recibió de `/servicios/tel-trastorno-especifico-lenguaje`: tarjetas «TEL Expresivo» y «TEL Mixto», sección de 6 áreas «Cómo ayudamos a niños con TEL» y FAQs «¿El TEL afecta la inteligencia?» y «¿Cómo se diferencia el TEL del retraso del lenguaje?». Se corrigió además el enlace de «¿el TEL se cura?» hacia `/preguntas/el-tel-se-cura`. |
| `/servicios/tel-trastorno-especifico-lenguaje` | **Consolidar (308)** | `/tratamientos/tel-trastorno-especifico-lenguaje-chillan` | Competía directamente por la misma intención («TEL y TDL: evaluación y terapia en Chillán») con menor rendimiento en GSC (56 impr, pos. 12,2). | Tipos de TEL (expresivo/mixto), 6 áreas de intervención y 2 FAQs únicas movidas a `/tratamientos/tel-trastorno-especifico-lenguaje-chillan`. |
| `/chillan/tel` | **Consolidar (308)** | `/tratamientos/tel-trastorno-especifico-lenguaje-chillan` | Tercera página local sobre «TEL en Chillán»; plantilla corta en fuerte caída en GSC (-356 impr, 40 impr, 0 clics). Retirada de `PATOLOGIAS`. | Señales y duración de evaluación (~60 min) integradas en la canónica sin duplicar copy. |
| `/preguntas/el-tel-se-cura` | **Mantener separada** | `/preguntas/el-tel-se-cura` | Intención informativa puntual de pronóstico («el tel se cura» / «tdl se cura»); excelente tracción en GSC (6 clics / 607 impr / pos. 4,8 en 28 días). | — |
| `/preguntas/como-se-diagnostica-el-tel` | **Mantener separada** | `/preguntas/como-se-diagnostica-el-tel` | Intención específica de proceso diagnóstico («tel diagnostico» / «diagnostico tel», pos. 1,0 en GSC). | — |
| `/comparaciones/tel-vs-retraso-del-lenguaje` | **Mantener separada** | `/comparaciones/tel-vs-retraso-del-lenguaje` | Intención comparativa con tablas entre dos cuadros distintos (retraso transitorio vs. TEL/TDL); tracción propia (1 clic / 136 impr en 14 días). | — |

---

### 3. Evaluación

| Página analizada | Decisión | Canónica | Motivo | Contenido trasladado |
| --- | --- | --- | --- | --- |
| `/servicios/evaluacion-fonoaudiologica` | **Mantener (canónica de evaluación)** | `/servicios/evaluacion-fonoaudiologica` | Existe y es la página principal del servicio (102 impr, 1 clic en ago; 31 impr, pos. 7,4 en nov; ya recibe la redirección de `/evaluacion-fonoaudiologica-infantil-chillan`). | Recibió tabla comparativa de áreas evaluadas (lenguaje infantil vs. habla y pronunciación), bloque «Test de lenguaje estandarizados en Chile» (TEPROSIF-R, TECAL y STSG) y 3 FAQs únicas sincronizadas en HTML y `FAQPage`. |
| `/servicios/evaluacion-del-lenguaje-infantil-chillan` | **Consolidar (308)** | `/servicios/evaluacion-fonoaudiologica` | Misma consulta presencial de 60 min; < 7 impr en GSC (Lote 5). Dependía de meta-copy («no en la evaluación fonoaudiológica general») para justificarse aparte. | Áreas evaluadas en lenguaje (vocabulario, comprensión, frases, uso en contexto, relato), señales y tabla diferencial lenguaje vs. habla movidas a `/servicios/evaluacion-fonoaudiologica`. |
| `/servicios/evaluacion-del-habla-infantil-chillan` | **Consolidar (308)** | `/servicios/evaluacion-fonoaudiologica` | Misma consulta presencial enfocada en pronunciación; < 7 impr en GSC y sin tracción en top páginas. | Áreas del habla (sonidos alterados, patrones fonológicos, inteligibilidad, praxias, fluidez) y FAQ sobre diferencia habla vs. lenguaje y dislalia movidas a `/servicios/evaluacion-fonoaudiologica`. |
| `/servicios/test-de-lenguaje-infantil-chillan` | **Consolidar (308)** | `/servicios/evaluacion-fonoaudiologica` | Página corta (< 7 impr en GSC) que describía los test estandarizados aplicados dentro de la misma evaluación. | Listado de test TEPROSIF-R, TECAL y STSG y FAQ correspondiente movidos a `/servicios/evaluacion-fonoaudiologica`. |
| `/servicios/informe-fonoaudiologico-pie-chillan` | **Mantener separada** | `/servicios/informe-fonoaudiologico-pie-chillan` | Intención transaccional específica para documento escolar PIE / Decreto 170 / escuela de lenguaje; una de las mejores páginas del sitio en GSC (9 clics / 125 impr, CTR 7,20 % en ago; 4 clics / 147 impr en nov). | — |
| `/recursos/primera-evaluacion-fonoaudiologica-infantil` | **Mantener separada** | `/recursos/primera-evaluacion-fonoaudiologica-infantil` | Intención informativa de preparación para padres («qué esperar», «cómo explicarle al niño», «qué llevar»); fuerte tracción en GSC (351 impr, 2 clics, pos. 6,1 en 28 días). | — |
| `/preguntas/puedo-pedir-solo-una-evaluacion` | **Mantener separada** | `/preguntas/puedo-pedir-solo-una-evaluacion` | Duda específica de objeción previa a agendar (si pedir evaluación obliga a iniciar terapia). | — |
| `/preguntas/que-preguntar-en-la-primera-visita` | **Mantener separada** | `/preguntas/que-preguntar-en-la-primera-visita` | Guía práctica puntual de cuatro preguntas para la devolución de la evaluación. | — |

---

### 4. Lectoescritura y dislexia

| Página analizada | Decisión | Canónica | Motivo | Contenido trasladado |
| --- | --- | --- | --- | --- |
| `/servicios/dificultades-lectoescritura` | **Mantener (canónica de lectoescritura)** | `/servicios/dificultades-lectoescritura` | Servicio principal de lectura y escritura en Chillán (2 clics, 41 impr, CTR 4,88 %, pos. 5,9); ya absorbe `/servicios/problemas-lectoescritura-chillan` y cubre todas las señales y la conexión con el lenguaje oral. | No fue necesario agregar texto nuevo: las 4 señales y la FAQ de `/chillan/lectoescritura` ya estaban cubiertas de forma más completa en esta página. |
| `/chillan/lectoescritura` | **Consolidar (308)** | `/servicios/dificultades-lectoescritura` | Duplicado local directo sobre dificultades de lectura/escritura y base en lenguaje oral en Chillán; en caída (-67 impr, CTR 1,23 %). Retirada de `PATOLOGIAS`. | Contenido ya cubierto íntegramente en `/servicios/dificultades-lectoescritura`. |
| `/chillan/dislexia` | **Mantener separada** | `/chillan/dislexia` | Única landing local orientada a «fonoaudiología y dislexia en Chillán» con tracción propia en GSC (2 clics, 68 impr, CTR 2,94 %, pos. 7,3). Criterio conservador. | — |
| `/glosario/dislexia` y `/glosario/conciencia-fonologica` | **Mantener separadas** | Propias | Intención informativa de definición clínica breve. | — |
| `/servicios/conciencia-fonologica-chillan` | **Mantener separada** | `/servicios/conciencia-fonologica-chillan` | Servicio específico para etapa preescolar (4-5 años, rimas, sílabas y fonemas antes de primero básico), distinto de dificultades escolares de lectura y escritura. | — |
| `/lectoescritura` y sus 5 guías (`confunde-letras-al-leer`, `escribe-letras-al-reves`, `le-cuesta-leer-en-primero`, `el-colegio-dice-dislexia`, `habilidades-de-conciencia-fonologica`) | **Mantener separadas** | Propias | Hub y guías de cola larga para padres con intenciones diferenciadas y consultas activas en GSC. | — |

---

### 5. No comprende

| Página analizada | Decisión | Canónica | Motivo | Contenido trasladado |
| --- | --- | --- | --- | --- |
| `/sintomas/nino-no-entiende-instrucciones-chillan` | **Mantener (canónica de comprensión)** | `/sintomas/nino-no-entiende-instrucciones-chillan` | Página más completa (respuesta rápida, desglose comprensión/atención/TEL/TEA, TECAL) y mejor posicionada en GSC (página 1, pos. 4,1, 23 impr). | Recibió de `/sintomas/mi-hijo-no-comprende-chillan`: señal de 18-24 meses y preguntas simples («¿dónde está?», «¿qué quieres?», «¿por qué?»), punto sobre audición en «¿Qué puede estar pasando?», FAQ «¿Es problema de audición o de lenguaje?» y bloque `RelatedGuides` (`otitis-audicion-y-lenguaje`, `entiende-pero-no-habla`, `que-contarle-a-la-educadora`, `fonoaudiologo-o-psicologo`). Se corrigió además la errata «comprensión y comprensión» → «comprensión y lenguaje». |
| `/sintomas/mi-hijo-no-comprende-chillan` | **Consolidar (308)** | `/sintomas/nino-no-entiende-instrucciones-chillan` | Duplicado real ya señalado como candidato de consolidación en `SEO-CHANGELOG.md` (Lote 5): misma intención sobre lenguaje comprensivo infantil en Chillán y < 7 impr en GSC. | Señales de preguntas/edad temprana, FAQ de audición vs. lenguaje y enlaces a guías relacionadas movidos a `/sintomas/nino-no-entiende-instrucciones-chillan`. |

---

### 6. No habla en el jardín

| Página analizada | Decisión | Canónica | Motivo | Contenido trasladado |
| --- | --- | --- | --- | --- |
| `/preguntas/habla-en-casa-y-calla-en-el-jardin` | **Mantener (canónica)** | `/preguntas/habla-en-casa-y-calla-en-el-jardin` | Taxonomía adecuada bajo `/preguntas/` (la propia guía aclara que callarse en el jardín no es tartamudez) y título alineado a la búsqueda natural de padres. | Recibió de `/tartamudez/no-quiere-hablar-en-el-jardin`: sección «Qué preguntarle a la educadora» (4 preguntas), sección «Si además se traba» y 3 FAQs («¿Si habla en casa, el jardín está exagerando?», «¿Le exijo que salude al llegar?», «¿Esto es tartamudez?»). |
| `/tartamudez/no-quiere-hablar-en-el-jardin` | **Consolidar (308)** | `/preguntas/habla-en-casa-y-calla-en-el-jardin` | Duplicado exacto creado el mismo día (2026-10-17) con las mismas keywords y recomendaciones, y ubicado bajo `/tartamudez/` pese a no tratarse de tartamudez. Retirada de `TARTAMUDEZ_ARTICULOS`. | Preguntas para la educadora, sección sobre fluidez/trabas y las 3 FAQs movidas a `/preguntas/habla-en-casa-y-calla-en-el-jardin`. |

---

### 7. «Fonoaudióloga infantil en Chillán»

| Página analizada | Decisión | Canónica | Motivo | Contenido trasladado |
| --- | --- | --- | --- | --- |
| `/` (Home) | **Mantener separada** | `/` | Portada del negocio completo (infantil en Chillán + voz online adultos, reseñas Google y consultas de marca/genéricas); principal captadora de tráfico (22 clics / 1.973 impr en ago; 6 clics / 295 impr, CTR 2,03 % en dic). | — |
| `/fonoaudiologa-ninos-chillan` | **Mantener separada** | `/fonoaudiologa-ninos-chillan` | Página pilar dedicada en exclusiva a fonoaudiología infantil en Chillán (ya absorbe 4 redirecciones legacy; 4 clics / 645 impr en ago). `SEO-CHANGELOG.md` (Lotes 19 y 32) ya diferenció su rol respecto a la home. | — |
| `/servicios` | **Mantener separada** | `/servicios` | Catálogo navegacional estructurado de todos los servicios (`OfferCatalog`); intención propia con 1 clic / 207 impr (pos. 3,1). | — |
| `/sobre-katia-dominguez-fonoaudiologa-chillan` | **Mantener separada** | `/sobre-katia-dominguez-fonoaudiologa-chillan` | Perfil profesional, formación y enfoque clínico (E-E-A-T y búsquedas de marca/persona «Katia Domínguez»); 3 clics / 244 impr (pos. 3,2). | — |

---

## Verificación ejecutada

- `npx tsc --noEmit`: OK (0 errores).
- `npm run lint`: OK (0 errores; 0 warnings en archivos modificados).
- `npm run build`: OK (184/184 páginas estáticas generadas; `sitemap.xml` generado con **159 URLs** y **0** de las 10 rutas redirigidas).
- Enlaces internos: **0** referencias hacia las 10 URLs redirigidas en `app/`, `lib/` y `public/llms.txt`.
- Archivos de Ads (`app/ads/*`, `lib/ads-tracking.ts`, tracking `AW-18364805586`): **0** archivos modificados.

## Nota operativa post-deploy

Tras desplegar estos cambios en producción, conviene:
1. Verificar con `curl -I` que las 10 URLs consolidadas devuelven `308` en un solo salto a su canónica final.
2. Reenviar `https://www.katialafono.cl/sitemap.xml` en Google Search Console y validar las 159 URLs indexables y el retiro progresivo de las 10 URLs redirigidas.
