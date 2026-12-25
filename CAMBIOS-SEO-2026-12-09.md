# Cambios SEO 2026-12-09 (segunda pasada, listos para revisión)

Rama local `seo-audit-1209` · base `bcbd553` · fuente: `REPORTE-SEO-2026-12-09.md`.
**Sin commit, sin push, sin deploy, sin build.** No se instaló nada ni se leyeron `.env*`.
En este worktree no hay `node_modules`, así que tampoco se corrió `tsc` ni `eslint`: hay que hacerlo en la ThinkPad (ver §3).

Validación hecha aquí, sin build:
- Sintaxis de los `.ts` tocados (`lib/local-business-schema.ts`, `lib/seo.ts`, `app/sitemap.ts`, `next.config.ts`) con `module.stripTypeScriptTypes` + `node --check`.
- Los builders de JSON-LD se ejecutaron en una copia temporal: el home sale sin `aggregateRating`/`review`, con `WebSite` + `MedicalBusiness` + `Person`, y `WebPage.@id` = `https://www.katialafono.cl/#webpage`.
- La regex de QW1 y la lógica de lastmod de QW2 se probaron con Node, la segunda sobre un clon `--depth 10` (como Vercel).

---

## 1. Cambios aplicados

### QW1 · Meta rota de `/chillan/retraso-del-lenguaje` + regex
**`app/chillan/[slug]/page.tsx`**
- `DESCRIPTION_OVERRIDES["retraso-del-lenguaje"]`: meta del §8 (142 car.).
- `TITLE_OVERRIDES["retraso-del-lenguaje"]`: «Retraso del lenguaje en Chillán: señales y evaluación» (53 car., sentence case). El H1 (`patologias.ts`) no cambia.
- Regex de `buildPatologiaMetadataDescription`: `/[.,;:!?-–—\s]+$/` → `/[.,;:!?\-–—\s]+$/u`.
  - **Por qué:** `?-–` era un rango U+003F–U+2013, que incluye todas las letras. La regex borraba palabras enteras desde el final: en Node, «…pocas palabras a los 2 años, no junta dos» quedaba en «…pocas palabras a los 2». Ahora solo quita puntuación y espacios finales.
  - En el crawl del informe, la única meta rota visible era la de `retraso-del-lenguaje`, y ahora tiene override. El arreglo de la regex protege a `disfemia` (la otra patología sin override) y a las que se agreguen después.

### QW2 · lastmod real en el sitemap
**`app/sitemap.ts`**
- `shallowBoundary()` lee `git rev-parse --git-path shallow`, que devuelve los commits límite del clon superficial.
- `git log` pasa a `--pretty=format:@@%H %cI`. Si el último commit visible de un archivo es un commit límite, su fecha queda como «no confiable» (`null`).
- `lastModifiedFor()` devuelve `Date | undefined`. Si no hay fecha confiable, la URL se publica **sin `<lastmod>`** (mejor ninguno que uno falso). Se quitó el fallback a `fs.statSync().mtime`.
- `lib/page-lastmod.json` (todas sus fechas son del 2026-10-17) queda solo para builds sin git.
- **Probado:** en un clon `--depth 10` el límite es `3189bb5`. Antes, 157/167 URLs heredaban su fecha (2026-11-30T12:45:33Z). Ahora esas ~150 salen sin lastmod y las ~17 con cambios recientes conservan su fecha real. En clon completo, las fechas son variadas y reales.
- **Ojo:** mientras Vercel clone superficial, la mayoría de las URLs saldrá sin lastmod. Para tener todas las fechas reales hay que activar el clon completo en Vercel (ver §2).
- Además se agregaron `/voz-online` y `/tratamientos` a `REDIRECT_PATHS` (QW9).

### QW4 · Sin `aggregateRating` ni `review` en el JSON-LD
**`app/page.tsx`**: `includeReviews: true` → `false`. Las reseñas siguen visibles en `GoogleReviewsSection`, con su enlace a Maps. La opción del builder se mantiene en `lib/local-business-schema.ts`, pero ya nadie la activa.

### QW5 · `medicalSpecialty` válido
14 archivos: `"SpeechTherapy"` → `"https://schema.org/SpeechPathology"`.
- `app/(site)/sintomas/*` (7)
- `servicios/conciencia-fonologica-chillan`, `servicios/estimulacion-temprana-del-lenguaje-chillan`
- `tratamientos/retraso-del-lenguaje-chillan`, `tratamientos/trastorno-fonologico-chillan`
- `voz-online/nodulos-vocales-tratamiento-online`, `paralisis-cordal-rehabilitacion-online`, `tratamiento-disfonia-online`: solo la línea de schema; no se tocaron testimonios ni copy.

El `MedicalBusiness` también declara ahora `medicalSpecialty` (constante `MEDICAL_SPECIALTY`).

### QW6 · Grafo de entidades unificado
**`lib/local-business-schema.ts`**
- Nuevas constantes: `PERSON_ID` (`/#person`), `WEBSITE_ID` (`/#website`), `MEDICAL_SPECIALTY`, `PERSON_REF` y `BUSINESS_REF`. Las dos últimas son referencias con `@id` + `name` + `url`, para que Article no pierda el nombre del autor o del publisher cuando la entidad completa no está en la página.
- `buildPersonJsonLd()` usa solo datos que ya están en el copy visible de `/sobre-…`: U. de Chile, postítulo en trastorno fonológico, foto, Instagram. **Sin número de registro**: falta que Katia lo entregue.
- `buildWebSiteJsonLd()`.
- `MedicalBusiness`: se agregan `medicalSpecialty`, `knowsLanguage: "es"` y `founder`/`employee` → `#person`.
- Se quitó de `sameAs` la URL `google.com/search?kgmid=…`, porque es una búsqueda y no un perfil (§8.1). La constante sigue en `lib/site.ts`, sin uso.

**`app/page.tsx`**: JSON-LD del home = `@graph` [`WebSite`, `MedicalBusiness` sin reseñas, `Person`] + el `WebPage` de siempre. **No se tocaron el title ni la meta del home** (ventana de medición hasta el 15-12).

**`app/(site)/sobre-…/page.tsx`**: el `Person` inline pasa a `buildPersonJsonLd()`. Su `url` ahora apunta a `/sobre-…`; antes apuntaba al home.

**`lib/seo.ts` `buildWebPageJsonLd`**
- `@id` del home: `https://www.katialafono.cl#webpage` → `https://www.katialafono.cl/#webpage`.
- Todas las WebPage suman `isPartOf: {"@id": "/#website"}` e `inLanguage: "es-CL"`.

**Reemplazos en 41 archivos + informe PIE:**
- 18 `provider: { "@type": "Person", … }` → `provider: { "@id": MEDICAL_BUSINESS_ID }`. Es el mismo patrón que ya usaban 12 páginas. Incluye `app/chillan/[slug]/page.tsx`, `app/servicios/*`, `app/(site)/tratamientos/*`, `app/(site)/servicios/evaluacion-*` e informe PIE (se eliminó su `address` anidado, que ya está en el negocio), más 2 de voz online.
- 24 `author: { "@type": "Person", … }` → `author: PERSON_REF`.
- 24 `publisher: { "@type": "Organization", name: "Katia Domínguez - Fonoaudióloga" … }` → `publisher: BUSINESS_REF`. Incluye uno nuevo en `glosario/tel`, que no tenía publisher.
- `image: ${SITE_URL}/opengraph-image` en los 24 objetos `Article`, entre ellos los templates `glosario/[slug]` y `guias-padres/guia-ui.tsx`, que cubren las ~54 URLs Article de producción. No se agregó en los `ItemList` de los hubs (`/dislalia`, `/guias-padres`, `/lectoescritura`, `/lenguaje-infantil`, `/tartamudez`), donde Article es solo un ítem de lista.

### QW8 · Tracking de WhatsApp y `tel:`
- **Nuevo** `app/_components/TrackedWhatsAppLink.tsx` (client): un `<a>` sin estilos propios que llama a `trackWhatsAppLead(href)`, igual que `WhatsAppCTA`. Sirve para enlaces dentro de server components.
- Se reemplazaron los **8 `<a>` de WhatsApp sin tracking** en 6 archivos:
  - `Header.tsx`: «Agendar hora» en escritorio y móvil.
  - `Footer.tsx`: WhatsApp.
  - `app/page.tsx`: 2.
  - `glosario/page.tsx`, `recursos/page.tsx` y `voz-online/_components/VoiceClusterPage.tsx`.
- **Corrección del informe:** el Anexo A cuenta 39 archivos, pero 33 de ellos son falsos positivos. Esas páginas pasan `whatsappHref` a `GuiaPage` (`guia-ui.tsx`), que ya renderiza `WhatsAppCTA` con tracking. Solo quedaban los 8 enlaces de arriba.
- **`tel:`**, con `BUSINESS_PHONE_E164` / `BUSINESS_PHONE_DISPLAY` de `lib/site.ts`, sin número hardcodeado:
  - `contacto-fonoaudiologa-chillan`: el «Teléfono / WhatsApp: 9 9549 7838», que ya existía, ahora es enlace `tel:`.
  - `agendar-hora-…`: nueva línea «Teléfono / WhatsApp: 9 9549 7838» con enlace `tel:` bajo el CTA. Usa el mismo rótulo que contacto.
- ⚠️ `trackWhatsAppLead` también dispara la **conversión «Contacto» de Google Ads** (`AW-18364805586/rBy6…`), igual que hoy en `WhatsAppCTA`. Con esto, los clics del header y del footer que vengan de un anuncio pasarán a contar como conversión. Conviene anotar la fecha de deploy en Ads para no leer el aumento como mejora de campaña.

### QW9 · Redirects de hubs 404
**`next.config.ts`** (308, solo la ruta exacta; las hijas no cambian):
- `/voz-online` → `/voz-online/fonoaudiologa-de-voz-online`
- `/tratamientos` → `/chillan`

Están marcados para reemplazarse por hubs reales (E5). Los mismos paths quedan en `REDIRECT_PATHS` del sitemap.

### §8 · Titles y metas (sin home)

| Archivo | Title nuevo | Meta nueva |
| --- | --- | --- |
| `app/fonoaudiologa-ninos-chillan/page.tsx` | Fonoaudiólogo infantil en Chillán: evaluación y terapia (55) | ¿Tu hijo habla poco, no arma frases o no se le entiende? … +20 años. (150) |
| `app/servicios/evaluacion-fonoaudiologica/page.tsx` | Evaluación fonoaudiológica infantil en Chillán con informe (58) | Unos 60 minutos, presencial en Chillán: … Agenda por WhatsApp. (147) |
| `app/(site)/agendar-hora-…/page.tsx` | Agendar hora con fonoaudióloga infantil en Chillán (50) | Escribe por WhatsApp con la edad de tu hijo y el motivo. … Lunes a viernes, 10:00 a 18:00. (142) |
| `app/(site)/contacto-…/page.tsx` | Contacto: fonoaudióloga infantil en Chillán \| WhatsApp (54) | WhatsApp +56 9 9549 7838, lunes a viernes de 10:00 a 18:00. … (145) |
| `app/(site)/sobre-…/page.tsx` | Katia Domínguez: fonoaudióloga infantil en Chillán (50) | Fonoaudióloga titulada en la Universidad de Chile, … (151) |
| `app/servicios/terapia-lenguaje-infantil/page.tsx` | Terapia de lenguaje infantil en Chillán \| Presencial (52) | Para niños que hablan poco, … Agenda por WhatsApp. (156) |
| `/chillan/retraso-del-lenguaje` | ver QW1 | ver QW1 |

- No cambió ningún H1. En contacto se alineó el `name` del `ContactPage` con el title nuevo.
- Antes de aplicar se revisaron las ventanas en `docs/seo/ctr-tracking.md` y `git log`. La última vez que se tocaron estos snippets fue entre el 18-10 y el 10-11: todas las ventanas ya cerraron.

**No aplicados del §8, a propósito:**
- **`/servicios/informe-fonoaudiologico-pie-chillan`.** El informe lo da como «0/70 en CTR test», pero la medición del 2026-11-23 en `ctr-tracking.md` lo marca **«mejoró»**: 0/39 (0 %) → 4/147 (2,72 %), en posición 6,2. Es el único snippet ganador medido del lote, así que se mantiene el title actual («Informe fonoaudiológico para PIE: qué es y quién lo pide»). Solo cambió su schema (provider).
- **Meta de `/voz-online/fonoaudiologa-de-voz-online`.** La propuesta fija «Lun–vie, 10:00–18:00 hora de Chile» y deja fuera «cualquier país de habla hispana», mientras la página dice que el horario «se coordina según tu zona horaria». Es una decisión de mercado (Chile vs. internacional; ver QW10 sobre `llms.txt`) y la tiene que tomar Katia.

---

## 2. Pendiente: necesita confirmación humana (no se tocó)

| Tema | Qué decidir o entregar | Dónde |
| --- | --- | --- |
| **QW3 testimonios** (22) y promesas de voz online | Confirmar el origen y el consentimiento de cada testimonio, o quitarlos. «Cupos limitados», «diagnosticamos remotamente», «evitar pabellón» | `app/(site)/voz-online/*` (lista en informe §5.3) |
| **Home title/meta** (§8) | Aplicar desde el **2026-12-15** (fin de la ventana del Lote 41) | `app/page.tsx:38-40` |
| Meta del hub de voz | ¿Horario fijo en hora de Chile o según zona horaria? ¿Mercado Chile o hispanohablante? | `voz-online/fonoaudiologa-de-voz-online`, `public/llms.txt`, `app/page.tsx:40` |
| Duración de la evaluación | «60 min» (resto del sitio) vs. «60-90 min» (agendar, FAQ y copy). La meta nueva de agendar ya no menciona duración, pero el FAQ y el copy siguen diciendo 60-90 | `agendar-hora-…/page.tsx` |
| «40 %» de TEA y «casos leves 3-4 meses…» | Fuente o eliminar | `app/chillan/[slug]/page.tsx` (`statSnippet`, override `tea-comunicacion`), `servicios/terapia-lenguaje-infantil` |
| Teléfono para llamadas | Confirmar que Katia contesta llamadas al +56 9 9549 7838. Si no, quitar los dos `tel:` | contacto, agendar |
| Registro de prestador (Superintendencia de Salud) | Número para `hasCredential` y para `/sobre-…` | `buildPersonJsonLd()` |
| `areaServed` Chillán Viejo / comunas | Confirmar antes de agregarlo al schema | `buildMedicalBusinessJsonLd` |
| Clon completo en Vercel | Activar la variable de clon profundo (el informe cita `VERCEL_DEEP_CLONE=true`; **verificar en la documentación vigente de Vercel**) para que todas las URLs tengan lastmod real | Panel de Vercel → Environment Variables |
| E1–E5 | Consolidación de patologías (con export GSC por URL antes), jerarquía local, voz, E-E-A-T y página de valores | informe §7 |

**Técnicos del informe que quedaron fuera de esta pasada** (no estaban en la lista pedida y se pueden hacer en otra tanda):
- `/interno/gsc` sin protección (QW10).
- `BreadcrumbList` duplicado en 3 páginas (S7).
- `speakable` apuntando a `article h1` en un home sin `<article>` (S8).
- Sentence case en los otros titles de §3.1.
- `<h3>` del footer.
- Código muerto en `app/(site)/evaluacion-fonoaudiologica-infantil-chillan`.
- Etiqueta `cta_position` en el tracking y GA4 (E5.4).

---

## 3. Cómo verificar

### En la ThinkPad (antes de merge)
```bash
git switch seo-audit-1209          # o abrir este worktree
npm ci                             # si hace falta
npx tsc --noEmit                   # tipos (TrackedWhatsAppLink, sitemap, PERSON_REF/BUSINESS_REF)
npm run lint
npm run build                      # debe compilar las 167 rutas sin errores
npm run start &                    # o npm run dev
```
Luego, contra `http://localhost:3000`:
```bash
# QW1: meta y title de retraso del lenguaje
curl -s localhost:3000/chillan/retraso-del-lenguaje | grep -o '<title>[^<]*\|<meta name="description" content="[^"]*'
# QW2: lastmod (en local con clon completo deben ser fechas variadas; ninguna dominante)
curl -s localhost:3000/sitemap.xml | grep -o '<lastmod>[^<]*' | sort | uniq -c | sort -rn | head
curl -s localhost:3000/sitemap.xml | grep -c '<loc>'          # ≈167, sin /voz-online ni /tratamientos
# QW9: redirects 308
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' localhost:3000/voz-online
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' localhost:3000/tratamientos
curl -s -o /dev/null -w '%{http_code}\n' localhost:3000/voz-online/mexico   # 200 (hijas intactas)
# QW4/QW5/QW6: schema
curl -s localhost:3000/ | grep -c aggregateRating                             # 0
grep -rn SpeechTherapy app | wc -l                                            # 0
curl -s localhost:3000/ | grep -o '"@id":"https://www.katialafono.cl/#[a-z]*"' | sort | uniq -c
```
Y a mano:
- **Rich Results Test / validator.schema.org** sobre `/`, `/sobre-…`, `/servicios/evaluacion-fonoaudiologica`, `/glosario/tel`, `/comparaciones/dislexia-vs-dislalia` y `/sintomas/hijo-habla-poco-edad-chillan`. Debe quedar sin errores, con Article con `image`, `author.name` y `publisher.name`, y sin `SpeechTherapy`.
- **Tracking:** en DevTools, clic en «Agendar hora» del header, en el WhatsApp del footer y en los enlaces de `/glosario` y `/recursos`. Revisar que `window.dataLayer` reciba `{event: "whatsapp_lead"}`.
- **`tel:`** en `/contacto-…` y `/agendar-…` desde el móvil: debe abrir el marcador.

### Después del deploy (producción)
1. `curl -s https://www.katialafono.cl/sitemap.xml | grep -o '<lastmod>[^<]*' | sort | uniq -c | sort -rn | head`: no debe quedar el valor `2026-11-30T12:45:33` dominante. Si casi todas las URLs salen sin lastmod, falta el clon completo en Vercel (§2).
2. **GSC → Sitemaps:** reenviar `sitemap.xml`.
3. **GSC → Inspección de URLs**, solicitar indexación de:
   - `/chillan/retraso-del-lenguaje`
   - `/fonoaudiologa-ninos-chillan`
   - `/servicios/evaluacion-fonoaudiologica`
   - `/servicios/terapia-lenguaje-infantil`
   - `/agendar-hora-fonoaudiologo-infantil-chillan`
   - `/contacto-fonoaudiologa-chillan`
   - `/sobre-katia-dominguez-fonoaudiologa-chillan`
   - `/` (solo por el schema)
4. Comprobar que `/voz-online` y `/tratamientos` respondan 308 en un solo salto (`curl -sI`).
5. **GSC → Mejoras** (datos estructurados) a los 7–14 días: no deben aparecer errores nuevos en Article ni en Breadcrumb.
6. **Medición de snippets:** registrar en `docs/seo/ctr-tracking.md` las 7 URLs del §8 con fecha de deploy. Medir a los 28 días, sin tocarlas mientras tanto (regla del informe §5.5). El home queda para el 15-12 como lote aparte.
7. **Ads:** anotar la fecha de deploy. Las conversiones «Contacto» pueden subir porque ahora también cuentan los clics del header y del footer.
8. Tras el deploy, anotar en `docs/ai-self-learn/log.md` + `INDEX.md`: lastmod con clon superficial, conteo real de enlaces sin tracking (8, no 39) y que el informe PIE es el snippet ganador.
