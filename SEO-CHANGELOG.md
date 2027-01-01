# SEO CHANGELOG — katialafono.cl


## 2027-01-01 — Corrida combinada (Claude Opus 5.6 vía Orca, effort high)

GSC al 2026-12-30 (28d 2026-12-03..30). Modelo: claude-opus-5-6 (effort high, suscripción contacto, vía Orca). Aplicado y verificado por Grok Bot (build OK, render local OK).

### Bloque A — CTR (title + meta, H1 igual; medir 2027-01-15) — propuestas diferidas del 28/12
- `/lectoescritura/escribe-letras-al-reves` (28d 0/231, p11,5; 7d 41 → 121 impr): title «Escribe letras al revés o invierte letras» → «¿Tu hijo escribe letras al revés? Cuándo consultar»; meta nueva.
- `/preguntas/es-normal-no-pronunciar-la-r-a-los-4` (0/103, p8,3; «a que edad se pronuncia la r» 0/4 p13,2): title → «¿A qué edad se pronuncia la R? Qué esperar a los 4 años»; meta sin la respuesta zero-click.

### Bloque B — Contenido
- CREATE: omitido (todas las queries candidatas ya tienen URL propia).
- BOOST `/voz-online/afonia-perdi-la-voz` (28d 0/238, p10,7; 7d 61 → 70 impr; «quede sin voz», «no me sale la voz», «cuantos dias dura una afonia»): 2 secciones («¿Cuántos días dura una afonía?» y «No me sale la voz: qué anotar antes de consultar») + 2 FAQs, sin cifras nuevas; enlaces a voz-despues-de-un-resfrio, cuanto-dura-la-terapia-de-voz y evaluacion-vocal-online. Medir 2027-01-15.

### Mediciones
- `/preguntas/que-hace-un-fonoaudiologo-infantil` (boost 16/12, 14 d): 1/66 p14,5 → 0/48 p18,5 — peor, muestra chica; medir 28 d el 2027-01-13.
- `/preguntas/que-es-la-anamnesis-del-pie` (nueva 16/12): 1/147 p4,5 en sus primeros 14 d.
- `/voz-online/polipos-en-las-cuerdas-vocales` (boost 02/12, 28 d): 0/51 p19,2 → 0/72 p26,7 — sin cambio claro.
- CTR 13/12 (14 d): `/voz-online/disfonia-por-estres` 0/110 p9,5 → 0/110 p9,6 y `/voz-online/afonia-perdi-la-voz` 0/95 p9,8 → 0/131 p11,8 — sin cambio claro.

## 2026-12-28 — Corrida combinada (Claude Opus 5.6 vía Orca, effort high)

### Bloque A — CTR (propuestas diferidas por congelamiento de 7 d hasta 2026-12-29)
- `/lectoescritura/escribe-letras-al-reves` y `/preguntas/es-normal-no-pronunciar-la-r-a-los-4` fueron tocadas el 2026-12-22 (`fe0c629`, consolidación 308). Propuestas de Opus 5.6 registradas para aplicar el 2026-12-30.

### Bloque B — Contenido
- **CREATE:** omitido (todas las queries candidatas ya tienen URL propia).
- **BOOST `/voz-online/disfonia-por-estres`** (`app/(site)/voz-online/disfonia-por-estres/page.tsx`): 28d 0/209 (0 %, p9,4; 7d 64 vs p7 35, +83 %). Queries: «se puede perder la voz por estres», «perdida de voz por estres». Se agregaron 2 secciones («¿Se puede perder la voz por estrés?» y «Qué anotar si tu voz falla en períodos de estrés») con enlaces a `/voz-online/reflujo-y-voz`, `/voz-online/voz-despues-de-un-resfrio` y `/voz-online/fonoaudiologa-de-voz-online`, más 2 FAQs nuevas. Sin cambios en title/meta/H1. `dateModified: 2026-12-28`. Congelada hasta 2027-01-04; medir 2027-01-11.

## 2026-12-25 — Corrida SEO combinada (CTR preguntas + boost conciencia fonológica)

**Contexto GSC:** últimos 7 d (17–23/12): 16 clics (-51,5 %), 4.796 impr (+3,6 %), CTR 0,33 %, pos 12,7. Freeze activo hasta el 29/12 para los 61 archivos tocados en el commit `fe0c629` (consolidación 308 del 22/12) y los commits del 22–23/12. Todas las URLs editadas hoy fueron verificadas contra git como no congeladas.

### Bloque A — CTR (title y meta description; medir 2027-01-08)
- **/preguntas/necesito-orden-medica-para-fonoaudiologo** (28 d: 103 impr, 1 clic, 0,97 %, p4,6): se elimina el «No» zero-click del título y del inicio de la meta. Title nuevo: «¿Necesito orden médica para el fonoaudiólogo? Qué llevar». Meta nueva: «Agenda en Chillán sin derivación previa. Qué llevar, qué hacer si el pediatra te dio una orden y cómo se pide el informe para el colegio o PIE.». H1 sin cambios.
- **/preguntas/cuanto-dura-una-terapia-de-lenguaje** (28 d: 155 impr, 2 clics, 1,29 %, p7,2): el title abre con la pregunta literal y nombra los 5 factores ya presentes en la página. Title nuevo: «¿Cuánto dura una terapia de lenguaje? 5 factores clave». Meta nueva: «Depende de las áreas a trabajar, el objetivo, cómo participa tu hijo, la práctica en casa y el colegio. Así se estima el plazo tras la evaluación.». H1 sin cambios.

### Bloque B — Expansión de contenido
- **Página nueva (CREATE):** omitida. No hay brecha limpia sin canibalización fuera de ciudades chilenas vetadas; las páginas internacionales `/voz-online/*` se evaluarán tras vencer el freeze del 29/12.
- **BOOST /lectoescritura/habilidades-de-conciencia-fonologica** (28 d: 156 impr, 0 clics, p7,4; 14 d: 33 → 123, +272,7 %): se profundiza la diferencia entre conciencia fonológica y conciencia fonémica (bloque comparativo), ejemplos en tareas cotidianas y de lectura/escritura inicial, sección «Errores comunes al practicar en casa» y +2 FAQs (total 6). Title, meta y H1 sin cambios.
- **ADJUST:** actualización de `SEO-CHANGELOG.md` y `docs/seo/ctr-tracking.md`.

## 2026-12-23 — Corrida SEO combinada (CTR + boost voz y menopausia)

**Contexto GSC:** últimos 7 d (16–22/12): 20 clics, 4900 impr, CTR 0,41 %, pos 11,9. Los 7 d previos: 29 clics, 4667 impr, CTR 0,62 %, pos 10,6. Freeze activo hasta el 29/12 por la consolidación 308 de Gonzalo (22/12). Solo se editaron URLs no congeladas y ningún archivo compartido.

### Bloque A — CTR (title/meta/H1)
- **/dislalia/no-pronuncia-la-s** (28 d: 543 impr, 0 clics, p6,8): title nuevo «¿Tu hijo no pronuncia la S? Qué mirar y cuándo consultar». La meta abre con el ejemplo «tapo» por sapo y nombra los dos criterios de la página. H1 sin cambios.
- **/glosario/logopeda** (28 d: 457 impr, 0 clics, p7,5): title nuevo «¿Logopeda y fonoaudiólogo es lo mismo? Qué cambia en Chile». La meta suma «logopedia y fonoaudiología» y adelanta lo que se explica por país e idioma. H1 y headline del Article pasan a «¿Qué es un logopeda? ¿Es lo mismo que un fonoaudiólogo?». dateModified 2026-12-23.
- **/lenguaje-infantil/a-que-edad-empieza-a-hablar-un-bebe** (28 d: 550 impr, 0 clics, p10,2): title nuevo «¿A qué edad hablan los bebés? Del balbuceo a «mamá»». La meta deja de responder todo. El H1 se mantiene con la constante `H1` nueva. Se evita «niños» para no canibalizar /recursos/hitos-del-lenguaje-por-edad (congelada).

### Bloque B
- **Página nueva:** no se crea. Los gaps del brief ya tienen URL dueña (conciencia fonológica, Antofagasta, estimulación del lenguaje, disartria) y no se crean ciudades chilenas.
- **Boost /voz-online/voz-y-menopausia:** 2 secciones nuevas («Si además notas sequedad, carraspeo o cansancio» y «Qué anotar antes de la primera sesión») y 3 FAQs nuevas (qué anotar, cuántas sesiones, reflujo o garganta seca). Nuevos enlaces a reflujo-y-voz, fatiga-vocal-tratamiento-online, como-es-la-sesion-de-voz-online y cuanto-dura-la-terapia-de-voz. Prop `dateModified="2026-12-23"`. Title, meta y H1 sin cambios. Sin datos clínicos, plazos ni resultados.
- **Ajuste de enlaces:** no hace falta; logopedia-online-adultos y presbifonia ya enlazan a la página. Sitemap sin cambios.

Modelo: claude-opus-5-5.

**Corrección tras build de preview (Grok Bot):** Vercel falló porque `guiaMetadata` rechaza descripciones > 155 caracteres. Meta de /lenguaje-infantil/a-que-edad-empieza-a-hablar-un-bebe acortada (158 → 145: se quitó «si no llegan»). Meta de /glosario/logopeda acortada (162 → 154) manteniendo «logopedia y fonoaudiología».

## 2026-12-22 — SEO contenido nuevo (refuerzo /voz-online/proyeccion-de-voz)
- **Página nueva**: ninguna (sin huecos reales sin canibalización).
- **Refuerzo**: `/voz-online/proyeccion-de-voz` (28d: 28 impr, 1 clic, pos 8,5, x4,77). Se agregaron 3 secciones (proyección vocal vs. proyección de voz, pilares sin forzar y errores frecuentes, recorrido en terapia online con enlaces a `/voz-online/evaluacion-vocal-online`, `/voz-online/como-es-la-sesion-de-voz-online` y `/voz-online/cuanto-dura-la-terapia-de-voz`) y 3 FAQs nuevas con `FAQPage` JSON-LD automático. `dateModified` actualizado a `2026-12-22`. Sin cambios en title/meta/H1.

Log de optimizaciones SEO on-page, ordenadas por fecha (más reciente primero).

## 2026-12-22 — Hallazgos prioritarios de la auditoría `docs/seo/auditoria-seo-2026-12-21.md`

Sin cambios de URL, canonical ni redirects. Una URL nueva: `/privacidad`.

- **Promesas y frases de riesgo:** reescritas en el hub de voz, las 5 ciudades y las subpáginas de voz. Fuera «daños permanentes», «cuchillos», «el mejor tratamiento», «misma efectividad», «irreversible» y similares. Con ronquera de más de 2 semanas, el texto manda primero al médico u otorrinolaringólogo. Cambian los H1 de Concepción y Santiago.
- **Fuentes:** las URLs de ASHA `/public/…` y la de telepráctica estaban rotas (responden 200 con «Page Cannot Be Found»). Se reemplazaron por páginas del Practice Portal comprobadas una por una, o se quitaron. Fuera las citas de OMS (`developmental-disabilities-in-children`) y Minsal sin respaldo.
- **Cifras:** fuera `~7 %`, `58 %`, `6–10 %` y `20–30 %`. TEL: «entre 6,4% y 8,5%, según el país y la edad» (ASHA).
- **`/privacidad`:** página nueva, enlazada en el footer y en `lib/seo-routes.ts`; entra sola al sitemap.
- **Copy que explicaba el sitio:** reescrito en `/chillan/[slug]`, tratamientos, servicio TEA y glosario.
- **Erratas y footer:** «atenderne», «Sin limites», «Cuatro dudas» (son seis), H3 antes del H2 en Temuco, «Más de 42 familias» → «42 familias». Teléfono con enlace `tel:` en el footer.
- **Ojo al medir:** varias páginas tocadas están dentro de ventanas CTR abiertas (medición entre 2026-12-23 y 2027-01-04), entre ellas `/voz-online/higiene-vocal-cuidado-voz`.

Post-deploy: revisar el sitemap en GSC y pedir indexación de `/privacidad`, el hub de voz, Temuco, Viña del Mar, Antofagasta, Concepción, Santiago y `/chillan/tel`.

## 2026-12-21 — Quick wins pendientes del informe `REPORTE-SEO-2026-12-09.md` (confianza, datos y limpieza)

Contexto: QW1, QW2, QW4, QW5, QW6, QW8 y QW9 ya estaban en `main` (`eadfb21`, 2026-12-10) y verificados en producción el 2026-12-21. Esta pasada cierra lo que faltaba. No se tocó ningún H1, URL, canonical ni redirect.

- **QW3 · Testimonios sin origen documentado:** se quitaron las 11 secciones con 22 `TestimonialCard` de `app/(site)/voz-online/*`. Ninguno aparecía en `lib/google-reviews.ts`. Se restauran desde git si Katia confirma que son reales y autorizados.
- **QW3 · Promesas:**
  - Fuera «Cupos limitados / mensuales» del hub, de nódulos y de Santiago.
  - Santiago: «diagnosticamos remotamente» → «se trabajan por videollamada»; fuera «evitar pabellón».
  - Nódulos: fuera «inmensa mayoría… sin pabellón»; ahora dice que la terapia vocal es la primera opción antes de la cirugía.
  - Concepción: fuera «Monitoreo visual garantizado».
  - Profesionales de la voz: fuera «Garantizada total de anonimato».
  - FAQ de fatiga vocal: fuera «suele evitar cirugía».
- **QW10 · «40 %» de TEA sin fuente:** eliminado de `app/chillan/[slug]/patologias.ts`, del override de la meta de `tea-comunicacion` y de `/servicios/tea-trastorno-espectro-autista` (FAQ visible y JSON-LD).
- **QW10 · Duración de la evaluación:** en `/agendar-hora-fonoaudiologo-infantil-chillan`, «60 y 90 minutos» → «unos 60 minutos», como el resto del sitio (≈20 menciones y el schema). `pendiente:` que Katia confirme la duración real.
- **QW10 · `public/llms.txt`:** la voz online deja de decir «todo Chile»; ahora dice «adultos, en español, desde Chile», como el hub.
- **QW10 · Sentence case** en 10 titles: retraso del habla y apraxia (tratamientos), Temuco, Viña, disfonía online, el hub del glosario, glosario del retraso del habla, y los glosarios de dislalia, TEA y disartria. Solo cambian mayúsculas.
- **QW10 · `/interno/gsc`:** `isGscDashboardAuthorized` (`lib/gsc.ts`) falla cerrado en producción si no hay `GSC_DASHBOARD_SECRET`. Antes respondía 200 a cualquiera.
- **QW7 · Home no se tocó, a propósito:** la medición del 2026-12-15 dejó la meta del 01-12 como ganadora (0/411 → 6/295, CTR 2,03 %, «se mantiene»). El pilar ya se diferencia con su title del 2026-12-10.

Validación: los 21 `.ts`/`.tsx` editados parsean con esbuild. No hay `node_modules` en el worktree, así que no se corrieron `tsc`, lint ni build.
Post-deploy: URL Inspection de `/voz-online/fonoaudiologa-de-voz-online`, `/voz-online/nodulos-vocales-tratamiento-online`, `/servicios/tea-trastorno-espectro-autista` y `/chillan/tea-comunicacion`; comprobar que `/interno/gsc` muestre «Acceso restringido».

## 2026-12-21 — Lote CTR 2026-12-21: snippet de /preguntas/el-tel-se-cura

### `/preguntas/el-tel-se-cura`
- URL: `/preguntas/el-tel-se-cura`
- Consulta objetivo: `el tel se cura / tdl se cura / trastorno del lenguaje se cura`
- GSC 28d: 607 impr, 6 clics, 0,99 % CTR, pos 4,8
- TITLE → `¿El TEL se cura? Qué cambia con terapia (hoy llamado TDL)`
- DESCRIPTION → `El TEL, hoy TDL (trastorno del desarrollo del lenguaje), no se cura, pero puede mejorar mucho. Qué esperar con terapia, en casa y en el colegio.`
- H1 sin cambios: `¿El TEL se cura?`
- Modelo: `claude-opus-5-5`. Aplicado 2026-12-21. Medir 2027-01-04 (14 d).

## 2026-12-20 — Contenido nuevo: expansión de /voz-online/higiene-vocal-cuidado-voz

### `app/(site)/voz-online/higiene-vocal-cuidado-voz/page.tsx`
- Contexto GSC: 28d 47 impr, 1 clic, pos 10,4 (90d 126 impr, 2 clics, pos 8,8), crecimiento x1,32. La página solo tenía un H2 y 5 FAQs.
- Se agregaron 3 secciones H2 después de "10 reglas de oro para cuidar tu voz":
  - **"Pauta de higiene vocal y hábitos en el día a día"**: hábitos para sumar y evitar en jornada laboral, llamadas y videollamadas. Apunta a "pauta de higiene vocal" (p2) y "habitos de higiene vocal" (p38).
  - **"Hidratación, ambiente y el término «limpieza vocal»"**: hidratación del cuerpo y del ambiente (calefacción, aire acondicionado, aire seco) sin cifras nuevas; aclara qué se busca con "limpieza vocal" y enlaza a ejercicios para la voz y evaluación vocal. Apunta a "hidratación y cuerdas vocales" (p17), "limpieza vocal" (p10) y "que es la higiene vocal" (p10).
  - **"Salud vocal: cuándo consultar y acompañamiento online"**: señales generales para evaluar (manteniendo solo el plazo de 2 semanas ya presente), enlaces a voz en call center, proyección de voz y reflujo y voz; terapia en español por videollamada desde Chile con coordinación horaria. Apunta a "salud vocal" (p32) e "higiene vocal" (p11).
- 3 FAQs nuevas al final de `faqItems` (render en GeoFAQ + JSON-LD FAQPage): pauta de higiene vocal, «limpieza vocal», hábitos para quienes trabajan con la voz.
- `dateModified` → "2026-12-20". Sin cambios en title, description, alternates, keywords ni H1.
- Medir: 2027-01-03 (14 d) y 2027-01-17 (28 d)

## 2026-12-19 — Lote CTR 2026-12-19: reintento de dislexia vs dislalia y dislalia vs disartria (medición 14 d del 05/12)

Medición formal 14 d de los cambios CTR del 2026-12-05. Ventanas: antes 2026-11-21..2026-12-04 vs después 2026-12-05..2026-12-18.

- `/comparaciones/dislexia-vs-dislalia`: 3/2.466 (0,12 %, pos 7,2) → 1/1.340 (0,07 %, pos 7,4) — sin mejora (≤0,1 %), se reintenta hoy.
- `/comparaciones/dislalia-vs-disartria`: 0/1.129 (0,00 %, pos 6,9) → 0/833 (0,00 %, pos 8,0) — 0 clics, se reintenta hoy.

Cambios CTR aplicados hoy (modelo: `claude-opus-5-5` high effort; fecha de medición 14 d: **2027-01-02**):

### `/comparaciones/dislexia-vs-dislalia`

Consulta objetivo: `diferencia entre dislexia y dislalia` (28 d: 3.806 impr / 4 clics / 0,11 % / pos 7,3). Title → `Diferencia entre dislexia y dislalia: tabla comparativa`. H1 desacoplado: `Dislexia y dislalia en niños: cómo distinguirlas`. Meta → «La dislalia es una dificultad para pronunciar sonidos al hablar; la dislexia, para leer y escribir. Pueden ir juntas. Tabla, edades y evaluación en Chillán.». `dateModified: 2026-12-19`.
Modelo: claude-opus-5-5. Aplicado 2026-12-19. Medir 2027-01-02 (14 d).

### `/comparaciones/dislalia-vs-disartria`

Consulta objetivo: `diferencia entre dislalia y disartria` (28 d: 1.962 impr / 0 clics / 0,00 % / pos 7,4). Title → `Diferencia entre dislalia y disartria: tabla comparativa`. H1 desacoplado: `Dislalia y disartria en niños: cómo suena cada una`. Meta → «La dislalia es omitir, sustituir o distorsionar sonidos; la disartria, una alteración motora del habla de origen neurológico. Tabla y evaluación en Chillán.». `dateModified: 2026-12-19`.
Modelo: claude-opus-5-5. Aplicado 2026-12-19. Medir 2027-01-02 (14 d).

## 2026-12-18 — Contenido nuevo: boost de /lectoescritura/confunde-letras-al-leer

### `/lectoescritura/confunde-letras-al-leer`
- Página en crecimiento (28 d: 95 impr, 1 clic, pos media 6,3, x2,42; 90 d: 182 impr, pos 6,8). Sin cambios en TITLE, DESCRIPTION, keywords, h1, lead, related ni CTA; solo se agregó contenido.
- Nueva sección h2 «Qué significa confundir letras al leer»: distingue letras parecidas en la forma (b/d, p/q), cambiar cualquier letra y confundir palabras al leer adivinando por la primera letra. Enlace a /glosario/dislexia. Apunta a «confundir letras» (90 d: 5 impr, pos 10,4), «confundir las letras» (90 d: 3 impr, pos 6,7), «confunde las letras» (1 impr, pos 11,0), «confundir palabras al leer» (1 impr, pos 8,0) y «letras que confunden los dislexicos» (1 impr, pos 11,0).
- Nueva sección h2 «Leer y escribir no son lo mismo»: diferencia confundir letras al leer de escribirlas al revés, sin repetir el enlace existente a /lectoescritura/escribe-letras-al-reves; enlaza a /chillan/lectoescritura.
- Nueva sección h2 «Qué puedes hacer en casa»: frase corta con ayuda, anotar qué pasó, juegos de sonidos, leer juntos sin prueba. Enlaces a /lectoescritura/habilidades-de-conciencia-fonologica y /guias-padres/lectura-compartida-de-cuentos.
- 2 FAQs nuevas al final del array (alimentan el FAQPage JSON-LD existente): «¿Es normal que mi hijo confunda letras al leer?» y «¿Qué letras se confunden más al leer?».

Medir: 2027-01-01 (14 d) y 2027-01-15 (28 d)

## 2026-12-16 — Contenido nuevo: anamnesis del PIE + boost «qué hace un fonoaudiólogo infantil»

### `/preguntas/que-es-la-anamnesis-del-pie` (nueva)
- Página informativa para padres a quienes el colegio les pide una anamnesis para el PIE. Hoy la query cae en `/servicios/informe-fonoaudiologico-pie-chillan`, que es transaccional y no responde qué es.
- Queries reales (90 d hasta 2026-12-14, en la página de servicio): «anamnesis pie» 23 impr, pos 10,4, 0 clics; «anamnesis ministerio de educacion» 1 impr, pos 18.
- Contenido: qué es una anamnesis (categorías generales), que en el PIE la organiza el establecimiento (sin nombrar decretos ni formularios), cómo prepararse, diferencia entre anamnesis, evaluación (parte con entrevista con la familia) e informe, qué no decide la página y cierre con enlaces al informe PIE y a agendar en Chillán.
- 4 FAQs, related (5) y tambien (3).
- Agregada al final de `PREGUNTAS` en `app/preguntas/catalogo.ts`.
- Enlazada desde `tambien` de `/preguntas/el-pie-reemplaza-la-terapia`.

### `/preguntas/que-hace-un-fonoaudiologo-infantil` (boost)
- Sin cambios en PATH, TITLE, DESCRIPTION, keywords, crumb ni answer.
- 28 d: 160 impr, 1 clic, pos 15,4.
- Queries reales (90 d): «que hace un fonoaudiólogo infantil» 63 impr p6,9; «fonoaudiólogo infantil» 36 p12,2; «que hace una fonoaudióloga infantil» 28 p6,7; «fonoaudiología infantil» 11 p45,7; «que hace un fonoaudiologo» 6 p23,5; «que es una fonoaudióloga infantil» 5 p6,2; «fonoaudiología infantil que es» 2 p10; «fonoaudiologo pediatrico» 1 p11; «fono infantil» 1 p4.
- Nueva sección h2 «Fonoaudiología infantil: qué es y qué abarca». Define en pocas frases e incluye las variantes «fono infantil» y «fonoaudiólogo pediátrico». Enlaza una pregunta por área: lenguaje, habla, lectoescritura y comunicación, más el límite con psicología.
- Nueva sección h2 «¿Y con adultos?», breve. Enlaza a `/voz-online/fonoaudiologa-de-voz-online`.
- Ambas secciones van insertadas antes de «Qué haces tú en ese proceso».
- 2 FAQs nuevas: «¿Qué es la fonoaudiología infantil?» reemplaza a «¿Qué es una fonoaudióloga infantil?», porque esa FAQ ya existía. También se suma «¿Qué hace un fonoaudiólogo con adultos?».

Medir: 2026-12-30 (14 d) y 2027-01-13 (28 d)

## 2026-12-15 — (corrida CTR día por medio, copiado de ctr-tracking) Medición 14 d Lote 41 + revisión CTR (claude-opus-5-5): sin cambios

Medición 14 d (2026-12-15) del lote CTR 2026-12-01. Ventanas: antes 2026-11-17..11-30 vs después 2026-12-01..12-14 (GSC dataState all, filtro por URL).
- /glosario/praxias-orofaciales: 0/194 (pos 7,4) → 0/209 (pos 8,5). Segundo intento sin clics (17/11 y 01/12). Opus (high) decidió no hacer un tercer title: «praxias orofaciales» 0/173 p7,9 parece buscar ejercicios/imágenes y la página no los tiene; el snippet no puede prometerlos. Siguiente paso posible: sección de ejercicios validada por Katia (decisión de Gonzalo/Katia), no otro title.
- /: meta del 01/12 0/411 (pos 5,4) → 6/295 (2,03 %, pos 5,8). Mejoró: se mantiene.
- Revisión Opus de las 4 listas (praxias, habla-como-bebe 0/287 p8,1, necesito-orden-medica 1/133 p5,5, confunde-letras 0/103 p6,6): las 4 «no_tocar» (muestra chica, intención ajena o problema de posición). Revisado por Grok Bot: de acuerdo. Próximo: habla-como-bebe hacia el 22/12 (14 d del refuerzo 08/12).
- Sin PR hoy.

## 2026-12-14 — Contenido nuevo: profundización de /preguntas/el-tel-se-cura (BOOST)

### `/preguntas/el-tel-se-cura`
Página en crecimiento (28 d: 557 impr, 8 clics, pos media 5,1; x3,6). Sin cambios en title, description, H1, keywords ni bloques existentes. Se agregó al final del cuerpo:
- **«¿Cómo se llama ahora el TEL?»**: por qué aparecen TEL y TDL en informes antiguos, en el colegio («TEL expresivo», «TEL mixto») y en internet, y que lo importante son las dificultades concretas que describe el informe. Apunta a «tel como se llama ahora» (12 impr, p9,1), «tel o tdl» (2, p6,0), «tel y tdl es lo mismo» (2, p7,0) y «tel mixto» (90 d: 3, p3,7).
- **«Si no se cura, ¿qué cambia con la terapia?»**: áreas que se trabajan en general (comprensión, vocabulario, armar frases, contar lo que pasó), avance medido en la vida diaria y objetivos definidos por la evaluación. Sin plazos ni porcentajes. Refuerza «el tel se cura» (124, p3,9), «trastorno del lenguaje se cura» (31, p6,3) y «tdl se cura» (28, p4,7).
- **«Qué puedes hacer tú en casa»**: 4 bullets prácticos con enlaces nuevos a /preguntas/conviene-corregir-cuando-habla-mal, /preguntas/el-pie-reemplaza-la-terapia y /recursos/estimular-lenguaje-en-casa.
- **2 FAQs nuevas**: «¿El trastorno del lenguaje se puede superar?» (para «trastorno del lenguaje se cura», «el trastorno del lenguaje se cura»: 1, p5,0) y «¿El TEL se pasa solo con la edad?» (para «se quita», «no se cura?», «se cura?»).
- `tambien`: se sumó /preguntas/como-se-diagnostica-el-tel (para «diagnóstico tel», «causas del tel»).

Medir: 2026-12-28 (14 d) y 2027-01-11 (28 d)

## 2026-12-13 — Lote CTR 2026-12-13: voz online (perder la voz por estrés y afonía)

Search Console (último día 2026-12-12, dataState all). Modelo: claude-opus-5-5 (effort high, API Anthropic directa). Revisado y aplicado por Grok Bot. Medir 2026-12-27 (14 d: 2026-11-29..2026-12-12 vs 2026-12-13..2026-12-26).

### `/voz-online/disfonia-por-estres`
- Antes 28d (2026-11-15..2026-12-12): 2 clics / 201 impr / CTR 1,00 % / pos 9,2; 7d 0/54 vs prev7 0/56.
- Consultas: «perder la voz por estres» 0/7 p8,6; «se puede perder la voz por estres» 0/7 p8,9; «perdida de voz por estres» 0/4 p9,2; «quedar sin voz por estres» 0/2 p8,5; «disfonia por estres» 0/3 p31,7.
- Consulta objetivo: «perder la voz por estrés». Title y H1 (misma constante) «Disfonía por estrés: ¿se puede perder la voz?» → «Perder la voz por estrés: por qué pasa y qué hacer».
- Meta → «Quedarte sin voz o con la voz tensa por estrés tiene explicación. Por qué pasa, cuándo ver al otorrino y cómo ayuda la terapia de voz online por videollamada.»
- Motivo: las impresiones de primera página vienen de la formulación coloquial; «disfonía» rankea en p30+.

### `/voz-online/afonia-perdi-la-voz`
- Antes 28d: 0 clics / 132 impr / pos 9,0; 7d 0/47 vs prev7 0/48.
- Consultas: «perdí la voz» 0/3 p7; «no me sale la voz» p8; «quede sin voz» p9; «no tengo voz» p11; «que hacer si no tengo voz» p1; «que hacer si estoy afonica y no puedo hablar» p1 (1 impr cada una).
- Title «Afonía: me quedé sin voz, qué hacer y cuándo consultar» → «Me quedé sin voz (afonía): qué hacer y cuándo consultar» (vuelve al title del 21/10, igual al H1; el cambio del 30/10 se hizo con 16 impr).
- Meta → «¿No te sale la voz o no tienes voz? Qué hacer ahora, señales para ir al otorrino y cuándo sirve la terapia de voz online para adultos en Chile.»
- H1 sin cambios.

No tocadas (Opus): `/preguntas/cuanto-dura-una-terapia-de-lenguaje` (1 consulta con 1 impr) y `/voz-online/voz-ronca-causas-tratamiento` (137 impr sin consultas visibles). `/voz-online/voz-despues-de-un-resfrio` sigue en pausa (decisión 11/12).

## 2026-12-12 — Contenido nuevo: boost de /lectoescritura/escribe-letras-al-reves

### `/lectoescritura/escribe-letras-al-reves`
- Página en crecimiento (28 d: 134 impr, pos media 13,8, x4,4, 0 clics). Sin cambios en PATH, TITLE, DESCRIPTION, metadata, keywords ni encabezado de GuiaPage.
- 4 secciones nuevas antes de «Si el colegio pide un papel»:
  - «Qué significa que escriba letras al revés»: escritura en espejo con ejemplos (b/d, p/q, números espejados), sin cifras. Apunta a «letras al reves» (2 impr, p8,5) y «cuando escribem las letras al.reves que dice» (1 impr, p11).
  - «Escribir al revés no es lo mismo que leer al revés»: trazo vs. lectura; enlace a `/lectoescritura/le-cuesta-leer-en-primero`. Apunta a «leer al reves» (2 impr, p7,5 en 90 d).
  - «¿Escribir al revés es dislexia?»: enlaces a `/lectoescritura/el-colegio-dice-dislexia` y `/comparaciones/dislexia-vs-dislalia`.
  - «Qué puedes hacer en casa»: sin corregir cada letra, letra en palabra significativa, juegos con sonidos; enlace a `/lectoescritura/habilidades-de-conciencia-fonologica`.
- 3 FAQs nuevas al final (también en FAQ JSON-LD): «Mi hija escribe al revés, ¿tengo que preocuparme?» (query «mi hija escribe al reves», 2 impr, p5,5), «¿Es lo mismo leer al revés que escribir al revés?» y «¿Cómo se escribe: «al revés» o «alrevés»?» (queries ortográficas «como se escribe al revés» 10 impr p44,1 y «cómo se escribe al revés» 8 impr p48,4 en 90 d; «como se escribe al reves» 2 impr p71).
- `related`: se agregó `/lectoescritura/el-colegio-dice-dislexia`.

Medir: 2026-12-26 (14 d) y 2027-01-09 (28 d)

## 2026-12-10 — Contenido nuevo: expansión de /preguntas/es-normal-no-pronunciar-la-r-a-los-4 (BOOST, sin página nueva)

### `/preguntas/es-normal-no-pronunciar-la-r-a-los-4`
- Contexto (28 d hasta 2026-12-08): 96 impresiones, posición media 8,7, impresiones creciendo x2,7, 0 clics. Las queries muestran intención general sobre la R, no solo a los 4 años:
  - «mi hijo no pronuncia la r»: 4 impr, pos 24,8, 0 clics
  - «a que edad se pronuncia la r»: 2 impr, pos 17, 0 clics
  - «a que edad pronuncian la r»: 2 impr, pos 26, 0 clics
  - «hasta que edad es normal no poder pronunciar la r»: 1 impr, pos 12, 0 clics
  - (90 d) «mi hija no puede pronunciar la r»: 1 impr, pos 22, 0 clics
- Se agregaron 3 secciones antes de «Dónde seguir leyendo»:
  - «¿A qué edad se pronuncia la R?»: referencia publicada de erre fuerte hacia los 5 o 6 años, mayoría de sonidos más consolidada hacia los 4, ritmo individual y distinción R suave («pera») vs erre fuerte («perro»), sin edades para la R suave ni grupos consonánticos.
  - «Mi hijo no pronuncia la R: cuándo consultar»: señales (varios sonidos, poca inteligibilidad fuera de la casa, frustración o evitación, erre ausente pasados los 5 o 6) y rol de la evaluación del habla para distinguir dislalia de otra dificultad.
  - «¿Hasta qué edad es normal no decir la R?»: respuesta directa en la primera oración con la referencia de 5 o 6 años, matizada con la referencia publicada de 4 o 5 años cuando hay varios errores.
- Enlaces internos nuevos en el cuerpo: /preguntas/a-que-edad-se-le-entiende, /dislalia/lo-entienden-en-casa-no-afuera, /servicios/evaluacion-del-habla-infantil-chillan, /dislalia, /preguntas/hay-que-esperar-a-los-4-anos, /dislalia/cambia-sonidos-al-hablar, /preguntas/conviene-corregir-cuando-habla-mal.
- 3 FAQs nuevas: «¿A qué edad se pronuncia la R?», «¿Hasta qué edad es normal no pronunciar la R?», «¿Es lo mismo no decir la R que no decir la RR?».
- `tambien`: se agregó /preguntas/hay-que-esperar-a-los-4-anos.
- Sin cambios en TITLE, H1, DESCRIPTION, answer, metadata ni bloques existentes.

Medir: 2026-12-24 (14 d) y 2027-01-07 (28 d)
Copy: claude-opus-5-5 (effort high) vía API de Anthropic; revisado y aplicado por Grok Bot (run-2026-12-10).

## 2026-12-09 — Lote CTR 2026-12-09: tercer intento de hitos del lenguaje por edad + JSON-LD alineado

Search Console (último día completo 2026-12-08). 90d: 191 clics / 29.159 impr / CTR 0.66 % / pos 8.8. 7d (2026-12-02..2026-12-08): 15 clics / 4.671 impr / CTR 0.32 % / pos 10.5 vs prev7 (2026-11-25..2026-12-01): 22 clics / 5.096 impr / CTR 0.43 % / pos 8.3. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. No se tocaron páginas editadas en los últimos 7 días (02–08/12). Hoy se midió a 14 d el lote del 25/11 (antes 11–24/11 vs después 25/11–08/12). Medir 2026-12-23 (14 d).

### `/recursos/hitos-del-lenguaje-por-edad`

Antes: 28d (2026-11-11..2026-12-08): 3 clics / 1318 impr / CTR 0.23 % / pos 8.0; 7d 0/605 vs prev7 1/356. Consultas: «a que edad hablan los niños» 0 clics/208 impr, pos 8.8; «a que edad empiezan a hablar los bebés» 0 clics/33 impr, pos 9.9; «a qué edad hablan los bebés» 0 clics/29 impr, pos 10.2; «a que edad hablan los bebes» 0 clics/23 impr, pos 7.0.
Consulta objetivo: «a que edad hablan los niños». Title `¿A qué edad hablan los niños? Hitos del lenguaje por edad` → `¿A qué edad hablan los niños? Hitos de 11 meses a 5 años`. Meta → «Los niños empiezan a hablar entre los 11 y 14 meses. A los 2 años dicen unas 50 palabras. Revisa los hitos hasta los 5 años y cuándo consultar.». H1: igual. Motivo: El title (56 caracteres) recupera el dato concreto que tuvo mejor CTR (0,29 %) y lo amplía al rango hasta los 5 años para posicionar la página como guía de hitos por edad, no solo de bebés. La meta (143 caracteres) da la respuesta directa con datos del texto y suma «cuándo consultar» como motivo de clic. Además, se alinea webPageJsonLd.name con el title final.
Modelo: claude-opus-5-5. Aplicado 2026-12-09. Medir 2026-12-23 (14 d).

Nota de revisión (Grok Bot): la meta vieja estaba repetida 3 veces (metadata, Article y WebPage JSON-LD) y Article.headline también tenía el title del 04/11; se alinearon los tres con el title y la meta nuevos. dateModified sin tocar.

### Mediciones (sin control, no causal)

- L25 (11-25, 14d) `/recursos/primera-evaluacion-fonoaudiologica-infantil`: 2026-11-11..2026-11-24 2/156 (CTR 1.28 %, pos 6.8) → 2026-11-25..2026-12-08 1/158 (CTR 0.63 %, pos 8.4)

Lectura: L25 cerrada (14 d). medidas-y-madera-puertas empeoró (0,48 → 0,28 %, posición estable 4,8 → 4,5): hoy se revierte al snippet del 08/11 (el mejor medido, 0,61 %). puertas-de-madera-con-vidrio 1,37 → 0,15 % (ya revertida el 07/12; se mide el 21/12). primera-evaluacion-fonoaudiologica-infantil 2/156 → 1/158 con caída de posición 6,8 → 8,4 (muestra chica; se deja). agenda-para-psicologos 1/98 → 4/98 (1,02 → 4,08 %) aunque la posición bajó 6,6 → 10,4: se deja.


## 2026-12-08 — Contenido nuevo: boost de «habla como bebé»

### `/lenguaje-infantil/habla-como-bebe`
- Contexto GSC: 311 impresiones en 28 días, posición media 7,9, ritmo x3,5 respecto al período previo, 0 clics.
- Queries reales atacadas: «como hablar como bebe» (10 impr / pos 7,8 en 28 d; 17 impr / pos 7,8 en 90 d), «porque un niño de 7 años habla como bebé» (4 impr / pos 10,5 en 90 d), «hablar como bebe» (2 impr / pos 11 en 90 d).
- Nueva sección «¿Está mal hablarle como bebé a tu hijo?»: diferencia entre la forma cálida de hablarle a un niño pequeño y copiar o festejar sus errores; modelar la palabra bien dicha sin presión. Enlace a `/preguntas/conviene-corregir-cuando-habla-mal`.
- Nueva sección «¿Por qué un niño de 7 años habla como bebé?»: causas posibles en lenguaje simple (sonidos que aún no logra, patrones de simplificación, chupete/mamadera, momento emocional o llegada de un hermano) y recomendación de evaluar si se mantiene. Enlaces a `/dislalia`, `/tratamientos/trastorno-fonologico-chillan`, `/guias-padres/chupete-mamadera-y-habla`, `/guias-padres/cuando-el-hermano-habla-por-el`, `/servicios/evaluacion-del-habla-infantil-chillan`.
- Nueva sección «¿Es pronunciación o es una forma de pedir atención?»: pista práctica (todo contexto vs. solo ciertos momentos), sin diagnosticar. Enlace a `/preguntas/fonoaudiologo-o-psicologo`.
- 3 FAQ nuevas en el array `faqs` (se reflejan también en el FAQPage vía `faqJsonLd(faqs)`).
- Sin cambios en title, description, metadata ni h1. La página no tiene campo dateModified/updated, así que no se modificó.

Medir: 2026-12-22 (14 d) y 2027-01-05 (28 d)

## 2026-12-06 — Contenido nuevo: habilidades de conciencia fonológica + boost voz y menopausia

### `/lectoescritura/habilidades-de-conciencia-fonologica` (nueva)
- Página nueva con el patrón de `escribe-letras-al-reves` (GuiaPage, articleJsonLd, faqJsonLd, CTA WhatsApp).
- Objetivo: separar la intención «habilidades/actividades» de la intención «definición», que ya cubre `/glosario/conciencia-fonologica` (p9–10 en consultas de definición). La nueva página resume la definición en dos líneas y enlaza al glosario.
- Contenido: habilidades por nivel (palabra, sílaba, rima/intrasilábica, fonema) con un ejemplo cotidiano en español de cada una; diferencia conciencia fonológica vs fonémica (fonema ≠ letra); juegos en casa (palmas por sílabas, rimas, veo veo con sonidos, lectura compartida); relación con lectoescritura; aclaración frente a dislexia/dislalia; cuándo consultar (solo señales del glosario, sin edades ni cifras); evaluación presencial en Chillán.
- Enlaces internos: glosario, `/lectoescritura/le-cuesta-leer-en-primero`, `/lectoescritura/confunde-letras-al-leer`, `/comparaciones/dislexia-vs-dislalia`, `/servicios/conciencia-fonologica-chillan`, `/servicios/dificultades-lectoescritura`.
- Title: «Habilidades de conciencia fonológica y fonémica» (47 car.). Description: 139 car. 4 FAQ.
- Cableado: agregada al final de `LECTOESCRITURA_ARTICULOS` en `app/lectoescritura/articulos.ts`. Enlace desde `/glosario/conciencia-fonologica` (seeAlso) agregado a mano.
- Queries reales (GSC 90 d, al 2026-12-04, hoy solo rankea el glosario): «habilidades de conciencia fonologica» 11 impr p35,5; «habilidades conciencia fonologica» 8 impr p56,1; «conciencia fonémica» 3 impr p28,3; «conciencia fonologica importancia» 2 impr p35,5; cabeza «conciencia fonologica» 60 impr p47,8 y «conciencia fonológica» 15 impr p51,9.

### `/voz-online/voz-y-menopausia` (boost)
- Sin cambios en TITLE, DESCRIPTION, quickAnswer ni secciones existentes.
- Nuevas secciones: «¿Hasta qué edad puede cambiar la voz?» (cualitativa, sin edades ni cifras, enlace a `/voz-online/presbifonia`); «Qué puedes trabajar en terapia de voz online» (higiene vocal, respiración al hablar, tensión del cuello, carraspeo; enlaces a `/voz-online/higiene-vocal-cuidado-voz` y `/voz-online/evaluacion-vocal-online`; sin promesas de resultado); «Si usas la voz en tu trabajo» (docentes y quienes hablan muchas horas; enlace a `/voz-online/fonoaudiologa-de-voz-online`; ); «Cómo es la atención» (español, videollamada desde Chile, coordinación por WhatsApp para quienes viven fuera de Chile).
- 2 FAQ nuevas: «¿Hasta qué edad te puede cambiar la voz?» y «¿Se puede trabajar la voz con ejercicios en esta etapa?».
- Datos: 54 impr en 28 d, pos 8,8, en alza; query real «hasta que edad te puede cambiar la voz» 2 impr p9,5.

Medir: 2026-12-20 (14 d) y 2027-01-03 (28 d)

## 2026-12-05 — Lote CTR 2026-12-05: reintento de dislexia vs dislalia y dislalia vs disartria (medición 14 d del 21/11)

Search Console (último día completo 2026-12-04). 90d: 188 clics / 27.056 impr / CTR 0.69 % / pos 8.6. 7d (2026-11-28..2026-12-04): 23 clics / 5.185 impr / CTR 0.44 % / pos 9.4 vs prev7 (2026-11-21..2026-11-27): 29 clics / 4.938 impr / CTR 0.59 % / pos 8.4. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. No se tocaron páginas editadas en los últimos 7 días ni las del test Opus 11-08 (medición 28 d el 2026-12-06). Medir 2026-12-19 (14 d).

### `/comparaciones/dislexia-vs-dislalia`

Antes: 28d (2026-11-07..2026-12-04): 4 clics / 3985 impr / CTR 0.10 % / pos 7.1; 7d 1/1210 vs prev7 2/1255. Consultas: «dislexia y dislalia» 1 clics/1483 impr, pos 8.2; «dislalia y dislexia» 1 clics/741 impr, pos 8.0; «diferencia entre dislexia y dislalia» 0 clics/264 impr, pos 4.8; «dislexia o dislalia» 0 clics/135 impr, pos 6.5.
Consulta objetivo: «dislexia y dislalia». Title `Dislexia y dislalia: diferencia entre leer y pronunciar` → `Dislexia y dislalia en niños: cómo distinguirlas`. Meta → «¿Tu hijo cambia sonidos al hablar o le cuesta leer? La dislalia se escucha al hablar; la dislexia se nota al leer y escribir. Evaluación en Chillán.». H1: Dislexia y dislalia en niños: cómo distinguirlas. Motivo: Cambio de enfoque: la meta abre con una pregunta sobre lo que la familia observa en su hijo y el title promete cómo distinguirlas en niños. Mantiene la consulta principal exacta al inicio. dateModified no aparece en el fragmento y se dejó sin cambiar.
Modelo: claude-opus-5-5. Aplicado 2026-12-05. Medir 2026-12-19 (14 d).

### `/comparaciones/dislalia-vs-disartria`

Antes: 28d (2026-11-07..2026-12-04): 2 clics / 2015 impr / CTR 0.10 % / pos 7.0; 7d 0/502 vs prev7 0/626. Consultas: «dislalia y disartria» 1 clics/920 impr, pos 7.0; «disartria y dislalia» 0 clics/468 impr, pos 7.2; «dislalia o disartria» 0 clics/117 impr, pos 7.6; «diferencia entre dislalia y disartria» 0 clics/39 impr, pos 5.3.
Consulta objetivo: «dislalia y disartria». Title `Dislalia y disartria: cuál es la diferencia` → `Dislalia y disartria en niños: cómo suena cada una`. Meta → «¿Habla arrastrada o solo cambia un sonido? La dislalia afecta sonidos sueltos; la disartria, la calidad global del habla. Evaluación en Chillán.». H1: Dislalia y disartria en niños: cómo suena cada una. Motivo: Nuevo ángulo con «cómo suena» y «en niños», usando la descripción auditiva que ya está en las FAQ (habla arrastrada frente a un sonido suelto), en lugar de la palabra «diferencia» ya probada.
Modelo: claude-opus-5-5. Aplicado 2026-12-05. Medir 2026-12-19 (14 d).

### Mediciones (sin control, no causal)

- L21 (11-21, completa 14d) `/comparaciones/dislexia-vs-dislalia`: 2026-11-07..2026-11-20 1/1520 (CTR 0.07 %, pos 6.9) → 2026-11-21..2026-12-04 3/2465 (CTR 0.12 %, pos 7.2)
- L21 (11-21, completa 14d) `/comparaciones/dislalia-vs-disartria`: 2026-11-07..2026-11-20 2/887 (CTR 0.23 %, pos 7.2) → 2026-11-21..2026-12-04 0/1128 (CTR 0.0 %, pos 6.9)

Lectura: L21 cerrada (14 d completos). Mejoró o se mantiene: kit-pergola, elegir-sillas, cada-cuanto-ir-al-psicologo (se dejan). Sin mejora o peor: dislexia-vs-dislalia (0,07 → 0,12 %, sigue muy bajo), dislalia-vs-disartria (0,23 → 0 %) y cuanto-cobra-un-psicologo (0,42 → 0,18 %): reintento hoy con Opus 5.5. agendapp-vs-agendapro 0 → 0 con caída de posición (7,9 → 11,4): problema de posición, no se reintenta snippet.


## 2026-12-04 — Contenido nuevo: sin página nueva (skip TEL vs TDL) + boost de afonía

### Nueva página: SKIP
- No se crea ninguna URL. La única demanda sin URL propia es TEL vs TDL (90 d): «diferencia entre tel y tdl» 31 impr, pos 22,6; «tel o tdl» 26 impr, pos 7,5; «tdl y tel es lo mismo» 21 impr, pos 10,8; «tel y tdl es lo mismo» 15 impr, pos 9,1.
- Esas queries ya rankean en `/comparaciones/tel-vs-retraso-del-lenguaje`. El 26/11 se le agregó la sección TEL vs TDL y está en medición (14 d el 10/12). Una URL nueva la canibalizaría antes de medir. Se reevalúa después del 24/12.
- En voz online no aparecen nuevos mercados con demanda en GSC.

### `/voz-online/afonia-perdi-la-voz`
- Contexto GSC 28 d: 76 impr, 1 clic, pos 7,6 (x5,6 vs el ritmo previo).
- Queries 90 d: «no tengo voz» 2 impr, pos 11; «que hacer si se me fue la voz» 1, pos 11; «quede sin voz» 1, pos 7; «perdí la voz» 1, pos 1; «que hacer si no tengo voz» 1, pos 1; «que hacer si estoy afonica y no puedo hablar» 1, pos 1; «ausencia de voz» 1, pos 34; «afonia total» 1, pos 62.
- Nueva sección H2 «No tengo voz: qué hacer hoy», después de «Para quién es»:
  - Usa solo los cuidados de higiene vocal que ya estaban en la página: silencio vocal durante el día, no carraspear, no gritar. Se suma la formulación general «habla lo menos posible y sin forzar».
  - Remite a la lista y a la FAQ existentes sobre cuándo ir al otorrino, sin plazos nuevos.
  - Enlaza a higiene vocal.
- Nueva sección H2 «Afonía o disfonía: quedarte sin voz o tener la voz ronca»:
  - Define afonía y disfonía, con enlaces a voz ronca y a tratamiento de disfonía online.
  - Bloque H3 «Cuando se te va la voz seguido», con lenguaje no causal. Enlaza a voz después de un resfrío, disfonía por estrés, reflujo y voz y fatiga vocal.
  - Cierra con un enlace a terapia de voz desde otro país.
- 3 FAQs nuevas (strings planos, sin enlaces; no consta que GeoFAQ acepte markdown):
  - «¿Qué hago si me quedé sin voz de repente?»
  - «¿Puedo hablar en susurros si estoy afónica?» (sin afirmar daño: se deriva a la evaluación)
  - «¿Puedo hacer terapia de voz online si vivo fuera de Chile?»
- keywords: + «no tengo voz», «qué hacer si me quedé sin voz», «afonía o disfonía».
- `dateModified` en WebPage JSON-LD: 2026-10-30 → 2026-12-04. Sin cambios en TITLE, DESCRIPTION, PATH, H1 ni Service JSON-LD.

Medir: 2026-12-18 (14 d) y 2027-01-01 (28 d)

## 2026-12-02 — Contenido nuevo: boost de pólipos en las cuerdas vocales (sin página nueva)

### Nueva página: SKIP
No se creó ninguna URL. Los huecos con demanda ya tienen página: conciencia fonológica (≈150 impr, pos 45) → `/glosario/conciencia-fonologica` y `/servicios/conciencia-fonologica-chillan`; cuerdas vocales/parálisis → `/voz-online/paralisis-cordal-rehabilitacion-online`. Una tercera URL canibalizaría. No hay demanda de un mercado internacional sin URL.

### `/voz-online/polipos-en-las-cuerdas-vocales`
Única página de voz adulta en crecimiento (x6,8; 52 impr en 28 d; pos media 18,4). Sin cambios en title, description, h1 ni respuesta rápida.
- Nueva sección **«Síntomas de un pólipo en la cuerda vocal»** (después de «Para quién es»): señales generales como orientación, sin diagnosticar; aclara que otras lesiones dan señales parecidas y que solo el otorrino las distingue. Enlace a `/voz-online/voz-ronca-causas-tratamiento`. Queries: «polipo cuerdas vocales sintomas» (1 impr, p8), «polipos cuerdas vocales» (10 impr, p37,1), «pólipos en cuerdas vocales» (1 impr, p6).
- Nueva sección **«Pólipos laríngeos y pólipos vocales: ¿es lo mismo?»**. Queries: «polipos laringeos» (3 impr, p29,3), «polipo vocal» (4 impr, p22,5).
- Nueva sección **«¿Y en niños?»**: aclara que la terapia online es para adultos y que la voz del niño se evalúa en la consulta infantil presencial en Chillán (sin enlace: `/lenguaje-infantil` no figura en el contexto). Query: «tratamiento de pólipos vocales infantiles» (3 impr, p7,7).
- 3 FAQs nuevas (síntomas; ¿se curan solos? → lo decide el otorrino; laríngeos vs. cuerdas vocales).
- Keywords: + «síntomas de pólipos en las cuerdas vocales», «pólipos laríngeos», «pólipo vocal». Variantes con/sin tilde ya cubiertas: «polipo cuerda vocal» (2, p36), «pólipo cuerda vocal» (2, p43), «pólipo cuerdas vocales» (2, p45).

Enlazado: ya está en `VOZ_ONLINE_SLUGS` (`lib/seo-routes.ts`), en la página de nódulos y en el hub; no se editaron otros archivos.

Medir: 2026-12-16 (14 d) y 2026-12-30 (28 d)

## 2026-12-01 — Lote 41: retry CTR de praxias orofaciales (medición 14 d del 17/11) y meta del home

Search Console (último día completo 2026-11-30). 90d: 177 clics / 23.986 impr / CTR 0.74 % / pos 8.5. 7d (2026-11-24..2026-11-30): 21 clics / 4.987 impr / CTR 0.42 % / pos 8.3 vs prev7 (2026-11-17..2026-11-23): 29 clics / 4.578 impr / CTR 0.63 % / pos 8.3. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. No se tocaron páginas editadas en los últimos 7 días ni las del test Opus 11-08 (medición 28 d el 2026-12-06). Medir 2026-12-15 (14 d).

### `/glosario/praxias-orofaciales`

Antes: 28d (2026-11-03..2026-11-30): 2 clics / 370 impr / CTR 0.54 % / pos 7.9; 7d 0/104 vs prev7 0/90. Consultas: «praxias orofaciales» 1 clics/178 impr, pos 7.4; «para que sirven los ejercicios orofaciales» 0 clics/8 impr, pos 10.4; «orofaciales» 0 clics/7 impr, pos 15.6; «praxia que es» 0 clics/3 impr, pos 44.3.
Consulta objetivo: «praxias orofaciales / que son las praxias orofaciales / para que sirven los ejercicios orofaciales». Title `Praxias orofaciales: qué son y para qué sirven` → `¿Qué son las praxias orofaciales y para qué sirven?`. Meta → «Las praxias orofaciales o bucofaciales son ejercicios de labios, lengua y mandíbula. Para qué sirven en terapia del habla, dislalia y apraxia.». H1: igual. Motivo: La caída 2/176 → 0/178 es poco significativa, por lo que no conviene volver sin más al title anterior. Se recupera el formato pregunta, que coincidía con el H1 y con «que son las praxias orofaciales» (pos 3,7), y se mantiene «para qué sirven» por «para que sirven los ejercicios orofaciales». La meta abre con la definición e incluye «bucofaciales» y «ejercicios».
Modelo: claude-opus-5-5. Aplicado 2026-12-01. Medir 2026-12-15 (14 d).

### `/`

Antes: 28d (2026-11-03..2026-11-30): 7 clics / 730 impr / CTR 0.96 % / pos 5.4; 7d 0/168 vs prev7 0/243. Consultas: «fonoaudiologa» 0 clics/134 impr, pos 3.9; «fonoaudiologia» 0 clics/70 impr, pos 4.3; «fonoaudiólogo» 0 clics/63 impr, pos 4.4; «logopedia» 0 clics/18 impr, pos 7.2.
Consulta objetivo: «fonoaudiologa / katia». Title `Fonoaudióloga en Chillán | Fonoaudiología infantil` → `Fonoaudióloga en Chillán | Fonoaudiología infantil`. Meta → «Katia Domínguez, fonoaudióloga en Chillán. Más de 20 años. Fonoaudiología infantil: evaluación y terapia para niños. Voz online para adultos en todo Chile.». H1: igual. Motivo: El title se mantiene porque se editó hace poco y aún no hay medición suficiente. Solo se corrige la meta: se quita el forzado «fonoaudióloga y fonoaudiólogo», se abre con el nombre (consulta «katia») y se conservan «Chillán» y «Más de 20 años».
Modelo: claude-opus-5-5. Aplicado 2026-12-01. Medir 2026-12-15 (14 d).

Nota de revisión (Grok Bot): Opus propuso abrir la meta con «Katia Lafono»; se corrigió a «Katia Domínguez», que es el nombre que usa el sitio.

No aplicado: `/dislalia/no-pronuncia-la-s`: La única consulta visible («que quiere decir s», 1 impr.) no tiene relación con el tema. El title, el H1 y la meta actuales ya usan la formulación natural «Mi hijo no pronuncia la S» con respuesta directa y Chillán. Sin consultas reales que indiquen otra intención, cualquier cambio sería especulativo; conviene esperar más datos o revisar las consultas anonimizadas.

### Mediciones (sin control, no causal)

- L17 (11-17) `/glosario/praxias-orofaciales`: 2026-11-03..2026-11-16 2/176 (CTR 1.14 %, pos 8.4) → 2026-11-18..2026-11-30 0/178 (CTR 0.0 %, pos 7.6)
- L17 (11-17) `/lectoescritura/confunde-letras-al-leer`: 2026-11-03..2026-11-16 0/73 (CTR 0.0 %, pos 7.3) → 2026-11-18..2026-11-30 0/57 (CTR 0.0 %, pos 6.6)
- L21 (11-21, parcial 10d) `/comparaciones/dislexia-vs-dislalia`: 2026-11-11..2026-11-20 1/921 (CTR 0.11 %, pos 7.2) → 2026-11-21..2026-11-30 3/1760 (CTR 0.17 %, pos 7.4)
- L21 (11-21, parcial 10d) `/comparaciones/dislalia-vs-disartria`: 2026-11-11..2026-11-20 2/551 (CTR 0.36 %, pos 6.9) → 2026-11-21..2026-11-30 0/867 (CTR 0.0 %, pos 7.0)

Lectura: L17 se cierra (muestras chicas; solo praxias orofaciales empeoró de forma visible y se reintenta hoy). L21 es parcial (10 d) y se mide completo el 2026-12-05.


## 2026-11-30 — Contenido nuevo: sin página nueva (skip) + boost de primeras palabras del bebé

### Página nueva: skip
- No se creó página. No hay demanda con impresiones sin URL que la justifique.
- «consulta de logopedia online» (17–25 impr, pos 63–73) ya la cubre `/voz-online/logopedia-online-adultos` (creada el 26/11, todavía en ventana de medición).
- El cluster «conciencia fonológica» (46 impr, pos 45) ya tiene `/glosario/conciencia-fonologica`: corresponde a boost, no a página nueva.
- GSC no muestra demanda de mercados internacionales nuevos para `/voz-online` que justifique otra página.

### `/lenguaje-infantil/a-que-edad-empieza-a-hablar-un-bebe`
- GSC 28 d (al 28/11): 141 impr, 0 clics, pos 10,4 (x14 vs ritmo previo). Está al borde de la página 1.
- Queries 90 d atacadas: «a que edad hablan los bebes» (17 impr, p8,6), «a que edad los bebes hablan» (3, p9,3), «a q edad hablan los bebes» (2, p8,0), «a que edad habla un bebe» (2, p8,5), «a que meses hablan los bebes» (2, p10,5), «un bebe a que edad habla» (2, p9,5), «a los cuantos meses habla un bb» (1, p10), «a los cuantos meses dicen agu los bebes» (1, p7), «a los cuantos meses balbucea un bebe» (1, p39), «a los cuantos meses los bebes dicen papa» (1, p59), «a los cuantos meses los niños hablan» (1, p61), «a los cuantos años habla un bebe» (1, p62).
- Nueva sección h2 «¿A los cuántos meses dice «papá» o «mamá»?»: la misma ventana de 11–14 meses (10 y 15 como extremos ya publicados), la diferencia entre repetir sílabas y decir una palabra con significado, y qué cuenta como palabra. Enlaza a hitos del lenguaje por edad.
- Nueva sección h2 «Qué hace antes de hablar: balbuceo, «agu» y gestos»: sonidos y balbuceo sin fijar un mes nuevo (los revisa el control de niño sano), y la referencia de los 12 meses: balbuceo con entonación, imitar sonidos, señalar, responder al nombre y gestos con 1–2 palabras. Suma 3 ideas para casa. Enlaza a `/lenguaje-infantil/entiende-pero-no-habla` y `/recursos/estimular-lenguaje-en-casa`.
- 3 FAQs nuevas (también en el FAQPage JSON-LD): «¿A qué edad hablan los bebés?», «¿A los cuántos meses dicen «papá»?» y «¿Es normal que a los 12 meses solo balbucee?». Solo usan las referencias publicadas: 11–14 meses, 18 meses con 10–20 palabras, 2 años con frases de dos palabras y consultar a los 15–18 meses.
- Related: se agregó «Mi hijo habla como bebé» (`/lenguaje-infantil/habla-como-bebe`).
- Article JSON-LD: dateModified 2026-11-30.
- Sin cambios en TITLE, DESCRIPTION, lead ni keywords (quedan para la rutina CTR).

Medir: 2026-12-14 (14 d) y 2026-12-28 (28 d)

## 2026-11-28 — Contenido nuevo: boost de /preguntas/que-hace-un-fonoaudiologo-infantil

Hoy no se crea página nueva: la única oportunidad detectada (TEL vs TDL) ya está cubierta por la comparación TEL vs retraso reforzada el 26/11.

### `/preguntas/que-hace-un-fonoaudiologo-infantil`

GSC 28 d: 200 impresiones, 0 clics, posición 13,5 (crece x6,9 vs ritmo previo). No se tocaron TITLE, DESCRIPTION, answer, queEs ni keywords (rutina CTR).

- **Nueva sección "Áreas que trabaja una fonoaudióloga infantil"** (tras "¿Qué es una fonoaudióloga infantil?"): lenguaje (retraso del lenguaje, TEL, estimulación temprana), habla y pronunciación (dislalia, trastorno fonológico, apraxia del habla, terapia del habla), conciencia fonológica, lectoescritura, comunicación en TEA y tartamudez, cada una enlazada a su página existente. Apunta a "fonoaudiólogo infantil" (31 impr, pos 11,9), "fonoaudióloga infantil" (4, pos 7,8), "que es una fonoaudióloga infantil" (5, pos 6,2), "que es un fonoaudiólogo infantil" (3, pos 8,0) y "fonoaudiología infantil que es" (2, pos 10,0).
- **Nueva sección "¿Qué hace un fonoaudiólogo en general?"**: descripción general y prudente de la profesión (lenguaje, habla, voz, fluidez; audición y praxias orofaciales según área) y aclaración de que en el sitio los adultos se atienden en terapia de voz online, con enlace a /voz-online/fonoaudiologa-de-voz-online. Apunta a "que hace un fonoaudiologo" (6 impr, pos 23,5) y "fonoaudióloga" (6, pos 13,0).
- **Nueva sección "Cuándo consultar con una fonoaudióloga infantil"**: lista de 5 señales generales sin edades exactas, con enlaces a páginas de síntomas/situaciones existentes, a /preguntas/cuando-llevar-a-mi-hijo-al-fonoaudiologo, /recursos/senales-de-alerta-del-lenguaje-y-habla y /recursos/hitos-del-lenguaje-por-edad. Refuerza la intención principal "que hace un fonoaudiólogo infantil" (49 impr, pos 6,9) y "que hace una fonoaudióloga infantil" (17, pos 6,5).
- **3 FAQs nuevas**: «¿Qué hace un fonoaudiólogo?», «¿Fonoaudiólogo infantil y logopeda son lo mismo?» (coherente con /glosario/logopeda) y «¿Necesito orden médica para ir a la fonoaudióloga infantil?» (respuesta prudente que remite a la pregunta dedicada, sin normas de isapres/Fonasa).
- **related**: + /preguntas/necesito-orden-medica-para-fonoaudiologo y + /voz-online/fonoaudiologa-de-voz-online.
- **tambien**: + /preguntas/necesito-orden-medica-para-fonoaudiologo.

Medir: 2026-12-12 (14 d) y 2026-12-26 (28 d)

## 2026-11-27 — Lote 40: retry CTR de voz después de un resfrío (medición 14 d del 13/11)

Search Console (último día 2026-11-26). 90d: 170 clics / 21.561 impr / CTR 0.79 % / pos 8.4. 7d (2026-11-20..2026-11-26): 27 clics / 4.818 impr / CTR 0.56 % / pos 8.4 vs prev7 (2026-11-13..2026-11-19): 26 clics / 3.418 impr / CTR 0.76 % / pos 8.9. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. Páginas cambiadas en los últimos 7 días (11-21, 11-23, 11-25, contenido 11-26) no se tocaron. Medir 2026-12-11 (14 d). Test Opus 11-08: 14 d medido el 2026-11-23; re-medición 28 d desde 2026-12-06.

### `/voz-online/voz-despues-de-un-resfrio`

Antes — 28d (2026-10-30..2026-11-26): 0 clics / 724 impr / CTR 0.00 % / pos 9.2; 7d 0/406 vs prev7 0/198. Consultas: «disfonia por resfrio» 0 clics/18 impr, pos 9.9; «por que se va la voz con un resfrio» 0 clics/8 impr, pos 10.9; «perdida de voz por resfriado» 0 clics/6 impr, pos 9.8; «porque se va la voz cuando da gripe» 0 clics/4 impr, pos 11.0.
Consulta objetivo: «disfonia por resfrio». Title `Se va la voz con un resfrío o gripe: cuándo consultar` → `Disfonía por resfrío: por qué se va la voz y qué hacer`. Meta → «¿Por qué se va la voz con un resfrío o la gripe? Si la ronquera o afonía dura más de dos semanas, consulta al otorrino. Terapia de voz online en Chile.». H1: igual. Motivo: Retry distinto: el title abre con la consulta principal «disfonia por resfrio» y suma «por qué se va la voz». La meta cubre «por que se va la voz con un resfrio», gripe, ronquera y afonía, y mantiene el dato de dos semanas tal cual.
Modelo: claude-opus-5-5. Aplicado 2026-11-27. Medir 2026-12-11 (14 d).

### Medición 14 d del lote del 2026-11-13 (antes 31/10–12/11, después 14/11–26/11; sin control, no causal)

- `/voz-online/voz-despues-de-un-resfrio`: 0/106 (CTR 0.0 %, pos 8.8) → 0/604 (CTR 0.0 %, pos 9.2)
- `/voz-online/disfonia-por-estres`: 0/45 (CTR 0.0 %, pos 7.4) → 2/77 (CTR 2.6 %, pos 9.4)
- `/preguntas/como-se-diagnostica-el-tel`: 0/31 (CTR 0.0 %, pos 6.1) → 0/27 (CTR 0.0 %, pos 6.5)


## 2026-11-26 — Contenido nuevo: logopedia online para adultos + boost TEL vs TDL

### `/voz-online/logopedia-online-adultos` (nueva)
- Página del cluster de voz con `VoiceClusterPage` para la intención «consulta de logopedia online» (servicio, terminología de España y otros países) centrada en voz de adultos. No compite con «fonoaudiólogo online» (hub) ni con «logopeda online España» (`/voz-online/espana`).
- Queries GSC 90 d (al 25/11/2026): "consulta de logopedia adultos online" 24 impr, pos 62,8; "consulta de logopedia online" 17 impr, pos 73,4 (hoy solo rankea `/voz-online/espana`, geográfica). Señal secundaria: "logopeda adulto" en `/glosario/logopeda` 3 impr, pos 79,7.
- TITLE «Consulta de logopedia online de voz para adultos» (48 caracteres), DESCRIPTION 141 caracteres. 6 FAQs (adulto, logopeda vs fonoaudióloga, problemas de voz, alcance honesto: la consulta online es de voz para adultos, horario, primera consulta). `areaServed`: España, Argentina, México, Colombia, Perú, Estados Unidos. `hoursPlace="tu país"`, `dateModified` 2026-11-26.
- Secciones: qué es, logopeda o fonoaudióloga, problemas de voz (enlaces a 15 páginas del cluster), cómo es la consulta, para quién, coordinación con el otorrino, qué necesitas para la videollamada, en español desde cualquier país (12 páginas de país + desde otro país) y `<LatamVoiceLinks />`.

### `/voz-online/fonoaudiologa-de-voz-online` (hub)
- Nueva tarjeta «Logopedia online adultos» en la grilla de servicios, después de «Desde otro país».

### `/voz-online/espana`
- Enlace contextual «logopedia online para adultos» en el párrafo de terminología (logopeda/fonoaudióloga). TITLE, DESCRIPTION y keywords sin cambios. `dateModified` → 2026-11-26.

### `/glosario/logopeda`
- Nuevo item en `guides` hacia la página nueva, para pasar la señal de "logopeda adulto" (3 impr, pos 79,7).

### `/comparaciones/tel-vs-retraso-del-lenguaje` (boost)
- GSC 28 d: 318 impr, pos 9,9 (crecimiento fuerte desde casi cero). Queries: "diferencia entre tel y tdl" 30 impr pos 23; "tdl y tel es lo mismo" 20 pos 10,7; "tel o tdl" 19 pos 7,6; "tel y tdl es lo mismo" 13 pos 9,6; "diferencia entre retraso y trastorno del lenguaje" 7 pos 9,4; "tdl" 5 pos 13; "diferencia entre tdl y tel" 4 pos 10.
- Respuesta directa (speakable) TEL vs TDL: TDL = denominación internacional actual (consenso CATALISE, Bishop y colaboradores, 2016-2017); TEL = nombre anterior que en Chile se sigue usando (Decreto 170 de NEE, PIE).
- Nuevo H2 «¿TEL y TDL es lo mismo?» con tabla cualitativa retraso / TEL / TDL (sin edades ni porcentajes nuevos) y enlaces a `/servicios/informe-fonoaudiologico-pie-chillan` y `/tratamientos/tel-trastorno-especifico-lenguaje-chillan`.
- H2 «Diferencias clave» → «Diferencia entre retraso y trastorno del lenguaje»; H2 de la tabla original → «Tabla comparativa: retraso del lenguaje vs TEL/TDL».
- 6 FAQs nuevas (TEL y TDL es lo mismo, diferencia TEL/TDL, TEL o TDL, qué es el TDL, diferencia retraso/trastorno, ¿el TDL se cura? → enlace a `/preguntas/el-tel-se-cura`, dueña de esa intención). Entran al JSON-LD FAQPage porque salen del mismo array `faqs`; el enlace se renderiza aparte vía campo opcional `link`.
- Title sin cambios (ya incluye "TEL/TDL", 55 caracteres). Keywords ampliadas. `dateModified` → 2026-11-26.

Medir: 2026-12-10 (14 d) y 2026-12-24 (28 d)

## 2026-11-25 — Lote 39: CTR de primera evaluación fonoaudiológica infantil

Search Console (último día 2026-11-24). 90d: 165 clics / 20.144 impr / CTR 0.82 % / pos 8.5. 7d (2026-11-18..2026-11-24): 30 clics / 4.688 impr / CTR 0.64 % / pos 8.4 vs prev7 (2026-11-11..2026-11-17): 21 clics / 2.499 impr / CTR 0.84 % / pos 9.8. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. Páginas cambiadas en los últimos 7 días no se tocaron (lotes 11-21 y 11-23 congelados). Medir 2026-12-09 (14 d). Test Opus 11-08: medición 14 d ya hecha el 2026-11-23; re-medición 28 d en la primera corrida desde 2026-12-06.

### `/recursos/primera-evaluacion-fonoaudiologica-infantil`

Antes — 28d (2026-10-28..2026-11-24): 2 clics / 351 impr / CTR 0.57 % / pos 6.1; 7d 1/80 vs prev7 1/76. Consultas: «evaluacion fonoaudiologica» 0 clics/5 impr, pos 17.6; «informe fonoaudiologico infantil» 0 clics/2 impr, pos 10.5; «evaluación fonoaudiológica» 0 clics/1 impr, pos 14.0; «examen de fonoaudiologia» 0 clics/1 impr, pos 4.0.
Consulta objetivo: «evaluacion fonoaudiologica». Title `Primera evaluación fonoaudiológica: qué esperar` → `Evaluación fonoaudiológica infantil: qué esperar e informe`. Meta → «Qué pasa en la primera evaluación fonoaudiológica de tu hijo, qué llevar y cómo es el informe fonoaudiológico. Unos 60 minutos, presencial en Chillán.». H1: igual. Motivo: El title empieza con «evaluación fonoaudiológica» y suma «infantil» e «informe» para calzar con «informe fonoaudiologico infantil»; la meta incluye «informe fonoaudiológico» y mantiene literal «Unos 60 minutos, presencial en Chillán».
Modelo: claude-opus-5-5. Aplicado 2026-11-25. Medir 2026-12-09 (14 d).

No aplicado: `/lenguaje-infantil/habla-como-bebe` — Las constantes TITLE y DESCRIPTION no aparecen en el fragmento, así que no se pueden editar con texto literal. Además, la consulta principal «como hablar como bebe» (8 impr) tiene una intención ambigua, posiblemente ajena a padres preocupados, y la otra consulta tiene 1 impresión. No hay una mejora clara y segura.


## 2026-11-23 — Lote 38: hitos del lenguaje y «¿el TEL se cura?» (retry test Opus)

Search Console (último día 2026-11-22). 90d: 157 clics / 18.733 impr / CTR 0.84 % / pos 8.5. 7d (2026-11-16..2026-11-22): 32 clics / 4.424 impr / CTR 0.72 % / pos 8.3 vs prev7 (2026-11-09..2026-11-15): 15 clics / 2.585 impr / CTR 0.58 % / pos 10.3. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. Congeladas y no tocadas: lotes 2026-11-21 (hasta 11-28), tienda #40 (hasta 11-26) y lotes 11-10 (hasta 11-24). GA4: conector sigue pidiendo reautenticación. Medir el 2026-12-07.

### `/recursos/hitos-del-lenguaje-por-edad`

Antes — 28d (2026-10-26..2026-11-22): 1 clics / 670 impr / CTR 0.15 % / pos 8.4; 7d 0/192 vs prev7 1/146. Consultas: «a que edad hablan los niños» 0 clics/212 impr, pos 9.5; «a que edad los niños hablan» 1 clics/22 impr, pos 9.8; «a qué edad hablan los bebés» 0 clics/21 impr, pos 9.7; «a qué edad hablan los niños» 0 clics/6 impr, pos 10.2.
Consulta objetivo: «a que edad hablan los niños». Title `¿A qué edad hablan los niños? Primeras palabras 11-14 meses` → `¿A qué edad hablan los niños? Hitos del lenguaje por edad`. Meta → «Primeras palabras con significado entre los 11 y 14 meses. A los 2 años unas 50 palabras y frases de dos. Hitos del lenguaje por edad y cuándo consultar.». H1: igual. Motivo: El title actual tiene 59 caracteres y supera el límite de 58. Además marcó 0/192 en los últimos 7 días tras el cambio. El nuevo promete el recorrido completo por edad (consulta «hitos del lenguaje por edad»), y los datos 11-14 meses y 50 palabras se mantienen tal cual en la meta.
Modelo: claude-opus-5-5. Aplicado 2026-11-23. Medir 2026-12-07 (14 d).

### `/preguntas/el-tel-se-cura`

Antes — 28d (2026-10-26..2026-11-22): 6 clics / 505 impr / CTR 1.19 % / pos 5.0; 7d 3/180 vs prev7 0/98. Consultas: «el tel se cura» 1 clics/126 impr, pos 4.3; «tdl se cura» 0 clics/48 impr, pos 8.8; «trastorno del lenguaje se cura» 0 clics/17 impr, pos 5.8; «tel» 0 clics/9 impr, pos 3.0.
Consulta objetivo: «el tel se cura». Title `¿El TEL o TDL se cura? Qué esperar con terapia y apoyo` → `¿El TEL o TDL se cura? Qué esperar y cómo ayudar a tu hijo`. Meta → «El TEL o TDL (trastorno del desarrollo del lenguaje) no se cura ni se pasa solo, pero con terapia y apoyo en casa y colegio puede mejorar mucho.». H1: igual. Motivo: Ninguna de las dos versiones funcionó: 1,30 % antes y 1,08 % después, a pos 4-5, donde lo esperable es bastante más. Por eso no conviene volver atrás, sino probar un ángulo distinto, accionable para padres («cómo ayudar a tu hijo», respaldado por el apoyo en casa y colegio). La meta suma «TDL» y «trastorno del lenguaje» con la respuesta directa.
Modelo: claude-opus-5-5. Aplicado 2026-11-23. Medir 2026-12-07 (14 d).

No aplicado: `/voz-online/voz-despues-de-un-resfrio` — Se cambió el 13/11 y la medición cierra el 27/11. Las consultas visibles suman muy pocas impresiones y no hay una alternativa claramente mejor que justifique interrumpir la prueba. Si el 27/11 sigue en 0 clics, conviene probar un title con «disfonía por resfrío» al inicio.


### Test CTR Opus 5.5 — medición 14 d (2026-11-23)

Antes 2026-10-24..2026-11-06 vs después 2026-11-09..2026-11-22 (GSC dataState all; el 22/11 puede no estar final: provisional). Total del sitio (8 URLs): 3/531 (CTR 0.56 %) → 8/714 (CTR 1.12 %). Sin control A/B: no es causal. Las páginas se descongelan. Re-medición 28 d en la primera corrida desde 2026-12-06.

| URL | Var. | Antes (clics/impr, CTR, pos) | Después | Veredicto |
|---|---|---|---|---|
| `/preguntas/el-tel-se-cura` | A | 3/231, 1.30 %, 5.5 | 3/278, 1.08 %, 4.6 | sin cambio claro |
| `/preguntas/cuanto-dura-una-terapia-de-lenguaje` | A | 0/84, 0.00 %, 7.0 | 0/72, 0.00 %, 7.6 | sin datos suficientes |
| `/comparaciones/tel-vs-retraso-del-lenguaje` | A | 0/106, 0.00 %, 8.4 | 1/136, 0.74 %, 11.3 | sin datos suficientes |
| `/servicios/informe-fonoaudiologico-pie-chillan` | A | 0/39, 0.00 %, 5.1 | 4/147, 2.72 %, 6.2 | mejoró |
| `/servicios/evaluacion-fonoaudiologica` | A | 0/24, 0.00 %, 7.1 | 0/31, 0.00 %, 7.4 | sin datos suficientes |
| `/voz-online/voz-ronca-causas-tratamiento` | A | 0/29, 0.00 %, 9.6 | 0/36, 0.00 %, 9.1 | sin datos suficientes |
| `/voz-online/nodulos-vocales-tratamiento-online` | B | 0/12, 0.00 %, 5.3 | 0/11, 0.00 %, 7.0 | sin datos suficientes |
| `/servicios/terapia-lenguaje-infantil` | B | 0/6, 0.00 %, 13.5 | 0/3, 0.00 %, 22.0 | sin datos suficientes |

`/preguntas/el-tel-se-cura` (1,30 → 1,08 %, pos 5,5 → 4,6): ningún title funcionó, se prueba un ángulo distinto.

### Medición vencida (cambios 2026-11-09, medir 11-23)

- `/` (cambio 11-09): antes 2026-10-27..2026-11-08 3/235 CTR 1.28 % pos 4.5 → después 2026-11-10..2026-11-22 5/384 CTR 1.3 % pos 5.6. Estable (1,28 → 1,30 %); se mantiene.
- `/fonoaudiologa-ninos-chillan` (cambio 11-09): antes 2026-10-27..2026-11-08 0/40 CTR 0.0 % pos 9.9 → después 2026-11-10..2026-11-22 0/34 CTR 0.0 % pos 7.7. Sin clics en ambos períodos, poco volumen; se mantiene.


## 2026-11-21 — Lote 37 (CTR): CTR de dislexia vs dislalia y dislalia vs disartria

Search Console (último día 2026-11-20). 90d: 151 clics / 17.683 impr / CTR 0.85 % / pos 8.4. 7d (2026-11-14..2026-11-20): 27 clics / 3.818 impr / CTR 0.71 % / pos 8.6 vs prev7 (2026-11-07..2026-11-13): 17 clics / 2.862 impr / CTR 0.59 % / pos 9.8. Copy: claude-sonnet-5-5 vía API de Anthropic, revisado y aplicado por Grok Bot. Congeladas y no tocadas: test Opus 11-08 (se mide desde 2026-11-22) y lotes 11-09 en adelante. GA4: conector sigue pidiendo reautenticación. Medir el 2026-12-05.

### `/comparaciones/dislexia-vs-dislalia`

Antes — 28d (2026-10-24..2026-11-20): 2 clics / 2899 impr / CTR 0.07 % / pos 6.4; 7d 1/869 vs prev7 0/648. Consultas: «dislexia y dislalia» 0 clics/838 impr, pos 7.1; «dislalia y dislexia» 0 clics/557 impr, pos 7.4; «diferencia entre dislexia y dislalia» 0 clics/244 impr, pos 4.7; «diferencia entre dislalia y dislexia» 2 clics/130 impr, pos 5.3.
Consulta objetivo: «dislexia y dislalia». Title `Dislexia y dislalia: hablar no es lo mismo que leer` → `Dislexia y dislalia: diferencia entre leer y pronunciar`. Meta → «Diferencia: la dislalia dificulta pronunciar sonidos al hablar; la dislexia, leer y escribir. Pueden coincidir. Evaluación en Chillán.». H1: Dislexia y dislalia: diferencia entre leer y pronunciar (el H1 es igual al title). Motivo: El enfoque anterior era una frase de contraste. Ahora el title incluye la palabra «diferencia», que buscan casi todas las consultas, y dice qué distingue a cada una (leer vs. pronunciar). La meta abre con «Diferencia:» y conserva los datos existentes.
Modelo: claude-sonnet-5-5. Aplicado 2026-11-21. Medir 2026-12-05 (14 d).

### `/comparaciones/dislalia-vs-disartria`

Antes — 28d (2026-10-24..2026-11-20): 3 clics / 2117 impr / CTR 0.14 % / pos 7.4; 7d 2/535 vs prev7 0/349. Consultas: «dislalia y disartria» 1 clics/961 impr, pos 7.6; «disartria y dislalia» 0 clics/492 impr, pos 7.2; «dislalia o disartria» 0 clics/131 impr, pos 7.9; «diferencia entre dislalia y disartria» 1 clics/64 impr, pos 5.7.
Consulta objetivo: «dislalia y disartria». Title `Dislalia y disartria: un sonido o el habla entera` → `Dislalia y disartria: cuál es la diferencia`. Meta → «Diferencia: la dislalia cambia sonidos sueltos; la disartria altera el habla por una base neuromuscular. Evaluación en Chillán.». H1: Dislalia y disartria: cuál es la diferencia (el H1 es igual al title). Motivo: Cambia el enfoque de una metáfora a una promesa directa de la diferencia, con la consulta literal al inicio. La meta sigue sin inventar nada y mantiene la distinción que ya existía (sonidos sueltos vs. base neuromuscular).
Modelo: claude-sonnet-5-5. Aplicado 2026-11-21. Medir 2026-12-05 (14 d).


### Medición vencida (~2026-11-06/07, medir 11-20/21)

- `/comparaciones/dislexia-vs-dislalia` (cambio 11-07): antes 2026-10-24..2026-11-06 1/1382 CTR 0.07 % pos 5.7 → después 2026-11-07..2026-11-20 1/1517 CTR 0.07 % pos 6.9. Sin mejora (CTR 0,07 %): reintento hoy con otro enfoque («diferencia»).
- `/comparaciones/dislalia-vs-disartria` (cambio 11-07): antes 2026-10-24..2026-11-06 1/1233 CTR 0.08 % pos 7.5 → después 2026-11-07..2026-11-20 2/884 CTR 0.23 % pos 7.2. Mejora leve (0,08 → 0,23 %) pero sigue muy bajo: reintento hoy.

Sin otras ciudades. Sin datos clínicos nuevos.

## 2026-11-17 — Lote 36 (CTR): CTR de praxias orofaciales y confunde letras al leer

Search Console (último día 2026-11-16). 90d: 141 clics / 15.146 impr / CTR 0.93 % / pos 8.5. 7d (2026-11-10..2026-11-16): 24 clics / 2.511 impr / CTR 0.96 % / pos 10.1 vs prev7 (2026-11-03..2026-11-09): 25 clics / 3.736 impr / CTR 0.67 % / pos 8.7. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. Congeladas y no tocadas: test Opus 11-08 (hasta 2026-11-22), lotes 11-04 (hasta 11-18), 11-07 (11-21), 11-09/11-10 (11-23/24), 11-13 (11-20) y 11-15 (11-22). GA4: conector sigue pidiendo reautenticación. PageSpeed: HTTP 429. Medir el 2026-12-01.

### `/glosario/praxias-orofaciales`

Antes — 28d (2026-10-20..2026-11-16): 2 clics / 176 impr / CTR 1.14 % / pos 8.4; 7d 1/124 vs prev7 1/52. Consultas: «praxias orofaciales» 1 clics/95 impr, pos 6.9; «para que sirven los ejercicios orofaciales» 0 clics/6 impr, pos 10.2; «praxia que es» 0 clics/3 impr, pos 44.3; «que son las praxias orofaciales» 0 clics/3 impr, pos 3.7.
Consulta objetivo: «praxias orofaciales». Title `¿Qué son las praxias orofaciales?` → `Praxias orofaciales: qué son y para qué sirven`. Meta → «Qué son las praxias orofaciales (bucofaciales u orales): ejercicios de labios, lengua y mandíbula. Para qué sirven en dislalia y apraxia.». H1: igual. Motivo: El title abre con la consulta principal y suma «para qué sirven». La meta cubre las variantes bucofaciales/orales y mantiene dislalia y apraxia.
Aplicado 2026-11-17. Medir 2026-12-01 (14 d).

### `/lectoescritura/confunde-letras-al-leer`

Antes — 28d (2026-10-20..2026-11-16): 0 clics / 73 impr / CTR 0.00 % / pos 7.3; 7d 0/36 vs prev7 0/37. Consultas: «confundir letras» 0 clics/3 impr, pos 10.7; «confundir las letras» 0 clics/2 impr, pos 9.5; «confunde las letras» 0 clics/1 impr, pos 11.0; «confundir palabras al leer» 0 clics/1 impr, pos 8.0.
Consulta objetivo: «confundir las letras». Title `Confunde letras al leer: qué observar` → `Confunde las letras al leer (b y d): qué observar`. Meta → «¿Confunde letras como b y d, se salta palabras o adivina el final? Qué anotar en una lectura corta y cuándo evaluar lenguaje y lectura en Chillán.». H1: igual. Motivo: Usa la redacción «confunde las letras» y deja visible el ejemplo b/d en el title. La meta pasa a pregunta con los mismos datos que ya tenía.
Aplicado 2026-11-17. Medir 2026-12-01 (14 d).


### Medición vencida: Lote 28 (2026-11-03, medir ~11-17)

- `/preguntas/el-tel-se-cura` (Lote 28): antes 2026-10-20..2026-11-02 2/173 CTR 1.16 % pos 5.7 → después 2026-11-03..2026-11-16 1/214 CTR 0.47 % pos 4.8. Baja, pero la página entró al test Opus del 11-08 (title/meta nuevos): se decide con el test el 2026-11-22.
- `/glosario/logopeda` (Lote 28): antes 2026-10-20..2026-11-02 2/119 CTR 1.68 % pos 8.9 → después 2026-11-03..2026-11-16 0/108 CTR 0.0 % pos 12.4. Baja por posición (8,9 → 12,4); el title live («¿Logopeda y fonoaudiólogo son lo mismo? En Chile») ya calza con las consultas. No se reescribe: Opus propuso cambiar `terminos.ts`, pero esa entrada no alimenta la ruta estática `/glosario/logopeda`, así que el cambio se descartó en la revisión.
- `/servicios/evaluacion-fonoaudiologica` (Lote 28): antes 2026-10-20..2026-11-02 0/21 CTR 0.0 % pos 10.1 → después 2026-11-03..2026-11-16 0/29 CTR 0.0 % pos 7.0. Sube posición (10,1 → 7,0) sin clics todavía. Se mantiene.
- `/voz-online/disfonia-por-estres`, `/voz-online/voz-despues-de-un-resfrio`: re-editadas el 2026-11-13 (Lote 34); se miden el 2026-11-27.

Sin otras ciudades. `/glosario/logopeda` descartado en revisión (ver medición).

## 2026-11-15 — Lote 35 (CTR): CTR de dislalia vs trastorno fonológico, hijo que habla poco y fono o psicólogo

Search Console (último día 2026-11-14). 90d: 129 clics / 14.294 impr / CTR 0.9 % / pos 8.5. 7d (2026-11-08..2026-11-14): 17 clics / 2.601 impr / CTR 0.65 % / pos 10.3 vs prev7 (2026-11-01..2026-11-07): 24 clics / 3.391 impr / CTR 0.71 % / pos 8.2. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. Congeladas y no tocadas: test Opus 11-08 (hasta 2026-11-22), lotes 11-04/11-07/11-09/11-10 y lo editado el 11-13 (hasta 2026-11-20). GA4: conector sigue pidiendo reautenticación. PageSpeed: HTTP 429 (cuota). Medir el 2026-11-29.

### `/comparaciones/dislalia-vs-trastorno-fonologico`

Antes — 28d (2026-10-18..2026-11-14): 2 clics / 68 impr / CTR 2.94 % / pos 3.0; 7d 0/22 vs prev7 2/44. Consultas: «diferencia entre dislalia y trastorno fonológico» 0 clics/7 impr, pos 2.7.
Consulta objetivo: «diferencia entre dislalia y trastorno fonológico». Title `Diferencia entre dislalia y trastorno fonológico` → `Diferencia entre dislalia y trastorno fonológico`. Meta → «Diferencia entre dislalia y trastorno fonológico: en la dislalia falla un fonema; en el fonológico, una regla cambia muchos sonidos. Evaluación en Chillán.». H1: igual. Motivo: El title ya coincide exacto con la consulta. La meta ahora entrega la respuesta directa contrastando ambos casos en paralelo para atraer clics en posición 3.
Aplicado 2026-11-15. Medir 2026-11-29 (14 d).

### `/sintomas/hijo-habla-poco-edad-chillan`

Antes — 28d (2026-10-18..2026-11-14): 0 clics / 62 impr / CTR 0.00 % / pos 7.5; 7d 0/8 vs prev7 0/31. Consultas: «mi hijo de 2 años no habla» 0 clics/1 impr, pos 11.0; «no habla mucho» 0 clics/1 impr, pos 3.0; «retraso en el habla 2 años» 0 clics/1 impr, pos 1.0.
Consulta objetivo: «mi hijo de 2 años no habla». Title `Mi hijo de 2 años habla poco: ¿es normal?` → `Mi hijo de 2 años no habla o habla poco: ¿es normal?`. Meta → «¿Retraso en el habla a los 2 años? Se esperan unas 50 palabras y frases de dos («mamá agua»). Mira las señales y cuándo evaluar en Chillán.». H1: igual. Motivo: El title suma la redacción exacta «mi hijo de 2 años no habla» y la meta abre con «retraso en el habla 2 años». Se mantienen tal cual los datos de 50 palabras y «mamá agua».
Aplicado 2026-11-15. Medir 2026-11-29 (14 d).

### `/preguntas/fonoaudiologo-o-psicologo`

Antes — 28d (2026-10-18..2026-11-14): 0 clics / 29 impr / CTR 0.00 % / pos 5.2; 7d 0/6 vs prev7 0/21. Consultas: (anonimizadas).
Consulta objetivo: «fonoaudiólogo o psicólogo». Title `¿Fonoaudiólogo o psicólogo para mi hijo?` → `¿Fonoaudiólogo o psicólogo para mi hijo? Cómo elegir`. Meta → «Fonoaudiólogo o psicólogo: si la duda es habla, lenguaje o comprensión, parte por fonoaudiología; si hay angustia o conducta, el psicólogo también cabe.». H1: ¿Fonoaudiólogo o psicólogo para mi hijo? Cómo elegir. Motivo: No hay consultas visibles, así que se usa la keyword principal. «Cómo elegir» promete una guía de decisión y la meta abre con la keyword exacta sin agregar datos.
Aplicado 2026-11-15. Medir 2026-11-29 (14 d).

Sin otras ciudades. La meta nueva de dislalia vs trastorno fonológico también se aplicó al `description` del JSON-LD Article (era el mismo texto).

**Medición vencida (Lote 27, «medir ~2026-11-15»)** — `/recursos/estimular-lenguaje-en-casa` (title del 2026-10-28): 14d antes (2026-10-14..10-27) 2 clics / 94 impr / CTR 2,13 % / pos 11,5 → últimos 14d (2026-11-01..11-14) 1 clic / 88 impr / CTR 1,14 % / pos 12,7. «estimulación del lenguaje» sigue cayendo en la guía (15 impr, pos 29,5); «cómo empezar la terapia de lenguaje en casa» sube de 2 a 9 impr (pos 12,8). Sin mejora, pero el volumen es bajo (diferencia de 1 clic): no se revierte; queda como candidata a pase de snippet en la próxima corrida.

## 2026-11-13 — Lote 34 (CTR)

Search Console (último día 2026-11-12). 90d: 129 clics / 14.043 impr / CTR 0.92 % / pos 8.3. 7d (2026-11-06..2026-11-12): 18 clics / 3.249 impr / CTR 0.55 % / pos 9.4 vs prev7 (2026-10-30..2026-11-05): 25 clics / 3.030 impr / CTR 0.83 % / pos 7.8. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. Congeladas y no tocadas: test Opus 11-08 (hasta 2026-11-22) y todo lo editado el 11-04/11-07/11-09/11-10 (ver freeze del run). GA4: conector pide reautenticación. PageSpeed: HTTP 429 (cuota). Medir el 2026-11-27.

### `/voz-online/voz-despues-de-un-resfrio`

Antes — 28d (2026-10-16..2026-11-12): 0 clics / 185 impr / CTR 0.00 % / pos 8.9; 7d 0/53 vs prev7 0/67. Consultas: «por que se va la voz con un resfrio» 0 clics/2 impr, pos 11.0; «porque se va la voz cuando da gripe» 0 clics/2 impr, pos 11.0; «disfonia por resfriado» 0 clics/1 impr, pos 29.0; «voz ronca sin dolor de garganta covid» 0 clics/1 impr, pos 11.0.
Consulta objetivo: «por que se va la voz con un resfrio». Title `¿Se va la voz con la gripe o el resfrío? Qué hacer` → `Se va la voz con un resfrío o gripe: cuándo consultar`. Meta → «¿Se fue la voz con el resfrío o la gripe y sigue ronca? Si lleva más de dos semanas, consulta al otorrino. La terapia de voz online trabaja cómo hablas.». H1: igual. Motivo: Usa la frase exacta «se va la voz con un resfrío» y promete un criterio concreto que la página ya tiene (más de dos semanas), en vez de un «por qué» que el contenido no explica.
Aplicado 2026-11-13. Medir 2026-11-27 (14 d).

### `/voz-online/disfonia-por-estres`

Antes — 28d (2026-10-16..2026-11-12): 0 clics / 64 impr / CTR 0.00 % / pos 7.8; 7d 0/18 vs prev7 0/27. Consultas: «disfonía por estrés» 0 clics/9 impr, pos 9.2; «disfonia por estres» 0 clics/8 impr, pos 3.5; «se puede perder la voz por estres» 0 clics/5 impr, pos 9.4; «afonia por estres» 0 clics/1 impr, pos 13.0.
Consulta objetivo: «disfonia por estres». Title `Disfonía por estrés: terapia de voz online` → `Disfonía por estrés: ¿se puede perder la voz?`. Meta → «¿Se puede perder la voz por estrés? El estrés aprieta la voz: suena tensa y cuesta hablar. Cuándo ver al otorrino y qué trabaja la terapia online.». H1: igual. Motivo: En posición 3.5 sin clics: el title suma la duda real «se puede perder la voz por estrés», que la primera FAQ ya responde, en lugar de un rótulo de servicio.
Aplicado 2026-11-13. Medir 2026-11-27 (14 d).

### `/preguntas/como-se-diagnostica-el-tel`

Antes — 28d (2026-10-16..2026-11-12): 0 clics / 58 impr / CTR 0.00 % / pos 7.6; 7d 0/9 vs prev7 0/27. Consultas: «tel diagnostico» 0 clics/3 impr, pos 1.0; «diagnostico tel» 0 clics/2 impr, pos 1.0; «nombra» 0 clics/1 impr, pos 100.0.
Consulta objetivo: «tel diagnostico». Title `¿Cómo se diagnostica el TEL en niños?` → `Diagnóstico del TEL en niños: cómo se evalúa`. Meta → «El diagnóstico del TEL sale de una evaluación fonoaudiológica, no de un solo test. En Chillán: entrevista, observación y se define si hay terapia.». H1: Diagnóstico del TEL en niños: cómo se evalúa (el H1 usa TITLE vía PreguntaArticle). Motivo: En posición 1 para «tel diagnostico» sin clics: el title abre con «Diagnóstico del TEL» y la meta resume pasos reales de la página (entrevista, observación, terapia).
Aplicado 2026-11-13. Medir 2026-11-27 (14 d).

## Formato

```
## YYYY-MM-DD: Título del lote/sprint

### Contexto
- Métricas GSC previas (clics, impresiones, CTR, posición)
- Objetivos del lote

### Páginas optimizadas
- URL: breve descripción de cambios (title, description, H1, contenido, schema, enlaces)

### Métricas esperadas
- KPI objetivo a medir en ~14-21 días post-indexación
```

---

## 2026-11-10: SEO Lote 33 — CTR de orden médica, la R a los 4 y señales de alerta

### Contexto
- Brief 2026-11-10. GSC con último día completo 2026-11-09. 90d (08-12..11-09): 120c / 13.056i / CTR 0,92 % / pos 8,2. 28d (10-13..11-09): 64c / 9.148i / CTR 0,70 % / pos 8,2. 7d (11-03..11-09): 25c / 3.736i / CTR 0,67 % / pos 8,7 vs prev7 20c / 2.861i / CTR 0,70 % / pos 7,6.
- Sin página nueva: el brief no trae consultas con ≥40 impr y mejor posición >15. Sin páginas de otras ciudades. Sin precios ni cifras nuevas.
- No se retitularon páginas congeladas: test Opus hasta 2026-11-22, Lote 32 (home y `/fonoaudiologa-ninos-chillan`, medir 11-23), Lote 30 (medir 11-20), Lote 29 (medir 11-18), `/voz-online/*` hasta 11-13, `/glosario` y `/recursos` hasta 11-14, `/glosario/logopeda` hasta 11-17. `/comparaciones/dislalia-vs-trastorno-fonologico` se dejó (CTR 3,85 % en pos 3,1).

### Páginas optimizadas
Titles vía `buildPageMetadata`, ≤60. Metas ≤155. Español de Chile, tú. El H1 de las preguntas ya no sale del title: la respuesta va en el H1 y el FAQ conserva la pregunta.

1. `/preguntas/necesito-orden-medica-para-fonoaudiologo` — consultas GSC anonimizadas. Baseline del brief: 1 clic / 91 impr / CTR 1,10 % / pos 4,8. 7d: 1/25 vs prev7 0/27. Último cambio previo: 2026-10-29 (`a47025c`).
   - Title (48): «¿Necesito orden médica para ir al fonoaudiólogo?» → «¿Necesito orden médica para el fonoaudiólogo? No»
   - Description (145 → 144): la respuesta sigue siendo no, en consulta particular en Chillán, y el informe se elabora después si lo piden.
   - H1: «¿Necesito orden médica para ir al fonoaudiólogo?» → «No necesitas orden médica para el fonoaudiólogo»
   - Snippet: abre con «No» y «no necesitas», el mismo alcance de siempre (consulta particular; sin derivación del colegio; informe después de evaluar).

2. `/preguntas/es-normal-no-pronunciar-la-r-a-los-4` — la consulta nombrada en el brief es «mi hija no puede pronunciar la r» (0/1, pos 22). La página: 0 clic / 75 impr / CTR 0 % / pos 6,3. 7d: 0/25 vs 0/25. Último cambio previo: 2026-10-29 (`a47025c`). El title de octubre perseguía esa consulta de 1 impresión y no respondía «es normal».
   - Title (47 → 48): «¿Mi hija no puede pronunciar la R a los 4 años?» → «¿Es normal no pronunciar la R a los 4? Puede ser»
   - Description (152 → 138): puede ser normal si la erre es el único sonido; puede consolidarse hacia los 5 o 6; si fallan varios, evaluar en Chillán. Esas edades ya estaban en la página.
   - H1: «¿Mi hija no puede pronunciar la R a los 4 años?» → «No pronunciar la R a los 4 puede ser normal»
   - Snippet: «Puede ser» pasa a «Puede ser normal si…», con la misma condición (erre fuerte única y el resto se entiende).

3. `/recursos/senales-de-alerta-del-lenguaje-y-habla` — consultas GSC anonimizadas. Baseline del brief: 0 clic / 58 impr / CTR 0 % / pos 5,9. 7d: 0/24 vs prev7 0/22. Último cambio previo: 2026-10-24 (`c9d2441`).
   - Title (46 → 48): «Señales de alerta del lenguaje y habla | Niños» → «Señales de alerta del lenguaje: cuándo consultar»
   - Description (135 → 143): nombra las señales que ya están en la guía (no responde al nombre, habla muy poco, casi no se le entiende, se frustra).
   - H1: «Señales de alerta del lenguaje y el habla en niños» → «Señales de alerta del lenguaje y el habla: cuándo consultar»
   - Snippet: el párrafo bajo el H1 deja el texto genérico y abre con esas mismas señales. `dateModified` del Article: 2026-05-20 → 2026-11-10.

### Enlaces
- Hub `/preguntas` (catálogo): ancla y bajada de las dos preguntas alineadas a la respuesta. Title, meta y H1 del hub sin cambio.
- `/dislalia` ya enlazaba la erre; el ancla pasa a «¿es normal no pronunciar la R a los 4?». Title y H1 del hub sin cambio.
- `/agendar-hora-fonoaudiologo-infantil-chillan` enlaza «No necesitas orden médica». Title y H1 sin cambio.
- `/lenguaje-infantil` enlaza la guía de señales. Title y H1 sin cambio.
- `/recursos` ya enlazaba las señales. No se editó: freeze de enlaces hasta 2026-11-14. El footer y `/guias-padres` ya la enlazaban.

### Métricas esperadas
Medir el 2026-11-24. Registro: `docs/seo/ctr-tracking.md`.

---

## 2026-11-09: SEO Lote 32 — CTR del home y de fonoaudiología infantil en Chillán

### Contexto
- GSC pull 2026-11-09 (último día 2026-11-08). 90d (08-11..11-08): 119c / 12.469i / CTR 0,95 % / pos 8,1. 28d (10-12..11-08): 61c / 8.557i / CTR 0,71 % / pos 8,1.
- 7d (11-02..11-08): 24c / 3.495i / CTR 0,69 % / pos 8,4 vs prev7 19c / 2.986i / CTR 0,64 % / pos 7,6.
- Congeladas (sin retítulo): 8 páginas del test Opus 11-08 (medir 11-22), Lote 30 (11-20), Lote 29 (11-18), `/voz-online/*` (11-13), `/glosario` y `/recursos` (11-14), `/glosario/logopeda` (11-17).

### Cambios
1. `/` — title `Fonoaudióloga en Chillán y voz online | Katia` → `Fonoaudióloga en Chillán | Fonoaudiología infantil`. Antes 28d: 7c / 521i / CTR 1,34 % / pos 4,7; «fonoaudiologa» 0/81 pos 3,5; «fonoaudiologia» 1/59 pos 3,5; «fonoaudiólogo» 0/35 pos 4,7. Meta y H1 sin cambio (la meta sigue nombrando la voz online).
2. `/fonoaudiologa-ninos-chillan` — title `Fonoaudiólogo infantil en Chillán | Katia Domínguez` → `Fonoaudiología infantil en Chillán | Evaluación y terapia` (calza con el H1 y se diferencia del home). Antes 28d: 0c / 97i / pos 8,6; «fonoaudiólogo» 0/29 pos 9,0. Meta y H1 sin cambio.

### Canibalización
«fonoaudiologa» / «fonoaudiólogo»: primaria el home; `/fonoaudiologa-ninos-chillan` queda para «fonoaudiología infantil». No se potencian páginas de voz de otras ciudades.

### Propuestas (congeladas)
- `/preguntas/cuanto-dura-una-terapia-de-lenguaje` (desde 2026-11-22): ordenar la respuesta por área, sin plazos nuevos; enlace a `/fonoaudiologa-ninos-chillan`.
- `/servicios/informe-fonoaudiologico-pie-chillan` (desde 2026-11-22): pasos evaluación → informe → entrega al colegio; enlace a `/preguntas/necesito-orden-medica-para-fonoaudiologo`.

### Clics bajos
Medir el 2026-11-23. Mediciones anteriores: 2026-11-18 / 2026-11-20 / 2026-11-22.

### DeepSeek
gen-1794227301-xSRIMmiBGRKjRK6aQJJM (deepseek/deepseek-v4.1-flash). Grok Bot cambió el title propuesto para `/fonoaudiologa-ninos-chillan` («Fonoaudióloga infantil…») para no duplicar el H1 del home.

### GA4
Skip (el conector pide reautenticación).

---

## 2026-11-07: SEO Lote 31 — enlaces internos; titles en freeze

### Contexto
- Baseline GSC 90d: 115c / 11.737i / CTR 0,98 % / pos 8,0
- 7d (10-31..11-06): 24c / 3.244i vs prev7 17c / 3.018i
- Lote 30 (11-06) acababa de retitular comparaciones y voz; hoy **sin cambios de title/meta/H1**

### Cambios
1. `/glosario` — +2 cards en «Comparaciones útiles» → `/comparaciones/dislexia-vs-dislalia` y `/comparaciones/dislalia-vs-disartria` (titles frozen; solo enlaces entrantes).
2. `/recursos` — en «Más guías»: +`/comparaciones` y +`/fonoaudiologa-ninos-chillan` (refuerza cannib «fonoaudiologa» hacia Chillán; no se potencian voz-online de otras ciudades).

### Clics bajos
Prior CTR (Lote 29/30) mide **2026-11-18** / **2026-11-20**. Sin retítulos nuevos hoy.

### DeepSeek
gen-1794054433-RXZMQbxIfGqyWCA4elbi (deepseek/deepseek-v4.1-flash).

### GA4
Skip (reauth).

---

## 2026-11-06: SEO Lote 30 — CTR de comparaciones y voz; México, Colombia y Perú

Titles ≤60 y metas ≤155. Español de Chile, tuteo. Sin páginas de ciudad nuevas, sin precios ni testimonios nuevos. La hub de voz deja de presentarse como solo Chile: videollamada en español para adultos en cualquier país de habla hispana. La fonoaudiología infantil sigue presencial en Chillán.

### Snippets

- `/comparaciones/dislexia-vs-dislalia` — title y H1 abren con «Dislexia y dislalia» y dicen la diferencia (hablar / leer).
- `/comparaciones/dislalia-vs-disartria` — title y H1 abren con «Dislalia y disartria» (un sonido o el habla entera).
- `/recursos/primera-evaluacion-fonoaudiologica-infantil` — title con «Primera evaluación fonoaudiológica». H1 sin cambio.
- `/lenguaje-infantil/habla-como-bebe` — title «Mi hijo habla como bebé: qué mirar». H1 sin cambio.
- `/voz-online/voz-despues-de-un-resfrio` — title con «qué hacer»; meta en español, no solo Chile.
- `/voz-online/paralisis-cordal-rehabilitacion-online` — «rehabilitación online en español». FAQPage ya estaba. Ancla a la hub.
- `/voz-online/fonoaudiologa-de-voz-online` — title y H1 sin «en Chile». Schema `areaServed`: países de habla hispana.
- `/voz-online/espana` — title «Logopeda de la voz online en España».
- `/voz-online/disfonia-por-estres` y `/voz-online/polipos-en-las-cuerdas-vocales` — title y meta. FAQ y FAQPage ya estaban. Enlace a la hub ya estaba.

### URLs nuevas

- `/voz-online/mexico` — terapeuta de lenguaje; varias zonas horarias; sin desfase publicado.
- `/voz-online/colombia` — fonoaudióloga; una zona horaria.
- `/voz-online/peru` — terapia de lenguaje y fonoaudióloga; una zona horaria.

Entran al sitemap al existir el `page.tsx` (`app/sitemap.ts` las descubre). También en `lib/seo-routes.ts`. Enlazadas desde la hub, desde `/voz-online/terapia-de-voz-desde-otro-pais` y desde las páginas de país hermanas.

Registro antes/después: `docs/seo/ctr-tracking.md`. Medir el 2026-11-20. `pendiente:` indexar las 3 URLs nuevas y reenviar sitemap en GSC.

---

## 2026-11-04: SEO Lote 29 — CTR de hitos y qué hace el fonoaudiólogo; propuestas para comparaciones

Contexto GSC (sc-domain:katialafono.cl). 90d (2026-08-05..2026-11-02): 103 clics / 9.660 impr / pos 8,0. 7d (2026-10-27..2026-11-02): 20 clics / 2.861 impr, contra 10 / 1.871 en los 7d previos (2026-10-20..2026-10-26). Las impresiones suben más rápido que los clics: el lote ataca páginas con muchas impresiones y 0 clics, donde el snippet no responde la consulta.

### Aplicado hoy

1) /recursos/hitos-del-lenguaje-por-edad — objetivo: «a que edad hablan los niños». 7d: 0 clics / 173 impr / pos 8,4; 90d: 1 / 1.013 / pos 8,6. Consulta 90d: «a que edad hablan los niños» 0 / 340 / pos 9,6 (7d 0 / 55 / pos 9,1). Title anterior (cambiado el 2026-10-28, sin clics desde entonces): «¿A qué edad hablan los niños? Hitos, 11-14 meses» → nuevo: «¿A qué edad hablan los niños? Primeras palabras 11-14 meses». Description anterior: «Hitos del lenguaje por edad: primeras palabras entre los 11 y 14 meses. Los bebés balbucean antes; hablar bien es más claro hacia los 3 y 4 años.» → nueva: «Primeras palabras con significado entre los 11 y 14 meses. A los 2 años unas 50 palabras y frases de dos. Hitos del lenguaje por edad y cuándo consultar.» H1 sin cambios. Motivo: el title anterior no decía qué ocurre a esa edad; ahora la respuesta queda dentro de los 60 caracteres.

2) /preguntas/que-hace-un-fonoaudiologo-infantil — objetivo: «que hace un fonoaudiologo infantil». 7d: 0 / 44 / pos 8,6; 90d: 0 / 83 / pos 10,1. Consultas: «fonoaudiólogo infantil» 0 / 19 pos 9,8; «que hace un fonoaudiólogo infantil» 0 / 8 pos 5,6 (7d pos 4,4); «que hace una fonoaudióloga infantil» 0 / 4; «que es una fonoaudióloga infantil» 0 / 3. Title anterior: «¿Qué es y qué hace un fonoaudiólogo infantil?» → nuevo: «¿Qué hace un fonoaudiólogo infantil? Evaluación y terapia». Description anterior: «Fonoaudiólogo infantil: evalúa cómo tu hijo comprende, habla y pronuncia. Qué es una fonoaudióloga infantil en Chillán: primera hora, evaluación e informe.» → nueva: «Evalúa y trata cómo tu hijo comprende, arma frases y pronuncia. Fonoaudióloga infantil en Chillán, presencial: primera hora, evaluación e informe.» H1 (sale del mismo TITLE en `PreguntaArticle`): «¿Qué es y qué hace un fonoaudiólogo infantil?» → «¿Qué hace un fonoaudiólogo infantil? Evaluación y terapia». Motivo: la consulta en mejor posición (5,6) pedía «qué hace» y el title respondía «qué es» primero.

Enlace interno: hitos → /comparaciones/tel-vs-retraso-del-lenguaje (desde el bloque de señales de cuándo consultar).
Enlace interno: qué hace el fonoaudiólogo infantil → /glosario/logopeda («¿Logopeda y fonoaudiólogo son lo mismo?», en relacionados).
`dateModified` de hitos (Article y WebPage): 2026-10-28 → 2026-11-04.

### Propuestas fechadas (no se aplican hoy)

3) /comparaciones/dislexia-vs-dislalia — aplicable desde el 2026-11-06 (editada el 2026-10-30). 7d: 0 / 599 / pos 5,5; 90d: 0 / 874 / pos 5,6. Consultas 7d: «dislexia y dislalia» 0 / 132 pos 5,6; «dislalia y dislexia» 0 / 86 pos 6,0; «diferencia entre dislexia y dislalia» 0 / 75 pos 5,2; «diferencia entre dislalia y dislexia» 0 / 39 pos 4,8; «dislexia o dislalia» 0 / 15 pos 4,3. Title anterior: «Dislexia y dislalia: diferencias y cómo saber cuál es» → propuesto: «Dislexia es leer; dislalia es pronunciar: la diferencia». Description anterior: «La dislalia es pronunciar los sonidos al hablar. La dislexia es leer y escribir. No son lo mismo y pueden coincidir. Evaluación en Chillán.» → propuesta: «La dislexia es leer y escribir; la dislalia es pronunciar los sonidos al hablar. No son lo mismo y pueden coincidir. Evaluación en Chillán.» H1 sin cambios.

4) /comparaciones/dislalia-vs-disartria — aplicable desde el 2026-11-07 (editada el 2026-10-31). 7d: 1 / 580 / pos 7,4; 90d: 1 / 812. Consultas 7d: «dislalia y disartria» 0 / 262 pos 7,8; «disartria y dislalia» 0 / 133 pos 7,4; «dislalia o disartria» 0 / 33; «diferencia entre dislalia y disartria» 1 / 23 pos 6,0. Title anterior: «Dislalia y disartria: diferencias y cómo saber cuál es» → propuesto: «Dislalia y disartria: qué es cada una y la diferencia». Description anterior: «Dislalia y disartria no son lo mismo: sonidos sin causa neuromotora, o una alteración motora del habla de origen neurológico. Evaluación en Chillán.» → propuesta: «Dislalia: sonidos sin causa neuromotora. Disartria: alteración motora del habla de origen neurológico. Diferencia, con evaluación en Chillán.» H1 sin cambios.

Copy: DeepSeek V4.1 Flash vía OpenRouter (gen-1793824042-Hoy7QpmdKzTJcm2HcgCM), revisado y aplicado por Grok Bot (sin agente cloud). Registro CTR: `docs/seo/ctr-tracking.md`.

Medir el 2026-11-18: clics e impresiones por página y por consulta objetivo en los 7d y 14d posteriores; CTR de las páginas 1 y 2 contra el 0 actual; y, si las propuestas 3 y 4 se aplican el 06 y 07 de noviembre, comparar su CTR con el de los 7d previos a la aplicación.

---

## 2026-11-03: SEO Lote 28 — TEL o TDL, logopeda, evaluación en Chillán y voz sin ciudad

### Contexto

**Datos GSC (90 días 2026-08-04 al 2026-11-01, sc-domain:katialafono.cl):**
- **102 clics**
- **9.310 impresiones**
- **Posición promedio: 8,0**

**Últimos 7 días (2026-10-26 al 2026-11-01):** 19 clics / 2.986 imp / pos 7,6 vs 7 días previos (19–25 oct): 9 clics / 1.481 imp / pos 8,2.

Elegibilidad: `git log --since=2026-10-28` sobre el `page.tsx` de cada URL, más este changelog. Se ignoran regeneraciones globales de sitemap y `lastmod`. Sin páginas de otras ciudades, sin `/ads`, sin `/sitelink`. Sin precios, estadísticas, credenciales ni plazos nuevos. Español de Chile, tú. Titles ≤60 y metas ≤155, vía `buildPageMetadata`. `dateModified` solo en las páginas editadas que ya lo publicaban.

### Páginas optimizadas

#### 1. `/preguntas/el-tel-se-cura`
**Métricas GSC, 7 días:** 2 clics / 118 imp / pos 5,7. «el tel se cura» 28 imp, pos 4,8, 0 clics (90 días, 44 imp). «tdl se cura» 16 imp, pos 9,9, 0 clics. «trastorno del lenguaje se cura» 2 imp. Último cambio previo: 2026-10-22 (`13c0cbb`).

El title preguntaba y no respondía. La respuesta bajo el H1 ya existía y el FAQ visible ya alimenta el FAQPage (`GeoFAQ`). TDL ya estaba en el cuerpo («trastorno del desarrollo del lenguaje») y en «¿TEL y TDL son lo mismo?».

- **Title (58 → 46):** «¿El TEL se cura? Lo que pasa con el trastorno del lenguaje» → «¿El TEL se cura? No: qué esperar del TEL o TDL»
- **Description (129 → 142):** «El TEL no se cura: acompaña, y con terapia y apoyo puede mejorar mucho. Qué cambia con la edad, el colegio y cómo se diagnostica.» → «No. El TEL o TDL (trastorno del desarrollo del lenguaje) no se cura: acompaña. Con terapia y apoyo puede mejorar mucho. No hay un plazo igual.»
- **H1:** se mantiene «¿El TEL se cura?»
- **Respuesta bajo el H1:** abre con «No.» y nombra TDL (trastorno del desarrollo del lenguaje). El resto ya estaba: no desaparece de un día para otro, con terapia y apoyo puede mejorar mucho, no hay un plazo igual para todos. El FAQ «¿El TEL se cura?» usa ese mismo párrafo
- **Enlace nuevo**, ancla exacta «evaluación fonoaudiológica», hacia `/servicios/evaluacion-fonoaudiologica`, en el párrafo de la primera hora en Chillán y en «Sigue con estas páginas». La hora sigue siendo entrevista, observación, pruebas según la edad y devolución

#### 2. `/glosario/logopeda`
**Métricas GSC:** «logopeda es lo mismo que fonoaudiología» 8 imp, pos 5,9. «logopeda y fonoaudiología es lo mismo» 8 imp, pos 6,2. «logopeda es lo mismo que fonoaudiologo» 7 imp, pos 6,7. Las tres, 0 clics. Último cambio previo: 2026-10-26 (`c5289a3`). Eligible desde ~2026-11-02 (Lote 27). Es el retoque que ese lote dejó anotado.

- **Title (38 → 48):** «Logopeda y logopedia: qué son en Chile» → «¿Logopeda y fonoaudiólogo son lo mismo? En Chile»
- **Description (151 → 126):** «Logopeda y logopedia nombran, en España y otros países, al fonoaudiólogo y a la fonoaudiología de Chile. Qué hace un logopeda infantil y cómo buscarlo.» → «Sí. Logopeda y fonoaudiólogo son lo mismo. En España y otros países se dice logopeda; en Chile, fonoaudiólogo o fonoaudióloga.»
- **H1 (20):** se mantiene «¿Qué es un logopeda?»
- **Cuerpo y FAQ:** no se reescribieron. El hecho sigue siendo el mismo: en España y en algunos otros países se dice logopeda y logopedia; en Chile, fonoaudiólogo o fonoaudióloga
- **dateModified:** 2026-10-26 → 2026-11-03. La description del `Article` queda alineada con la meta

#### 3. `/servicios/evaluacion-fonoaudiologica`
**Métricas GSC:** «evaluacion fonoaudiologica» 36 imp, pos 18,6, 0 clics. Último cambio previo: 2026-10-17 (`6d8fe10`).

La consulta exacta ya estaba en el title, el H1, la respuesta rápida y el H2 «¿Qué incluye la evaluación fonoaudiológica?». El title gastaba el final en «| 60 min» y la meta, en «U. de Chile». La formación sigue en la home y en Sobre Katia; no se inventó ni se borró del sitio.

- **Title (46 → 50):** «Evaluación fonoaudiológica en Chillán | 60 min» → «Evaluación fonoaudiológica en Chillán: qué incluye»
- **Description (149 → 138):** «Evaluación fonoaudiológica en Chillán: 60 minutos, test estandarizados, diagnóstico de lenguaje y habla, informe para el colegio y plan. U. de Chile.» → «Evaluación fonoaudiológica en Chillán: 60 minutos, entrevista, pruebas de lenguaje y habla, informe para el colegio y plan de tratamiento.»
- **H1:** se mantiene «Evaluación fonoaudiológica: qué es y cómo se hace en Chillán». La respuesta rápida ya dice qué incluye (60 minutos, pruebas estandarizadas, entrevista, informe y plan)
- **Enlaces con el ancla «evaluación fonoaudiológica»:** ya estaba en `/preguntas/como-se-diagnostica-el-tel` (2026-10-25, `efbe17a`; no se editó). Se agregó desde `/preguntas/el-tel-se-cura`. No se inventaron duraciones, precios ni pruebas

#### 4. `/voz-online/disfonia-por-estres`
**Métricas GSC:** «disfonia por estres» 8 imp, pos 3,5, 0 clics. «disfonía por estrés» 4 imp, pos 7,8. «se puede perder la voz por estres» 4 imp, pos 9,2. Último cambio previo: 2026-10-22 (`13c0cbb`).

- **Title y H1 (55 → 45):** «Disfonía por estrés o tensión: cuando la voz se aprieta» → «Disfonía por estrés: ¿se puede perder la voz?»
- **Description (140 → 136):** «Si el estrés te aprieta la voz, la terapia online trabaja respiración, postura y hábitos. El otorrino descarta una lesión. Adultos en Chile.» → «El estrés puede apretarte la voz: se siente tensa y cuesta más hablar. No es quedarte sin voz de golpe. El otorrino descarta una lesión.»
- **Respuesta bajo el H1:** el estrés aprieta la voz (tensa, nudo en el cuello, cuesta más hablar). Eso no es quedarse sin voz de golpe. La terapia online, adultos por videollamada en todo Chile, trabaja respiración, postura y hábitos. No diagnostica una lesión
- **FAQ nueva, visible y en el FAQPage:** «¿Se puede perder la voz por estrés?». Misma distinción, más el enlace de criterio que ya estaba: si la voz se corta, afonía; si duele o la ronquera sigue, el otorrino
- **Enlaces:** la hub `/voz-online/fonoaudiologa-de-voz-online` y `/voz-online/afonia-perdi-la-voz` ya estaban. Se agregó `/voz-online/voz-despues-de-un-resfrio`. No se editó la hub ni la afonía
- **dateModified:** 2026-10-22 → 2026-11-03

#### 5. `/voz-online/voz-despues-de-un-resfrio`
**Métricas GSC, 7 días:** 0 clics / 78 imp / pos 9,2. Consulta «porque se va la voz cuando da gripe». Último cambio previo: 2026-10-23 (`cf6feb0`).

- **Title y H1 (43 → 48):** «La voz no vuelve tras un resfrío o el COVID» → «¿Por qué se va la voz cuando da gripe o resfrío?»
- **Description (149 → 152):** «Si el resfrío o el COVID ya pasó y la voz sigue ronca, el otorrino mira las cuerdas. La terapia online trabaja cómo hablas después. Adultos en Chile.» → «Si la gripe, el resfrío o el COVID ya pasó y la voz sigue ronca o se corta, el otorrino mira las cuerdas. La terapia online trabaja cómo hablas después.»
- **Respuesta bajo el H1:** la gripe ya estaba en el cuerpo («un resfrío, una gripe o un COVID»). La voz puede quedarse ronca, débil o cortada cuando el cuadro pasó. No se describen secuelas con cifras. El otorrino mira las cuerdas. La terapia no trata la infección y no promete la voz de antes
- **Enlaces:** la hub y la afonía ya estaban. Se agregó `/voz-online/disfonia-por-estres` para el caso sin gripe ni resfrío
- **dateModified:** 2026-11-03, solo en esta página. `VoiceClusterPage` recibe la fecha por prop; el default sigue en 2026-10-23, así el resto del clúster no cambia de fecha

### Informe (sin editar)

La ventana de 7 días de este pull (26 oct–1 nov) pisa los titles nuevos del 30 y del 31 de octubre. El CTR ~0 de esas dos comparaciones no alcanza a ser un veredicto de esos titles.

#### `/comparaciones/dislexia-vs-dislalia`
**Métricas GSC, 7 días:** 0 clics / 668 imp / pos 5,5. «dislexia y dislalia» 203 imp, pos 5,8. «diferencia entre dislexia y dislalia» 97 imp, pos 5,2. Último cambio: 2026-10-30 (`0fd168a`, Lote 25). Eligible ~2026-11-06.

**Por qué el CTR está en ~0 con posición 5–7.** Cuatro de los siete días son el title anterior. En lo que ya está publicado: el title (53) «Dislexia y dislalia: diferencias y cómo saber cuál es» nombra el par y no dice la diferencia. La meta (139) sí la dice («pronunciar» frente a «leer y escribir») y cierra con «Evaluación en Chillán», que en una consulta nacional se lee como ficha local. El H1 y el `headline` del Article son «Diferencia entre dislexia y dislalia»: si Google reescribe el title con el H1, la consulta de 203 imp pierde el arranque «Dislexia y dislalia». Hay FAQPage visible («¿Qué es la dislalia y qué es la dislexia?», «¿La dislexia y la dislalia son lo mismo?»). Desde 2023 Google casi no muestra FAQ rich results fuera de sitios de salud o gobierno muy conocidos: el schema no está roto y no es la palanca que falta. En la posición 5–6, un fragmento destacado o un «otras preguntas» de un sitio grande se queda con el clic.

**Propuesta para ~2026-11-06, si el title del 30-oct sigue en ~0 clics con la ventana ya limpia:**
- **Title (51):** «Dislexia y dislalia: hablar no es lo mismo que leer»
- **Description (134):** «No son lo mismo. La dislalia es pronunciar sonidos al hablar. La dislexia es leer y escribir. Pueden coincidir. Evaluación en Chillán.»
- **H1:** puede quedar «Diferencia entre dislexia y dislalia». Cubre la consulta de 97 imp

#### `/comparaciones/dislalia-vs-disartria`
**Métricas GSC, 7 días:** 1 clic / 632 imp / pos 7,4. «dislalia y disartria» 331 imp, pos 7,7. «disartria y dislalia» 171 imp, pos 7,4. Último cambio: 2026-10-31 (`8de0122`, Lote 26). En esta ventana de 7 días ese title solo alcanza a entrar el 1-nov, día incompleto en pulls anteriores. Eligible ~2026-11-07.

**Mismo patrón de snippet.** Title (54) «Dislalia y disartria: diferencias y cómo saber cuál es»: método, no respuesta. Meta (148) correcta y cargada de «neuromotora» y «origen neurológico» para una consulta de padres. H1 «Diferencia entre dislalia y disartria». FAQ visible «¿La disartria es lo mismo que la dislalia?» responde «No» y separa sonidos sueltos de una base neuromuscular. Misma limitación de rich results. Posición 7–8, debajo de definiciones que ya contestan.

**Propuesta para ~2026-11-07:**
- **Title (49):** «Dislalia y disartria: un sonido o el habla entera»
- **Description (132):** «No son lo mismo. La dislalia cambia sonidos sueltos. La disartria altera el habla por una base neuromuscular. Evaluación en Chillán.»
- **H1:** puede quedar. Las dos frases ya están en el lead y en el FAQ

#### `/recursos/hitos-del-lenguaje-por-edad`
**Métricas GSC:** «a que edad hablan los niños» 333 imp, pos 9,6, 0 clics. Último cambio: 2026-10-28 (`5cd1d4d`, Lote 23). Eligible ~2026-11-04.

El title (48) ya es «¿A qué edad hablan los niños? Hitos, 11-14 meses» y la meta (145) ya dice las primeras palabras entre los 11 y 14 meses. El FAQPage abre con esa misma pregunta. En la posición 9,6 el CTR esperado es bajo, y un fragmento destacado («alrededor de los 12 meses») se lleva el clic de arriba. El hueco de snippet: la palabra «Hitos,» se mete entre la pregunta y la edad, y el H1 es solo «¿A qué edad hablan los niños?». Si Google reescribe con el H1, el resultado no muestra los 11–14 meses.

**Propuesta para ~2026-11-04, si sigue en ~0 clics.** No es un title desde cero:
- **Title (49):** «¿A qué edad hablan los niños? Entre 11 y 14 meses»
- **Description (137):** «Empiezan a hablar entre los 11 y 14 meses. A los 2 años, unas 50 palabras y frases de dos. Hablar bien es más claro hacia los 3 y 4 años.»
- **H1:** puede quedar. La edad ya está en la respuesta rápida

#### Home
**Métricas GSC:** «fonoaudiologa» 199 imp, pos 3,6, 1 clic. «fonoaudiologo chillan» 29 imp, pos 7,6. Último cambio: 2026-10-28 (Lote 23). Eligible ~2026-11-04.

Title (45) «Fonoaudióloga en Chillán y voz online | Katia». H1 «Fonoaudióloga infantil en Chillán». Meta (154) «Fonoaudióloga y fonoaudiólogo en Chillán: fonoaudiología infantil, evaluación y terapia para niños. Voz online para adultos en todo Chile. Más de 20 años.»

«fonoaudiologa» sin ciudad, en posición 3,6 y con 1 clic, no es un problema de ranking. El snippet es de consulta local (Chillán, voz online, marca) y la consulta es de cabeza. Un pack de Maps y las definiciones de arriba se quedan con el clic; el H1, si reescribe el title, agrega «infantil» y saca «fonoaudiólogo». «fonoaudiologo chillan» en posición 7,6 sí es de ranking: el masculino está en la meta, no al inicio del title.

**Propuesta para ~2026-11-04.** Se mantiene Chillán. No se persigue la consulta pelada sacando la ciudad:
- **Title (46):** «Fonoaudióloga en Chillán: evaluación y terapia»
- **Description (148):** «Fonoaudióloga y fonoaudiólogo en Chillán: evalúa y trata lenguaje, habla y pronunciación en niños. Voz online para adultos en Chile. Más de 20 años.»
- **H1:** puede quedar «Fonoaudióloga infantil en Chillán»

### Omitidas

- `/servicios/tel-trastorno-especifico-lenguaje`. Copy el 2026-10-29 (Lote 24, `a47025c`). El title no se toca: «TEL y TDL: evaluación y terapia en Chillán». El enlace de desambiguación ya está en el intro, ancla «¿el TEL se cura?», hacia `/preguntas/el-tel-se-cura`. Esa página compite por «el tel se cura» (27 imp, pos 9,5): se deja así hasta que salga de la ventana
- `/preguntas/como-se-diagnostica-el-tel`. El ancla «evaluación fonoaudiológica» ya apunta al servicio. Copy del 2026-10-25. No hacía falta editarla
- `/voz-online/fonoaudiologa-de-voz-online` y `/voz-online/afonia-perdi-la-voz`. Solo se enlazan desde las dos páginas de voz editadas. La afonía es del 2026-10-30 (Lote 25, `0fd168a`). La hub no se reescribió
- Home, `/recursos/hitos-del-lenguaje-por-edad`, `/recursos/estimular-lenguaje-en-casa`, `/recursos/primera-evaluacion-fonoaudiologica-infantil`, `/preguntas/que-hace-un-fonoaudiologo-infantil`, `/lenguaje-infantil/habla-como-bebe`, `/fonoaudiologa-ninos-chillan` y `/comparaciones/*`. Copy del 28-oct o posterior. Propuesta arriba donde el lote la pedía; sin edición
- Resto de Lotes 24–26. No se editó
- Páginas de ciudad (Antofagasta, Viña del Mar, Concepción, Santiago, Temuco, España y el resto de `/voz-online/` con ciudad). No se optimizaron ni se crearon
- `/ads/*` y `/sitelink/*`. No se optimizó ninguna landing. `app/ads/_components/AdsStickyCta.tsx` ya fallaba `npm run lint` (`react-hooks/set-state-in-effect`, `setHidden` síncrono si no hay CTA en página). Se pasó ese `setState` a `requestAnimationFrame` para que el lint salga en 0. Sin cambio de copy, metadata ni rutas
- Sin URLs nuevas

### Sitemap

**Sitemap del build posterior al commit `bfa0ef4`:** 162 URLs (`<loc>`). Sin `/ads` ni `/sitelink`. Los cinco `page.tsx` editados quedan con `lastmod` `2026-11-03T12:26:33.000Z`. No se tocó `app/sitemap.ts`. En el HTML, `dateModified` 2026-11-03 solo en logopeda, disfonía por estrés y voz después de un resfrío. `/voz-online/presbifonia` y `/voz-online/proyeccion-de-voz` siguen en 2026-10-23. `/voz-online/afonia-perdi-la-voz` sigue en 2026-10-30. `/voz-online/fonoaudiologa-de-voz-online` no se editó.

### Métricas esperadas

Medir ~2026-11-17:
- CTR de «el tel se cura», «tdl se cura» y «trastorno del lenguaje se cura» en `/preguntas/el-tel-se-cura`, y si el servicio TEL deja de quedarse con «el tel se cura»
- CTR de «logopeda es lo mismo que fonoaudiólogo / fonoaudiología» en `/glosario/logopeda`
- Impresiones y posición de «evaluacion fonoaudiologica» en `/servicios/evaluacion-fonoaudiologica` (hoy pos 18,6)
- CTR de «disfonia por estres» y «se puede perder la voz por estres» en `/voz-online/disfonia-por-estres`
- CTR de «porque se va la voz cuando da gripe» en `/voz-online/voz-despues-de-un-resfrio`
- Al ~2026-11-04, hitos y home, con la propuesta de arriba solo si el CTR sigue en ~0
- Al ~2026-11-06 y ~2026-11-07, las dos comparaciones, con la ventana ya fuera del title del 30 y del 31 de octubre

## 2026-11-01: SEO Lote 27 — corte de 7 días; guía de casa, logopeda y fonoaudiólogo infantil quedan para medir

### Contexto

**Datos GSC (90 días 2026-08-03 al 2026-10-31, sc-domain:katialafono.cl):**
- **100 clics**
- **9.972 impresiones**
- **Posición promedio: 8,4**

**Últimos 7 días (2026-10-25 al 2026-10-31):** 15 clics / 2.977 imp / pos 7,8 vs 7 días previos: 9 clics / 1.260 imp / pos 8,4. El 2026-10-31 está incompleto.

Elegibilidad: última edición de contenido del `page.tsx` el 2026-10-25 o antes (`git log` + este changelog). Se ignoran regeneraciones globales de sitemap y `lastmod`. Sin páginas de otras ciudades, sin `/ads`, sin `/sitelink`. Sin precios, estadísticas, credenciales ni plazos nuevos. Español de Chile, tú.

Las tres URLs pedidas se editaron después del corte. No se reescribió title, meta, H1 ni cuerpo. Un segundo pase a los 4–6 días resetearía la medición de los Lotes 21 y 23.

### Páginas revisadas (sin cambios)

Titles absolutos (`buildPageMetadata`). Lo que sigue es el texto que ya está en producción de código: antes = después.

#### 1. `/recursos/estimular-lenguaje-en-casa`
**Métricas GSC:** 90 días, 7 clics / 404 imp / pos 13,6. 7 días, 2 clics / 53 imp / pos 10,8. «cómo empezar la terapia de lenguaje en casa» 30 imp, pos 15,1. «cómo hacer terapia de lenguaje en casa» 17 imp, pos 14,5, y 10 imp, pos 9,7. «como dar terapia de lenguaje en casa» 4 imp. «estimulación del lenguaje» 74 imp, pos 31. Último cambio: 2026-10-28 (`5cd1d4d`, Lote 23). Eligible de nuevo ~2026-11-04.

- **Title (43):** se mantiene «Cómo empezar la terapia de lenguaje en casa»
- **Description (144):** se mantiene «Cómo empezar y cómo hacer terapia de lenguaje en casa: modela, expande y no interrogues. Complementa la evaluación en Chillán y no la reemplaza.»
- **H1 (43):** el mismo texto que el title
- **H2 que ya responde «cómo empezar»:** «¿Cómo empezar la terapia de lenguaje en casa?». Dos frases de rutina (nombrar, ofrecer opciones, leer, celebrar el intento; 15-20 minutos que ya estaban) y el cierre de que esa práctica complementa la evaluación y la terapia y no las reemplaza. El enlace a `/servicios/evaluacion-fonoaudiologica` está en la respuesta rápida, junto al de `/servicios/terapia-lenguaje-infantil`. Más abajo siguen «evaluación del lenguaje» y «evaluación fonoaudiológica»
- **H2 de «cómo hacer»:** «¿Cómo hacer terapia de lenguaje en casa?», con «Cómo dar terapia de lenguaje en casa, en cinco pasos». El FAQPage usa el mismo párrafo que el H2 de «cómo empezar»
- **«Estimulación del lenguaje»** sigue cedida a `/servicios/estimulacion-temprana-del-lenguaje-chillan` (Lotes 14 y 21). No se armó un H2 «Cómo empezar a estimular el lenguaje en casa»: ese título devolvería a esta guía la consulta que el servicio de Chillán tiene que capturar. Cuando sea eligible, el ajuste fino es el enlace dentro del párrafo del H2, no un title nuevo

#### 2. `/glosario/logopeda`
**Métricas GSC:** 90 días, 1 clic / 97 imp / pos 9,3. 7 días, 1 clic / 77 imp. «logopeda es lo mismo que fonoaudiología» 7 imp, pos 5,6. «logopeda y fonoaudiología es lo mismo» 7 imp, pos 7,0. «logopeda es lo mismo que fonoaudiólogo» 4 imp, pos 5,5. Último cambio: 2026-10-26 (`c5289a3`, Lote 21). Eligible de nuevo ~2026-11-02.

- **Title (38):** se mantiene «Logopeda y logopedia: qué son en Chile»
- **Description (151):** se mantiene «Logopeda y logopedia nombran, en España y otros países, al fonoaudiólogo y a la fonoaudiología de Chile. Qué hace un logopeda infantil y cómo buscarlo.»
- **H1 (20):** se mantiene «¿Qué es un logopeda?»
- **Primer párrafo:** ya responde. Logopeda es la persona y logopedia la disciplina. En España y en algunos otros países así se llama al fonoaudiólogo y a la fonoaudiología de Chile. En Chile se busca como fonoaudiólogo o fonoaudióloga
- **FAQ, mismo texto visible:** «¿Logopeda y fonoaudiólogo es lo mismo?» y «¿Logopedia y fonoaudiología son lo mismo?». El FAQPage sale de ese arreglo
- El title todavía no abre con «¿son lo mismo?». Ese es el retoque que queda para cuando cumplan 7 días, si esas consultas siguen en pos 5–7 con poco clic. El hecho (España / Chile) no se reescribe

#### 3. `/preguntas/que-hace-un-fonoaudiologo-infantil`
**Métricas GSC:** 90 días, 0 clics / 70 imp / pos 9,5. «fonoaudiólogo infantil» 15 imp, pos 9,9. «que hace un fonoaudiólogo infantil» 7 imp, pos 5,0. «que hace una fonoaudióloga infantil» 4 imp. Último cambio del `page.tsx`: 2026-10-28 (`5cd1d4d`, Lote 23). `catalogo.ts` se editó el 2026-10-25 (`efbe17a`) y no se tocó. Eligible de nuevo ~2026-11-04.

- **Title y H1 (45):** se mantienen «¿Qué es y qué hace un fonoaudiólogo infantil?»
- **Description (155):** se mantiene «Fonoaudiólogo infantil: evalúa cómo tu hijo comprende, habla y pronuncia. Qué es una fonoaudióloga infantil en Chillán: primera hora, evaluación e informe.»
- **Respuesta bajo el H1:** un fonoaudiólogo infantil evalúa y trata cómo el niño comprende, arma frases y pronuncia. Una fonoaudióloga infantil hace el mismo trabajo. En Chillán la primera hora es evaluación con informe y, si hace falta, plan de terapia
- **Enlaces que ya están:** «evaluación fonoaudiológica» hacia `/servicios/evaluacion-fonoaudiologica` (relacionados) y «fonoaudióloga infantil en Chillán» hacia `/fonoaudiologa-ninos-chillan` (cuerpo). También evaluación del lenguaje y evaluación del habla. No faltaba el enlace contextual
- **FAQ:** «¿Qué es una fonoaudióloga infantil?» usa el mismo párrafo visible

### Informe (sin editar): `/voz-online/fonoaudiologa-de-voz-online`

**Métricas GSC, 7 días:** de 3 clics / 35 imp / pos 6,3 a 2 clics / 51 imp / pos 9,3. Último cambio de contenido: 2026-10-24 (`c9d2441`, Lote 18: párrafo de países y enlace a Miami). El title es del 2026-10-20 (`9437dfa`). La semana 25–31 oct es la primera semana completa después de ese copy. El día 31 está incompleto. No se editó la hub ni ninguna landing de ciudad.

**Canonical.** `buildPageMetadata` publica canonical propio, `index, follow`, en la hub y en cada ciudad. Ninguna página de `/voz-online/` usa `canonicalPath`. La hub canónica es `https://www.katialafono.cl/voz-online/fonoaudiologa-de-voz-online`. No hay un canonical roto ni un noindex escondido. El schema `Service` de la hub usa esa misma URL y `areaServed` Chile.

**Canibalización con ciudades.** Cinco URLs indexables, en el sitemap, con title que contiene la frase de la hub y canonical propio:

| URL | Title | Caracteres |
| --- | --- | --- |
| `/voz-online/fonoaudiologa-voz-santiago` | Fonoaudióloga de voz online en Santiago | 39 |
| `/voz-online/fonoaudiologa-voz-concepcion` | Fonoaudióloga de voz online en Concepción | 41 |
| `/voz-online/fonoaudiologa-voz-antofagasta` | Fonoaudióloga de voz online en Antofagasta | 42 |
| `/voz-online/fonoaudiologa-voz-temuco` | Fonoaudióloga de Voz Online en Temuco \| Disfonía y Nódulos | 58 |
| `/voz-online/fonoaudiologa-voz-vina-del-mar` | Fonoaudióloga experta en Voz en Viña del Mar \| Vía Online | 57 |

La hub, desde el 2026-10-20, titula «Terapia de voz online para adultos en Chile» (43) y el H1 es «Terapia de voz online para adultos en todo Chile» (48). La frase «fonoaudióloga de voz online» quedó en el slug, en la meta y en `keywords`. Antofagasta repite esa frase suelta en `keywords`, sin la ciudad. El bloque «Atención online en tu ciudad» enlaza las cinco con el ancla «Fonoaudióloga de voz en {ciudad}». Cada ciudad vuelve a la hub por breadcrumb. El FAQ de la hub dice que atiende Santiago y regiones: la misma intención que el FAQ de cada ciudad.

Más impresiones (35 → 51) con peor posición (6,3 → 9,3) calza con un mix más ancho después del title de «terapia de voz online», mientras las ciudades siguen compitiendo por «fonoaudióloga de voz online». No calza con un canonical mal puesto en la hub.

**Qué hacer, en un lote de voz y con la consulta partida en GSC.** No en este lote, y sin reescribir las ciudades desde un lote de Chillán.

1. En GSC, partir por URL las consultas «fonoaudióloga de voz online», «fonoaudiologo online», «terapia de voz online» y «fonoaudiólogo especialista en voz» entre la hub y las cinco ciudades. Si una ciudad rankea la consulta sin el nombre de la ciudad, ahí está la canibalización.
2. Mientras eso no se vea, dejar el canonical propio. Consolidar las cinco hacia la hub borraría landings que pueden estar rankeando «en Santiago» y el resto.
3. Cuando se edite la hub: devolver «fonoaudióloga de voz online» al title, junto a «terapia de voz online para adultos», sin ciudad, en ≤60 caracteres, y alinear el H1. La frase suelta en `keywords` de Antofagasta sale en ese mismo pase de voz.
4. Juzgar el copy del 2026-10-24 recién hacia el 2026-11-07. Reescribir la hub esta semana mezclaría el title del 20-oct con otro cambio.

### Omitidas

- `/recursos/estimular-lenguaje-en-casa` y `/preguntas/que-hace-un-fonoaudiologo-infantil`. Copy el 2026-10-28 (Lote 23, `5cd1d4d`). Medir ~2026-11-11 antes de otro pase. Elegibles ~2026-11-04
- `/glosario/logopeda`. Copy el 2026-10-26 (Lote 21, `c5289a3`). Eligible ~2026-11-02
- `/voz-online/fonoaudiologa-de-voz-online`. Informe arriba. Copy el 2026-10-24. No se editó
- `/comparaciones/*` (Lotes 25–26), `/voz-online/paralisis-cordal-rehabilitacion-online`, `/recursos/primera-evaluacion-fonoaudiologica-infantil`, `/recursos/hitos-del-lenguaje-por-edad`, `/preguntas/el-tel-se-cura`, `/tratamientos/trastorno-fonologico-chillan`, `/tratamientos/dislalia-infantil-chillan`, `/chillan/*`, la home y el resto de Lotes 24–26
- Páginas de ciudad en `/voz-online/` (Antofagasta, Concepción, Viña del Mar, Santiago, Temuco y el resto). No se editaron
- `/ads/*` y `/sitelink/*`. No se editaron
- Tracking, formularios y textos de WhatsApp. No se editaron

### Métricas esperadas

Medir ~2026-11-15, sobre el copy que ya está:
- «cómo empezar» y «cómo hacer terapia de lenguaje en casa» en `/recursos/estimular-lenguaje-en-casa`, con el title del 2026-10-28. «estimulación del lenguaje» se sigue mirando en el servicio de Chillán; si a mediados de noviembre sigue cayendo en la guía (74 imp, pos 31), el pase del ~4-nov agrega la frase en una oración del H2 y mantiene el enlace al servicio, sin devolverla al title
- «logopeda es lo mismo que fonoaudiólogo / fonoaudiología» en `/glosario/logopeda`. Si al ~2-nov siguen en pos 5–7 con poco clic, el title pasa a preguntar «¿Logopeda y fonoaudiólogo son lo mismo?» (≤60). El primer párrafo ya lo dice
- CTR > 0 en `/preguntas/que-hace-un-fonoaudiologo-infantil` para «fonoaudiólogo infantil» y «que hace un fonoaudiólogo infantil». Title, respuesta y enlaces al pilar y a la evaluación ya están
- En la hub de voz, la consulta partida por URL antes de tocar title o canonical. Posición de la hub hacia el 2026-11-07, con el día 31-oct ya cerrado

Próximo lote, cuando el corte lo permita:
- Hitos, «a que edad hablan los niños» (en el Lote 23: 293 imp, pos 9,7; el encargo de este lote la cita en 316 imp, pos 9,7). Último cambio 2026-10-28. Eligible ~2026-11-04. El title ya es «¿A qué edad hablan los niños? Hitos, 11-14 meses»: primero ver si el CTR se movió; si sigue en ~9,7 y 0 clics, el pase es de snippet, no un title desde cero
- Logopeda, el title «¿son lo mismo?», desde ~2026-11-02
- Hub de voz, solo después de ver qué URL se queda con «fonoaudióloga de voz online»

### Técnico

- No se editó `app/sitemap.ts`, `lib/seo-routes.ts` ni ningún `page.tsx`. Sin URLs nuevas.
- Canonical de las tres candidatas: `https://www.katialafono.cl` + path, `index, follow`. FAQPage de la guía de casa y de logopeda: el `acceptedAnswer` ya es el texto visible. En la pregunta del fonoaudiólogo, `GeoFAQ` ya repite el H1 y «¿Qué es una fonoaudióloga infantil?».
- **Lint:** `npm run lint` sale 1 por el error previo de `app/ads/_components/AdsStickyCta.tsx` (`react-hooks/set-state-in-effect`); no se tocó `/ads`. El resto del reporte son warnings ya presentes. No hubo `page.tsx` nuevo que pasar por `eslint`.
- **Typecheck:** `NODE_OPTIONS=--max-old-space-size=4096 npx tsc --noEmit` pasó.
- **Build:** `npm run build` pasó (Next.js 16.1.1, `NODE_OPTIONS=--max-old-space-size=4096`). 180 páginas estáticas, las mismas del Lote 26. Sin URLs nuevas.
- **Sitemap de este build:** 162 URLs (`<loc>`). Sin `/ads` ni `/sitelink`. No hay segundo commit de sitemap: ningún `page.tsx` cambió, así que el `lastmod` no se mueve. `/recursos/estimular-lenguaje-en-casa` y `/preguntas/que-hace-un-fonoaudiologo-infantil` siguen en `2026-10-28T12:22:04.000Z`. `/glosario/logopeda` sigue en `2026-10-26T12:09:53.000Z`. `/voz-online/fonoaudiologa-de-voz-online` sigue en `2026-10-24T04:02:09.000Z`. No se tocó `app/sitemap.ts`.

---

## 2026-10-31: SEO Lote 26 — dislalia y disartria, clúster de comparaciones y parálisis cordal

### Contexto

**Datos GSC (90 días 2026-08-02 al 2026-10-30, sc-domain:katialafono.cl, pull 2026-10-31, dataState=all):**
- **100 clics**
- **8.818 impresiones**
- **Posición promedio: 8,0**

**Últimos 7 días (2026-10-24 al 2026-10-30):** 17 clics / 3.086 imp / pos 7,8 vs 7 días previos (2026-10-17 al 2026-10-23): 9 clics / 1.055 imp / pos 8,4.

Elegibilidad: `git log` del `page.tsx` de cada URL. Entran las editadas el 2026-10-24 o antes. Sin páginas de otras ciudades, sin `/ads`, sin `/sitelink`. Sin precios, estadísticas, credenciales ni plazos nuevos. Español de Chile, tú. El enlace que ya existía a `/comparaciones/dislexia-vs-dislalia` se dejó; esa página no se editó.

### Páginas optimizadas

Titles absolutos (`buildPageMetadata`), ≤60. Descriptions entre 138 y 155.

#### 1. `/comparaciones/dislalia-vs-disartria`
**Métricas GSC:** 601 imp / 1 clic / pos 7,5, todas en los últimos 7 días. «dislalia y disartria» 269 imp, pos 7,8, 0 clics. «disartria y dislalia» 139, pos 7,4. «dislalia o disartria» 40, pos 8,4. «diferencia entre dislalia y disartria» 25, pos 5,1, 1 clic. «diferencia entre disartria y dislalia» 15, pos 5,7. «disartria y dislalia diferencias» 14, pos 5,1. Último cambio: 2026-10-24 (`c9d2441`, Lote 18).

- **Title (40 → 54):** «Dislalia vs disartria: qué las distingue» → «Dislalia y disartria: diferencias y cómo saber cuál es»
- **Description (151 → 148):** dislalia y disartria no son lo mismo: sonidos sin causa neuromotora, o una alteración motora del habla de origen neurológico. Evaluación en Chillán
- **H1:** se mantiene «Diferencia entre dislalia y disartria»
- **Respuesta directa:** el párrafo bajo el H1 abre con «Dislalia y disartria no son el mismo cuadro». La dislalia es articular mal sonidos (omisión, sustitución o distorsión) sin causa neuromotora. La disartria es una alteración motora del habla de origen neurológico. La mirada médica de la disartria ya estaba
- **FAQ:** las 5 preguntas de siempre se mantienen. El FAQPage sale de `GeoFAQ` con el mismo arreglo que el texto visible
- **Enlaces:** se mantienen dislexia vs dislalia, glosario, hub de dislalia, apraxia, tratamiento de dislalia y evaluación del habla. Entran la diferencia entre dislalia y trastorno fonológico, retraso del habla o del lenguaje, y TEL o retraso del lenguaje
- **Article:** `dateModified` 2026-10-31. `datePublished` sigue 2026-10-24. La description del Article es la meta

#### 2. Clúster de comparaciones (0–1 impresiones en 90 días)

Enlaces contextuales desde la página anterior y desde el hub. En las tres, title, meta y H1 apuntan a la consulta, el primer párrafo responde, y se enlazan entre sí. La evaluación o el agendamiento en Chillán que ya existía se mantiene o se acerca al primer párrafo.

##### `/comparaciones`
**Último cambio:** 2026-10-24 (`c9d2441`). Title, meta y H1 se mantienen. Las tarjetas ya apuntaban a las tres. En el párrafo final entran anclas «diferencia entre dislalia y trastorno fonológico», «retraso del habla o del lenguaje» y «TEL o retraso del lenguaje (TDL)». El enlace a dislexia y dislalia se queda.

##### `/comparaciones/dislalia-vs-trastorno-fonologico`
**Último cambio:** 2026-10-18 (`988009c`, Lote 12).

- **Title (48):** se mantiene «Diferencia entre dislalia y trastorno fonológico»
- **Description (152 → 140):** un fonema mal articulado no es una regla que cambia muchos sonidos. Evaluación en Chillán
- **H1 (54 → 48):** «Dislalia vs trastorno fonológico: ¿cuál tiene mi hijo?» → «Diferencia entre dislalia y trastorno fonológico»
- **Respuesta directa:** el tipo de error. La dislalia es un fonema concreto; el trastorno fonológico, una regla que simplifica muchos sonidos. Enlace a la evaluación del habla en Chillán
- **Enlaces nuevos:** dislalia y disartria, retraso del habla o del lenguaje, TEL o retraso del lenguaje. Evaluación, contacto, glosario y tratamientos ya estaban
- **FAQ:** las 4 de siempre. El texto visible y el `acceptedAnswer` salen del mismo arreglo
- **Article:** `dateModified` 2026-10-31. `datePublished` sigue 2026-05-19. Headline y description alineados con H1 y meta

##### `/comparaciones/retraso-del-habla-vs-retraso-del-lenguaje`
**Último cambio:** 2026-10-18 (`988009c`).

- **Title (49 → 47):** «Diferencia entre retraso del habla y del lenguaje» → «Retraso del habla o del lenguaje: la diferencia»
- **Description (126 → 138):** pronunciar mal no es lo mismo que tener pocas palabras o frases cortas. Señales y evaluación en Chillán
- **H1 (72 → 63):** «Retraso del habla vs retraso del lenguaje: qué cambia y cuándo consultar» → «Retraso del habla o del lenguaje: qué cambia y cuándo consultar»
- **Respuesta directa:** el habla es cómo suenan las palabras; el lenguaje es vocabulario, frases e instrucciones. Puede ser uno, el otro o ambos
- **Enlaces:** evaluación fonoaudiológica, evaluación del lenguaje, evaluación del habla y agendar ya estaban. Entran la diferencia entre dislalia y trastorno fonológico, y TEL o retraso del lenguaje
- **FAQ:** las 4 de siempre, mismo texto visible y `acceptedAnswer`
- **Article:** `dateModified` 2026-10-31. `datePublished` sigue 2026-05-20

##### `/comparaciones/tel-vs-retraso-del-lenguaje`
**Último cambio:** 2026-10-18 (`988009c`).

- **Title (43 → 47):** «Diferencia entre TEL y retraso del lenguaje» → «TEL o retraso del lenguaje (TDL): la diferencia»
- **Description (125 → 155):** el retraso puede ser transitorio; el TEL, también llamado TDL, es un perfil que persiste. Evaluación en Chillán
- **H1 (65 → 42):** «TEL vs retraso del lenguaje: ¿es solo “lento” o hay un trastorno?» → «TEL o retraso del lenguaje: ¿atraso o TDL?»
- **Respuesta directa:** no son el mismo cuadro. El retraso es un desarrollo más lento que a veces avanza con estimulación. El TEL, también llamado TDL, persiste al comprender o armar frases. Enlace a la evaluación del lenguaje en Chillán
- **Enlaces:** glosario TEL, TDL y retraso ya estaban más abajo; ahora también en el primer párrafo. Entra agendar una hora en Chillán, más retraso del habla o del lenguaje y la diferencia entre dislalia y trastorno fonológico. El 7 % de la ASHA que ya estaba no se reescribió
- **FAQ:** las 4 de siempre, mismo texto visible y `acceptedAnswer`
- **Article:** `dateModified` 2026-10-31. `datePublished` sigue 2026-05-19

#### 3. `/voz-online/paralisis-cordal-rehabilitacion-online`
**Métricas GSC:** empieza a verse en pos 40–60. «parálisis de cuerda vocal derecha» 5 imp, pos 62. «cuerdas vocales paralizadas» 5, pos 58. «paresia de cuerda vocal» 3, pos 42. «parálisis de cuerdas vocales» 3, pos 63. Último cambio: 2026-10-24 (`c9d2441`). Sin ciudad en la URL. No se tocaron landings de ciudad.

- **Title (49):** se mantiene «Parálisis de cuerda vocal | Rehabilitación online»
- **Description (134 → 155):** parálisis o paresia de cuerda vocal, de un lado (derecha o izquierda) o de las dos, y qué hace la fonoaudióloga después del diagnóstico del otorrino. Online. Sale el plazo de 6 a 12 meses de la meta; ese plazo sigue en el cuerpo, donde ya estaba
- **H1:** se mantiene «Parálisis de Cuerda Vocal: Rehabilitación Vocal Online»
- **H2 nueva:** «Qué es la parálisis o la paresia de una cuerda vocal». Parálisis (no se mueve) y paresia (se mueve con menos fuerza), de un lado —derecha o izquierda— o de las dos. El otorrino diagnostica; después la fonoaudióloga trabaja la voz que queda. Sin cifra nueva, sin plazo nuevo y sin prometer que el nervio vuelva
- **FAQ:** las 5 de siempre. `GeoFAQ` con `includeJsonLd={false}`; el FAQPage usa el mismo arreglo
- **MedicalWebPage:** `dateModified` 2026-10-31. El dato de ASHA y el enlace a Miami que ya estaban no se reescribieron

### Omitidas

- `/comparaciones/dislexia-vs-dislalia`. Copy el 2026-10-30 (Lote 25). Solo se dejó el enlace que ya existía
- `/recursos/primera-evaluacion-fonoaudiologica-infantil`, voz online de afonía, evaluación vocal, ejercicios, sesión y docentes, `/tratamientos/trastorno-fonologico-chillan`, `/tratamientos/dislalia-infantil-chillan`, `/chillan/*`, hitos, habla como bebé, `/preguntas/*`, el hub `/voz-online/fonoaudiologa-de-voz-online`, la home, `/servicios/*` y `/glosario/*`. Editadas el 2026-10-25 o después, o fuera de este lote. Solo enlaces hacia las que ya existían
- Páginas de ciudad en `/voz-online/` (Antofagasta, Concepción, Viña del Mar, Santiago, Temuco y el resto). No se editaron
- `/ads/*` y `/sitelink/*`. No se editaron
- Tracking, formularios y textos de WhatsApp. No se editaron

### Métricas esperadas

Medir ~2026-11-14:
- CTR > 0 en «dislalia y disartria», «disartria y dislalia» y «diferencia entre dislalia y disartria» en `/comparaciones/dislalia-vs-disartria`
- Primeras impresiones en la diferencia entre dislalia y trastorno fonológico, retraso del habla o del lenguaje, y TEL o retraso del lenguaje (TDL)
- «paresia de cuerda vocal», «parálisis de cuerda vocal derecha» y «cuerdas vocales paralizadas» en la rehabilitación online, sin ciudad

### Técnico

- No se editó `app/sitemap.ts` ni `lib/seo-routes.ts`. Sin URLs nuevas.
- Canonical `https://www.katialafono.cl` + path, `index, follow`.
- FAQPage: en dislalia vs disartria, `GeoFAQ` emite el schema con el mismo `faqs` que el texto visible. En las otras tres comparaciones, el `acceptedAnswer` y el `<details>` salen del mismo arreglo. En parálisis cordal, el FAQPage y `GeoFAQ` comparten `faqItems`.
- **Lint:** `npx eslint` en los seis `page.tsx` editados pasó. `npm run lint` del repo sigue con el error previo de `app/ads/_components/AdsStickyCta.tsx` (`react-hooks/set-state-in-effect`); no se tocó `/ads`.
- **Typecheck:** `NODE_OPTIONS=--max-old-space-size=4096 npx tsc --noEmit` pasó.
- **Build:** `npm run build` pasó (Next.js 16.1.1, `NODE_OPTIONS=--max-old-space-size=4096`). 180 páginas estáticas, las mismas del Lote 25. Sin URLs nuevas.
- **Sitemap del build posterior al commit `8de0122`:** 162 URLs (`<loc>`). Sin `/ads` ni `/sitelink`. Las 6 URLs con `page.tsx` editado quedan con `lastmod` `2026-10-31T12:20:57.000Z`. No se tocó `app/sitemap.ts`. `/voz-online/fonoaudiologa-de-voz-online` sigue en `2026-10-24T04:02:09.000Z`.

---

## 2026-10-30: SEO Lote 25 — dislexia y dislalia, primera evaluación, voz online y tratamientos en Chillán

### Contexto

**Datos GSC (90 días 2026-08-01 al 2026-10-29, sc-domain:katialafono.cl, pull 2026-10-30, dataState=all):**
- **98 clics**
- **8.455 impresiones**
- **Posición promedio: 8,0**

**Últimos 7 días (2026-10-23 al 2026-10-29):** 15 clics / 2.917 imp vs 7 días previos (2026-10-16 al 2026-10-22): 10 clics / 900 imp. Impresiones de los últimos 4 días: 540 / 510 / 508 / 459.

Elegibilidad: `git log --since=2026-10-23` en el archivo de cada URL. `/comparaciones/dislexia-vs-dislalia` se creó el 2026-10-23 (`2b67b73`) y no tuvo edición posterior: entra por la excepción de 7 días. Sin páginas de otras ciudades, sin `/ads`, sin `/sitelink`. Sin precios, estadísticas, credenciales ni plazos nuevos. Español de Chile, tú. En voz online, el copy nuevo va en positivo. El hub `/voz-online/fonoaudiologa-de-voz-online` no se editó (enlace hacia él, sí).

### Páginas optimizadas

Titles absolutos (`buildPageMetadata`; en `/chillan/dislexia`, el override de `generateMetadata` que llama a `buildPageMetadata`), ≤60. Descriptions entre 139 y 152.

#### 1. `/comparaciones/dislexia-vs-dislalia`
**Métricas GSC:** 641 imp / 0 clics / pos 5,8, todas en los últimos 7 días. «dislexia y dislalia» 164 imp, pos 6,2. «dislalia y dislexia» 100, pos 6,2. «diferencia entre dislexia y dislalia» 65, pos 5,3. «diferencia entre dislalia y dislexia» 30, pos 5,1. «dislalia y dislexia diferencia» 18. «dislexia o dislalia» 16. «dislexia y dislalia diferencias» 13, pos 3,8. «que es dislalia y dislexia» 6, pos 8,3. Creada el 2026-10-23 (`2b67b73`). Sin commits posteriores.

- **Title (52 → 53):** «Dislexia vs dislalia: diferencias y cuándo consultar» → «Dislexia y dislalia: diferencias y cómo saber cuál es»
- **Description (138 → 139):** la dislalia es pronunciar los sonidos al hablar; la dislexia es leer y escribir. No son lo mismo y pueden coincidir. Evaluación en Chillán
- **H1:** se mantiene «Diferencia entre dislexia y dislalia»
- **Respuesta directa:** el párrafo bajo el H1 abre con «Dislexia y dislalia no son el mismo cuadro». La dislalia es la pronunciación al hablar; la dislexia es leer y escribir. El diagnóstico formal de dislexia sigue con evaluaciones especializadas
- **H2 nueva:** «¿Qué es la dislalia y qué es la dislexia?». El párrafo visible y la primera entrada del FAQPage son el mismo texto (`QUE_ES`): omite, sustituye o distorsiona fonemas; la dislexia es leer y escribir; pueden presentarse juntas
- **FAQ:** las 5 preguntas de siempre se mantienen. Entran 6
- **Enlaces:** ya estaban `/chillan/dislexia`, `/tratamientos/dislalia-infantil-chillan`, `/glosario/dislalia` y `/glosario/dislexia`. No se inventaron edades
- **Article:** `dateModified` 2026-10-30. `datePublished` sigue 2026-10-23

#### 2. `/recursos/primera-evaluacion-fonoaudiologica-infantil`
**Métricas GSC:** 168 imp / 0 clics / pos 7,8 (62 imp en 7 días, pos 7,1). Única query visible: «evaluacion fonoaudiologica», 7 imp, pos 26,6. Último cambio: 2026-10-20 (`53550ae`, Lote 14).

- **Title (57 → 48):** «Primera evaluación: qué esperar y cómo preparar a tu hijo» → «Evaluación fonoaudiológica: qué pasa, qué llevar»
- **Description (142 → 147):** qué pasa en la primera visita, qué llevar, qué preguntar y el informe. Unos 60 minutos, presencial en Chillán. Esos 60 minutos ya estaban en la página
- **H1:** se mantiene «Primera evaluación fonoaudiológica: qué esperar y cómo preparar a tu hijo»
- **Respuesta rápida:** abre con «evaluación fonoaudiológica infantil». Entrevista, juego y pruebas, 60 minutos, informes previos y preguntas, informe después. Sin un plazo nuevo
- **Enlace:** «qué preguntar en la primera visita» hacia `/preguntas/que-preguntar-en-la-primera-visita`. La página no se editó. «Evaluación fonoaudiológica en Chillán» (`/servicios/evaluacion-fonoaudiologica`) ya estaba: solo enlace
- **Article:** `dateModified` 2026-10-30. FAQPage: las 6 preguntas de siempre, el mismo texto visible

#### 3. Voz online (sin ciudades)

Enlace de cuerpo al hub «terapia de voz online» (`/voz-online/fonoaudiologa-de-voz-online`) donde faltaba en el texto. La hub no se editó. `dateModified` de schema: 2026-10-30.

##### `/voz-online/afonia-perdi-la-voz`
**Métricas GSC:** 16 imp / 0 clics / pos 8,2. Último cambio: 2026-10-21 (`ae6334f`, Lote 15).

- **Title (55 → 54):** «Me quedé sin voz (afonía): qué hacer y cuándo consultar» → «Afonía: me quedé sin voz, qué hacer y cuándo consultar»
- **Description (147 → 142):** afonía es quedarte sin voz. El otorrino mira las cuerdas; la terapia de voz online ayuda si vuelve por el uso
- **H1:** se mantiene «Me quedé sin voz (afonía): qué hacer y cuándo consultar»
- **Enlaces:** «ejercicios para la voz» y «terapia vocal para docentes». Evaluación, sesión y hub ya estaban. Respuesta rápida y FAQ se mantienen

##### `/voz-online/evaluacion-vocal-online`
**Métricas GSC:** 19 imp / 1 clic / pos 6,5. Último cambio: 2026-10-20 (`9437dfa`).

- **Title (52 → 49):** «Evaluación Vocal Online | Qué incluye el diagnóstico» → «Evaluación vocal online para adultos: qué incluye»
- **Description (146 → 140):** historia de tu voz, cómo suena, pruebas e informe con plan. Adultos, videollamada en todo Chile. GRBAS y los tiempos de fonación siguen en el cuerpo
- **H1:** se mantiene «¿Qué incluye la evaluación vocal online?»
- **Enlaces:** hub, afonía, ejercicios para la voz y terapia vocal para docentes. Sesión, fatiga, nódulos y voz ronca ya estaban
- **WebPage:** `dateModified` 2026-10-30. El dato de ASHA que ya estaba no se reescribió. FAQ de siempre

##### `/voz-online/ejercicios-para-la-voz`
**Métricas GSC:** 2 imp / 0 clics / pos 7,0. Último cambio: 2026-10-21 (`ae6334f`).

- **Title (53 → 51):** «Ejercicios para la voz: calentamiento y cuidado vocal» → «Ejercicios para la voz: calentamiento y plan online»
- **Description (151 → 146):** se indican después de la evaluación vocal. El calentamiento suave es parte del cuidado. Adultos, videollamada en Chile. Sale «sin prometer resultados»
- **H1, respuesta rápida y FAQ:** se mantienen. Hub, docentes, evaluación, sesión y afonía ya estaban enlazados
- **WebPage:** `dateModified` 2026-10-30

##### `/voz-online/como-es-la-sesion-de-voz-online`
**Métricas GSC:** 2 imp / 0 clics / pos 4,5. Último cambio: 2026-10-20 (`9437dfa`).

- **Title (43 → 48):** «Cómo es una sesión de terapia de voz online» → «Cómo es la sesión de voz online por videollamada»
- **Description (132 → 139):** videollamada para adultos en Chile. La primera videollamada es la evaluación; después se practica el plan. Sin una duración nueva
- **H1:** se mantiene «Cómo es una sesión de terapia de voz online»
- **Enlaces:** afonía y ejercicios para la voz. Hub, evaluación y docentes ya estaban
- **WebPage nuevo**, el mismo patrón que afonía: `datePublished` 2026-10-20, `dateModified` 2026-10-30. FAQ de siempre

##### `/voz-online/terapia-vocal-docentes-profesores`
**Métricas GSC:** 16 imp / 2 clics / pos 7,6. Último cambio: 2026-10-20 (`9437dfa`).

- **Title (42 → 47):** «Voz cansada en profesores | Terapia online» → «Terapia vocal para docentes y profesores online»
- **Description (138 → 143):** proyectar sin gritar, higiene y calentamiento antes de clases. Adultos, videollamada en Chile
- **H1:** se mantiene «Voz cansada en profesores: terapia vocal online»
- **Bajada:** sale el párrafo de «alerta roja» y «destruir tu herramienta». Entra el mismo texto que la FAQ «¿Qué es la terapia vocal para docentes y profesores?»: videollamada, adultos en todo Chile, proyección sin gritar, higiene y calentamiento, horario compatible con la jornada
- **Caja:** sale «cientos de profesores», la licencia y el cambio de profesión. Queda la hora por videollamada y que el plan sale de la evaluación vocal. El botón pasa a «Agendar terapia vocal por WhatsApp»
- **H2:** «El diagnóstico oculto tras el pizarrón» → «Qué se nota cuando la voz del profesor se cansa». «Profesores que hoy hacen clases sin miedo» → «Profesores que se atienden por videollamada». Las dos reseñas no se reescribieron
- **FAQ:** sale «¿Qué pasa si no trato la disfonía docente?» (edema de Reinke, licencias, cambiar de profesión). Entra «¿La terapia vocal para docentes reemplaza al otorrino?», visible en el FAQ. Las 6 y 8 horas y el 58% de la ASHA ya estaban: no se tocaron
- **Enlaces:** hub, evaluación vocal, ejercicios y afonía, junto a higiene, profesionales, fatiga y sesión
- **FAQPage:** `dateModified` 2026-10-30. El schema y el texto visible salen del mismo arreglo

#### 4. `/tratamientos/trastorno-fonologico-chillan`
**Métricas GSC:** 101 imp / 0 clics / pos 9,2. Último cambio: 2026-10-19 (`fe6acc6`, Lote 13). La ficha `/chillan/trastorno-fonologico` sigue en «señales».

- **Title (39 → 47):** «Trastorno fonológico en Chillán | Habla» → «Tratamiento del trastorno fonológico en Chillán»
- **Description (144 → 148):** terapia presencial de cómo organiza los sonidos. Distinto de la dislalia y de la página de señales. Sale «habla como bebé»
- **H1:** «Mi hijo no pronuncia bien: trastorno fonológico en Chillán» → «Tratamiento del trastorno fonológico en Chillán»
- **Cuerpo y FAQ:** se mantienen, incluida la distinción con la dislalia y el enlace a `/chillan/trastorno-fonologico`. Sin una prueba ni un plazo nuevo
- **MedicalWebPage:** `dateModified` 2026-10-30

#### 5. `/tratamientos/dislalia-infantil-chillan`
**Métricas GSC:** 39 imp / 0 clics / pos 29,9. Último cambio: 2026-10-17 (`6d8fe10`).

- **Title (43 → 58):** «Tratamiento de Dislalia Infantil en Chillán» → «Dislalia infantil en Chillán: tratamiento de pronunciación»
- **Description (111 → 149):** la r, la s y otros sonidos, con praxias y juego. Es la terapia, no la página de señales ni las guías
- **H1:** se mantiene «Tratamiento de dislalia infantil en Chillán». La respuesta rápida se mantiene
- **Enlaces:** «trastorno fonológico en Chillán» hacia el tratamiento y «dislexia y dislalia» hacia la comparación. Glosario, `/chillan/dislalia` y `/dislalia` ya estaban
- **Service:** `dateModified` 2026-10-30

#### 6. `/chillan/dislexia`
**Métricas GSC:** 50 imp / 0 clics / pos 17,9. «fonoaudiologia dislexia» 1 imp, pos 11. «fonoaudiologo chillan» 6 imp, pos 14,2, se deja en el pilar. Último cambio de `app/chillan/[slug]/page.tsx` y de `patologias.ts`: 2026-10-18 (`988009c`). Solo se tocaron las claves de dislexia en el template.

- **Title (36 → 48):** «Fonoaudiología y Dislexia en Chillán» → «Fonoaudiología y dislexia en Chillán: evaluación»
- **Description (135 → 152):** evaluación de la conciencia fonológica y del lenguaje oral. El diagnóstico formal usa evaluaciones especializadas. Esa frase ya estaba en la respuesta rápida
- **H1:** se mantiene «Fonoaudiología y Dislexia en Chillán» (`patologias.ts` no se editó)
- **Service:** `dateModified` 2026-10-30 solo en este slug. Los otros slugs siguen en su fecha
- El `lastmod` del sitemap de las demás fichas `/chillan/[slug]` se mueve con el `page.tsx` compartido. Su title, meta y fecha de schema no cambiaron

### Omitidas

- `/voz-online/fonoaudiologa-de-voz-online`. Copy el 2026-10-23 (`63df24f`, `cf6feb0`) y el 2026-10-24 (`c9d2441`, Lote 18). Solo enlaces desde las páginas de este lote
- Páginas de ciudad o país en `/voz-online/` (Antofagasta, Concepción, Viña del Mar, Santiago, Temuco, Miami, España y el resto). No se editaron
- `/ads/*` y `/sitelink/*`. No se editaron
- Hub `/comparaciones` y `/comparaciones/dislalia-vs-disartria` (2026-10-24). No eran objetivo y siguen congeladas
- Home, hitos, estimular en casa y el resto de Lotes 17–24. Fuera de este lote

### Métricas esperadas

Medir ~2026-11-13:
- CTR > 0 en «dislexia y dislalia», «dislalia y dislexia» y «diferencia entre dislexia y dislalia» en `/comparaciones/dislexia-vs-dislalia`
- «evaluacion fonoaudiologica» y la primera visita en `/recursos/primera-evaluacion-fonoaudiologica-infantil`. El servicio de evaluación no se editó
- CTR en afonía, evaluación vocal online, ejercicios para la voz, cómo es la sesión y terapia vocal para docentes. El hub de voz no se editó
- Tratamiento del trastorno fonológico y de la dislalia infantil en Chillán, distintos de `/chillan/trastorno-fonologico`, `/chillan/dislalia` y `/dislalia`
- «fonoaudiología dislexia» en `/chillan/dislexia`. «fonoaudiólogo chillán» se sigue midiendo en el pilar

### Técnico

- No se editó `app/sitemap.ts` ni `lib/seo-routes.ts`. Sin URLs nuevas.
- Canonical `https://www.katialafono.cl` + path, `index, follow`.
- FAQPage de dislexia vs dislalia: 6 preguntas; la H2 «¿Qué es la dislalia y qué es la dislexia?» es la primera y el texto es el del párrafo visible. En docentes, el FAQPage sale del mismo arreglo que `GeoFAQ` (`includeJsonLd={false}`).
- **Build:** `npm run build` pasó (Next.js 16.1.1, `NODE_OPTIONS=--max-old-space-size=4096`). 180 páginas estáticas, las mismas del Lote 24. Sin URLs nuevas.
- **Sitemap del build posterior al commit `0fd168a`:** 162 URLs (`<loc>`). Sin `/ads` ni `/sitelink`. Las 10 URLs con `page.tsx` propio editado quedan con `lastmod` `2026-10-30T12:14:29.000Z`. No se tocó `app/sitemap.ts`. `/voz-online/fonoaudiologa-de-voz-online` sigue en `2026-10-24T04:02:09.000Z`. Las demás fichas `/chillan/[slug]` comparten ese `page.tsx`, así que su `lastmod` también pasa a `2026-10-30T12:14:29.000Z`; su title, meta y `dateModified` de schema no cambiaron.

---

## 2026-10-29: SEO Lote 24 — pilar infantil, TEL, voz online, preguntas y letras al revés

### Contexto

**Datos GSC (90 días 2026-07-31 al 2026-10-28, sc-domain:katialafono.cl, pull 2026-10-29):**
- **96 clics**
- **8.022 impresiones**
- **Posición promedio: 8,0**

**Últimos 7 días (2026-10-22 al 2026-10-28):** 14 clics / 2.605 imp vs 7 días previos (2026-10-15 al 2026-10-21): 8 clics / 824 imp. Impresiones de los últimos 3 días: 540 / 510 / 486.

Elegibilidad: `git log --since=2026-10-22` en el archivo de cada URL. Sin páginas de otras ciudades, sin `/ads`, sin `/sitelink`. Sin precios, estadísticas, credenciales ni plazos nuevos. Español de Chile, tú. En voz online, el copy nuevo va en positivo. El hub `/voz-online/fonoaudiologa-de-voz-online` no se editó (enlace hacia él, sí). `app/preguntas/catalogo.ts` y `app/lectoescritura/articulos.ts` no se tocaron.

### Páginas optimizadas

Titles absolutos (`buildPageMetadata`; en letras al revés, `guiaMetadata` que llama a `buildPageMetadata`), ≤60. Descriptions entre 135 y 152.

#### 1. `/fonoaudiologa-ninos-chillan`
**Métricas GSC:** 90 días, 458 imp / 3 clics / pos 8,3. «fonoaudiólogo» 91 imp, pos 9,4. «fonoaudiologa» 45, pos 7,3. «fonoaudiologo» 28, pos 9,8. «fonoaudiología infantil» 24, pos 15,9 (la home tiene 39 en pos 25). «fonoaudióloga» 16, pos 7,2. «fonoaudiologia chillan» 7, pos 13,4. «fonoaudiólogo infantil» 5, pos 5,8. Último cambio: 2026-10-19 (`fe6acc6`, Lote 13).

- **Title (52 → 51):** «Fonoaudiología infantil en Chillán | Katia Domínguez» → «Fonoaudiólogo infantil en Chillán | Katia Domínguez»
- **Description (144 → 145):** fonoaudiología infantil en Chillán con fonoaudióloga para niños, evaluación de lenguaje y habla, informe y plan, presencial, +20 años
- **H1:** se mantiene «Fonoaudiología infantil en Chillán»
- **Bajada:** abre con «Fonoaudiólogo y fonoaudióloga infantil en Chillán». El resto (evaluación, terapia, informe) es el mismo
- **H2:** «¿Cuándo consultar a una fonoaudióloga por tu hijo?» → «¿Cuándo consultar a un fonoaudiólogo infantil?». «Tu fonoaudióloga en Chillán» → «Fonoaudióloga infantil en Chillán»
- **Bio:** «fonoaudióloga» → «fonoaudióloga infantil». Los +20 años ya estaban
- La home sigue con la marca genérica y la voz online. Esta URL no recupera ese marco
- FAQPage: las 9 preguntas de siempre, el mismo texto visible

#### 2. `/servicios/tel-trastorno-especifico-lenguaje`
**Métricas GSC:** 80 imp / 0 clics / pos 11,1. «el tel se cura» 27 imp, pos 9,5, mientras `/preguntas/el-tel-se-cura` rankea pos 4,9 con 31 imp. «tel diagnostico» 4 imp, pos 10,2. «tdl se cura» 13 imp va a la pregunta. Último cambio: 2026-10-17 (`6d8fe10`).

- **Title (52 → 42):** «¿El TEL Se Cura? Diagnóstico y Tratamiento | Chillán» → «TEL y TDL: evaluación y terapia en Chillán»
- **Description (114 → 140):** evaluación, diagnóstico y terapia del TEL en Chillán. También llamado TDL, trastorno del desarrollo del lenguaje. Informe y plan presencial
- **H1:** el mismo texto que el title. Sale «¿El TEL se cura?»
- **Respuesta rápida:** esta página es evaluación, diagnóstico y terapia. El ancla «¿el TEL se cura?» apunta a `/preguntas/el-tel-se-cura`. «tratamiento del TEL en Chillán» apunta al tratamiento local, que no se editó
- **FAQ:** se quitó «¿El TEL se cura con tratamiento?». Siguen qué es el TEL, duración, diagnóstico, inteligencia y diferencia con el retraso. El texto visible y el FAQPage salen del mismo arreglo. La frase de TDL que ya estaba en la respuesta visible de «qué es» ahora también está en el schema. Las duraciones de 1-3 años y 1-2 sesiones por semana no se reescribieron
- **Service:** el nombre pasa a «Evaluación y terapia del TEL y del TDL»

#### 3. Voz online (sin ciudades)

Último cambio de las seis: 2026-10-20 (`9437dfa`). Enlace de cuerpo a la hub «terapia de voz online» (`/voz-online/fonoaudiologa-de-voz-online`). La hub no se editó. `dateModified` de schema: 2026-10-29 donde ya existía.

##### `/voz-online/higiene-vocal-cuidado-voz`
**Métricas GSC:** 85 imp / 3 clics / pos 7,7.

- **Title (42 → 42):** «Higiene vocal: cómo cuidar la voz cada día» → «Higiene vocal: cómo cuidar tu voz cada día»
- **Description (127 → 145):** hidratación, descanso y un uso más suave; si ya hay molestia, terapia de voz online en Chile
- **Enlace:** «voz ronca» y «terapia de voz online». H1, respuesta rápida y FAQ se mantienen

##### `/voz-online/nodulos-vocales-tratamiento-online`
**Métricas GSC:** 35 imp / 0 clics / pos 7,8.

- **Title (40 → 46):** «Nódulos en las cuerdas vocales | Terapia» → «Nódulos en las cuerdas vocales: terapia online»
- **Description (126 → 144):** terapia online junto al plan del otorrino, técnica e higiene vocal, videollamada, adultos en Chile
- **Enlace:** «rehabilitación de la voz en profesionales» y «terapia de voz online». H1 y FAQ se mantienen

##### `/voz-online/fatiga-vocal-tratamiento-online`
**Métricas GSC:** 33 imp / 0 clics / pos 8,6.

- **Title (41 → 42):** «Voz cansada: ¿por qué se me cansa la voz?» → «Fatiga vocal: ¿por qué se me cansa la voz?»
- **Description (127 → 135):** por qué se te cansa la voz y fatiga vocal online: respiración, técnica y proyección
- **H1:** se mantiene «Voz cansada: ¿por qué se me cansa la voz?»
- **Enlace:** «voz ronca» y «terapia de voz online»

##### `/voz-online/polipos-en-las-cuerdas-vocales`
**Métricas GSC:** 15 imp / 0 clics / pos 23,3. «polipos cuerdas vocales» pos 42,2. «polipo cuerda vocal» pos 40.

- **Title (40 → 46):** «Pólipos en las cuerdas vocales | Terapia» → «Pólipos en las cuerdas vocales: terapia online»
- **Description (131 → 144):** pólipos en las cuerdas vocales y pólipo en la cuerda vocal; terapia de voz online que acompaña al otorrino
- **H1:** se mantiene «Pólipos en las cuerdas vocales: terapia de apoyo»
- **H2 y FAQ nuevas,** el mismo texto: «¿Qué es un pólipo en la cuerda vocal?». Lo confirma el otorrino; la terapia acompaña con higiene y técnica, por videollamada, adultos en todo Chile
- **FAQ:** sale «¿La terapia de voz online cura un pólipo?» y su descargo. «¿Puedo empezar la terapia sin ver al otorrino?» queda en positivo: el otorrino mira las cuerdas; en la videollamada se escucha el uso de la voz
- **Cuerpo:** la cirugía se coordina con la indicación del otorrino. La nasofibrolaringoscopía la hace él. Enlace a «fatiga vocal» y «terapia de voz online»
- **Service:** la description acompaña el title nuevo

##### `/voz-online/rehabilitacion-vocal-profesionales-voz`
**Métricas GSC:** 25 imp / 1 clic / pos 11,9. «rehabilitacion de la voz en profesionales» pos 28.

- **Title (43 → 48):** «Cantantes y locutores: terapia vocal online» → «Rehabilitación de la voz en profesionales online»
- **Description (131 → 135):** rehabilitación de la voz en profesionales: cantantes, locutores, actores y profesores, terapia vocal online
- **H1:** el mismo tema que el title, «Rehabilitación de la voz en profesionales»
- **Respuesta rápida:** abre con esa frase. Cantantes, locutores, actores y profesores; impostar la voz sigue definido como en la página
- **Service:** nombre «Rehabilitación de la voz en profesionales»
- **Enlace:** «pólipos en las cuerdas vocales» y «terapia de voz online». Las FAQ de siempre se mantienen, incluida la de 6 semanas que ya estaba

##### `/voz-online/voz-ronca-causas-tratamiento`
**Métricas GSC:** 18 imp / 0 clics / pos 9,6.

- **Title (41 → 47):** «Ronquera persistente: por qué y qué hacer» → «Voz ronca: causas y tratamiento online en Chile»
- **Description (132 → 135):** voz ronca o ronquera que no se va, causas y qué hacer si dura más de 2 semanas
- **H1:** se mantiene «Ronquera persistente: ¿por qué tengo la voz ronca?»
- **Enlace:** «rehabilitación de la voz en profesionales» y «terapia de voz online». El ancla de pólipos pasa de «no reemplaza ese examen» a «acompaña ese examen»

#### 4. Preguntas (solo title y meta)

El H1 usa la misma constante que el title. Cuerpo y FAQ intactos. `catalogo.ts` no se editó (2026-10-25, `efbe17a`). Último cambio de cada `page.tsx`: 2026-10-16 (`ab22710`).

##### `/preguntas/cuanto-dura-una-terapia-de-lenguaje`
**Métricas GSC:** 47 imp / 0 clics / pos 8,6.

- **Title (37 → 46):** «¿Cuánto dura una terapia de lenguaje?» → «¿Cuánto dura una terapia de lenguaje infantil?»
- **Description (139 → 142):** no hay un plazo igual; el tiempo se propone después de la evaluación. Sin un número nuevo
- La tarjeta del hub `/preguntas` sigue con la pregunta anterior

##### `/preguntas/necesito-orden-medica-para-fonoaudiologo`
**Métricas GSC:** 43 imp / 0 clics / pos 5,2.

- **Title (41 → 48):** «¿Necesito orden para ir al fonoaudiólogo?» → «¿Necesito orden médica para ir al fonoaudiólogo?»
- **Description (142 → 145):** no hace falta orden médica en consulta particular en Chillán; el informe, si el colegio lo pide, se elabora tras la evaluación
- La tarjeta del hub ya decía esta pregunta. No se tocó

##### `/preguntas/es-normal-no-pronunciar-la-r-a-los-4`
**Métricas GSC:** 33 imp / 0 clics / pos 6,9. «mi hija no puede pronunciar la r» pos 22.

- **Title (51 → 47):** «¿Es normal que mi hijo de 4 años no pronuncie la R?» → «¿Mi hija no puede pronunciar la R a los 4 años?»
- **Description (140 → 152):** «¿es normal a los 4 años?», erre fuerte hacia los 5 o 6 si es el único sonido, evaluar si fallan varios. Esa edad ya estaba en la página
- La tarjeta del hub sigue con la pregunta del hijo

#### 5. `/lectoescritura/escribe-letras-al-reves`
**Métricas GSC:** 30 imp / 0 clics / pos 9,9, todas en los últimos 7 días. «leer al reves» pos 8. Último cambio del `page.tsx`: 2026-10-17 (`6d8fe10`). `articulos.ts` se editó el 2026-10-24 por otras guías: no se tocó, y la ficha de esta URL no cambió en ese commit.

- **Title (37 → 41):** «Escribe letras al revés: cuándo mirar» → «Escribe letras al revés o invierte letras»
- **Description (138 → 140):** escribe letras al revés o invierte letras al empezar; mira también qué pasa cuando lee. Evaluación en Chillán
- **H1:** se mantiene «Escribe letras al revés». Cuerpo y FAQ intactos. El FAQPage sigue con las tres preguntas de siempre

### Omitida

- `/tratamientos/tel-trastorno-especifico-lenguaje-chillan` (106 imp / 0 clics / pos 12,6; «tel» 19 imp, pos 19,4; «tel diagnostico» 2 imp, pos 8,5). El copy sí cambió después del corte: el 2026-10-24 (`c9d2441`, Lote 18) se agregó el enlace a «escuela de lenguaje o fonoaudióloga». No se tocó title, meta, H1 ni cuerpo. Desde el servicio de TEL se enlaza con el ancla «tratamiento del TEL en Chillán»

### Métricas esperadas

Medir ~2026-11-12:
- CTR de «fonoaudiología infantil» y «fonoaudiólogo infantil» en `/fonoaudiologa-ninos-chillan`. «fonoaudiologa» / «fonoaudiologia» sin «infantil» se siguen midiendo en la home
- «el tel se cura» y «tdl se cura» en `/preguntas/el-tel-se-cura`. «tel diagnostico» y TEL/TDL en `/servicios/tel-trastorno-especifico-lenguaje`. «tratamiento del TEL en Chillán» sigue en la URL de tratamiento, que no se editó
- CTR > 0 en higiene vocal, nódulos, fatiga, pólipos («polipos cuerdas vocales», «polipo cuerda vocal»), rehabilitación de la voz en profesionales y voz ronca
- CTR > 0 en las tres preguntas (duración, orden médica, la R a los 4 / «mi hija no puede pronunciar la r») y en «escribe letras al revés» / «invierte letras»

### Técnico

- No se editó `app/sitemap.ts` ni `lib/seo-routes.ts`. Sin URLs nuevas.
- Canonical `https://www.katialafono.cl` + path, `index, follow`.
- FAQPage del pilar: 9 preguntas, el mismo texto visible. En el servicio de TEL, 5 preguntas, el mismo arreglo en la página y en el schema; salió la de «¿se cura?». En pólipos, el H2 «¿Qué es un pólipo en la cuerda vocal?» es la primera entrada del FAQPage de `GeoFAQ`.
- **Build:** `npm run build` pasó (Next.js 16.1.1, `NODE_OPTIONS=--max-old-space-size=4096`). 180 páginas estáticas, las mismas del Lote 23. Sin URLs nuevas.
- **Sitemap del build posterior al commit `a47025c`:** 162 URLs (`<loc>`). Sin `/ads` ni `/sitelink`. Las 12 URLs editadas quedan con `lastmod` `2026-10-29T12:14:25.000Z`. No se tocó `app/sitemap.ts`. `/tratamientos/tel-trastorno-especifico-lenguaje-chillan` sigue en `2026-10-24T04:02:09.000Z` y `/voz-online/fonoaudiologa-de-voz-online` también: no se editaron.

---

## 2026-10-28: SEO Lote 23 — hitos, terapia en casa, home, qué hace el fonoaudiólogo y hablar como bebé

### Contexto

**Datos GSC (90 días 2026-07-30 al 2026-10-27, sc-domain:katialafono.cl):**
- **91 clics**
- **7.594 impresiones**
- **Posición promedio: 8,0**

**Últimos 7 días (2026-10-21 al 2026-10-27):** 12 clics / 2.297 imp vs 7 días previos: 8 clics / 778 imp. Impresiones diarias: 540 el 2026-10-26 y 505 el 2026-10-27.

Elegibilidad: title, meta o copy de cada URL editado el 2026-10-20 o antes (`git log`). Sin páginas de otras ciudades, sin `/ads`, sin `/sitelink`. Sin precios, estadísticas, credenciales ni promesas nuevas. Las edades de hitos son las ya publicadas (primeras palabras entre los 11 y 14 meses; unas 50 palabras y frases de dos a los 2 años; oraciones que extraños entienden en gran parte a los 3; más claridad hacia los 4 y 5; /r/ fuerte hacia los 5 o 6). «Estimulación del lenguaje» sigue en el servicio de Chillán: esta guía de casa no lo recupera.

### Páginas optimizadas

Titles absolutos (`buildPageMetadata`; en «habla como bebé», `guiaMetadata` que llama a `buildPageMetadata`), ≤60. Descriptions entre 144 y 155.

#### 1. `/recursos/hitos-del-lenguaje-por-edad`
**Métricas GSC:** 28 días, 871 imp / 1 clic / pos 8,6. «a que edad hablan los niños» 293 imp, pos 9,7, 0 clics. También «hitos del lenguaje por edad», «a qué edad los niños hablan bien» y «a qué edad hablan los bebés». Último cambio: 2026-10-19 (`fe6acc6`, Lote 13).

- **Title (57 → 48):** «¿A qué edad hablan los niños? Hitos del lenguaje por edad» → «¿A qué edad hablan los niños? Hitos, 11-14 meses»
- **Description (117 → 145):** de la tabla y las señales a hitos del lenguaje por edad, bebés que balbucean antes y hablar bien más claro hacia los 3 y 4 años
- **H1:** se mantiene «¿A qué edad hablan los niños?»
- **Respuesta rápida:** el mismo párrafo de siempre (11–14 meses, ~50 palabras y frases de dos a los 2, oraciones a los 3, más claridad a los 4 y 5) ahora es también la primera pregunta del FAQPage
- **H2 nuevas, arriba de la tabla,** con el mismo texto que el FAQ: «¿A qué edad hablan los bebés?» y «¿A qué edad los niños hablan bien?». La H2 vieja «¿A qué edad los niños hablan bien (con fluidez)?» se quitó para no repetir otra redacción
- **FAQ:** la pregunta de «hablan bien» pasa a «¿A qué edad los niños hablan bien?». La de bebés se mantiene. El texto visible y el FAQPage son el mismo
- **Enlaces:** «a qué edad empieza a hablar un bebé» hacia `/lenguaje-infantil/a-que-edad-empieza-a-hablar-un-bebe` y «a qué edad se le entiende lo que dice» hacia `/preguntas/a-que-edad-se-le-entiende`
- **Article / WebPage:** `dateModified` 2026-10-28

#### 2. `/recursos/estimular-lenguaje-en-casa`
**Métricas GSC:** 379 imp, pos 13,8, 6 clics. «cómo empezar la terapia de lenguaje en casa» 30 imp, pos 15. «cómo hacer terapia de lenguaje en casa» 27 imp, pos 10–14. «terapia de lenguaje en casa». Último cambio: 2026-10-20 (`53550ae`, Lote 14).

- **Title (53 → 43):** «Terapia de lenguaje en casa: cómo empezar con tu hijo» → «Cómo empezar la terapia de lenguaje en casa»
- **Description (138 → 144):** cómo empezar y cómo hacer (modela, expande, no interrogues) y que complementa la evaluación en Chillán y no la reemplaza
- **H1:** el mismo texto que el title
- **Respuesta rápida:** se agrega que esa práctica complementa la evaluación y la terapia y no las reemplaza, con enlace a `/servicios/evaluacion-fonoaudiologica` y a `/servicios/terapia-lenguaje-infantil`. El mismo cierre está en el cuerpo de «¿Cómo empezar la terapia de lenguaje en casa?» y en esa FAQ
- **H2:** «¿Cómo hacer terapia de lenguaje en casa paso a paso?» → «¿Cómo hacer terapia de lenguaje en casa?». Los cinco pasos que ya estaban pasan a lista numerada
- **No se recuperó** «estimulación del lenguaje». El enlace al servicio de Chillán se queda. El cierre deja de decir «¿Estimulas en casa…?»
- **Article:** `dateModified` 2026-10-28

#### 3. `/` (home)
**Métricas GSC:** «fonoaudiologa» 193 imp, pos 3,5, 1 clic; «fonoaudiologia» 159 imp, pos 3,9, 3 clics; «fonoaudiólogo» 71 imp, pos 3,8, 0 clics; «fonoaudióloga» 31 imp. Meta anterior: 2026-10-19 (`fe6acc6`). El cuerpo de voz online es del 2026-10-20 (`9437dfa`), antes del corte.

- **Title (51 → 45):** «Fonoaudióloga infantil en Chillán | Katia Domínguez» → «Fonoaudióloga en Chillán y voz online | Katia»
- **Description (132 → 154):** fonoaudióloga y fonoaudiólogo en Chillán, fonoaudiología infantil, evaluación y terapia para niños, voz online para adultos en todo Chile, más de 20 años
- **H1:** se mantiene «Fonoaudióloga infantil en Chillán»
- **Subtítulo:** «Terapia de lenguaje, habla y evaluación con informe» → «Fonoaudiología en Chillán y voz online para adultos». El párrafo del hero y la tarjeta de voz online no cambian de destino
- **Enlace:** «qué hace un fonoaudiólogo infantil» hacia `/preguntas/que-hace-un-fonoaudiologo-infantil`
- Sin claims nuevos. Los +20 años ya estaban en la meta y en el cuerpo

#### 4. `/preguntas/que-hace-un-fonoaudiologo-infantil`
**Métricas GSC:** 50 imp / 0 clics / pos 10,8. «fonoaudiólogo infantil» 12 imp, pos 9,8. También «que hace un/una fonoaudiólogo(a) infantil» y «que es una fonoaudióloga infantil». Último cambio del `page.tsx`: 2026-10-16 (`ab22710`). `catalogo.ts` no se tocó (editado el 2026-10-25).

- **Title y H1 (36 → 45):** «¿Qué hace un fonoaudiólogo infantil?» → «¿Qué es y qué hace un fonoaudiólogo infantil?»
- **Description (141 → 155):** fonoaudiólogo infantil que evalúa comprensión, habla y pronunciación, y qué es una fonoaudióloga infantil en Chillán (primera hora, evaluación e informe)
- **Respuesta bajo el H1:** definición corta. Una fonoaudióloga infantil hace ese mismo trabajo. Presencial en Chillán; la primera hora es evaluación con informe y, si hace falta, plan de terapia. La lectoescritura sigue en el cuerpo
- **H2 y FAQ** «¿Qué es una fonoaudióloga infantil?»: el mismo párrafo visible y en el FAQPage de `GeoFAQ`. La pregunta del H1 sigue siendo la primera entrada
- **Enlace:** el ancla a la guía de casa pasa de «estimulación del lenguaje en casa» a «terapia de lenguaje en casa». No se devolvió el término cedido al servicio
- La tarjeta del hub `/preguntas` sigue diciendo «¿Qué hace un fonoaudiólogo infantil?» porque `catalogo.ts` no se editó

#### 5. `/lenguaje-infantil/habla-como-bebe`
**Métricas GSC:** 78 imp / 0 clics / pos 7,8. «hablar como bebé» y «por qué un niño de 7 años habla como bebé». Último cambio: 2026-10-17 (`6d8fe10`). Solo title y meta. El H1 sigue «Mi hijo habla como bebé». No se inventa una causa ni un plazo para los 7 años.

- **Title (37 → 43):** «Mi hijo habla como bebé: qué observar» → «¿Por qué un niño habla como bebé? Qué mirar»
- **Description (137 → 149):** hablar como bebé no es un diagnóstico (palabras cortadas, pocas frases o un habla que solo entienden en casa); qué anotar y cuándo evaluar en Chillán
- Cuerpo, FAQ y H1 intactos. El FAQPage sigue con las tres preguntas de siempre

### Omitida

- `/voz-online/fonoaudiologa-de-voz-online` (333 imp / 13 clics / pos 8,3; «fonoaudiólogo especialista en voz» 21 imp, pos 9,4). El title es del 2026-10-20 (`9437dfa`), pero el copy sí se editó después del corte: el párrafo de países el 2026-10-23 (`63df24f`) y otra vez el 2026-10-24 (`c9d2441`, enlace a Miami). Entre el 2026-10-21 y el 2026-10-24 también se agregaron tarjetas. Google todavía no tiene ~7 días sobre ese copy. No se tocó title, meta, H1 ni H2.

### Métricas esperadas

Medir ~2026-11-11 al 2026-11-18:
- CTR > 0 en `/recursos/hitos-del-lenguaje-por-edad` para «a que edad hablan los niños». «A qué edad los niños hablan bien» y «a qué edad hablan los bebés» se leen en esa URL; las primeras palabras del bebé siguen en `/lenguaje-infantil/a-que-edad-empieza-a-hablar-un-bebe`
- «Cómo empezar» y «cómo hacer terapia de lenguaje en casa» en `/recursos/estimular-lenguaje-en-casa`, con posición bajo 10. «Estimulación del lenguaje» se sigue midiendo en el servicio de Chillán
- CTR de «fonoaudiologa», «fonoaudiologia» y «fonoaudiólogo» en la home, con el snippet de Chillán y voz online
- CTR > 0 en `/preguntas/que-hace-un-fonoaudiologo-infantil` para «fonoaudiólogo infantil» y «qué es una fonoaudióloga infantil»
- CTR > 0 en `/lenguaje-infantil/habla-como-bebe` para «hablar como bebé», sin una respuesta inventada para los 7 años
- El hub de voz online se puede retocar cuando cumplan 7 días desde el 2026-10-24 (desde el 2026-10-31)

### Técnico

- No se editó `app/sitemap.ts` ni `lib/seo-routes.ts`. Sin URLs nuevas.
- Canonical `https://www.katialafono.cl` + path, `index, follow`.
- FAQPage de hitos: 11 preguntas, el mismo texto visible. En la guía de casa, la respuesta de «¿Cómo empezar…?» es el mismo párrafo del H2. En la pregunta del fonoaudiólogo, `GeoFAQ` repite el H1 y «¿Qué es una fonoaudióloga infantil?».
- **Build:** `npm run build` pasó (Next.js 16.1.1). El typecheck con el heap por defecto se quedó sin memoria; con `NODE_OPTIONS=--max-old-space-size=4096` compiló, tipó y generó las páginas. 180 páginas estáticas, las mismas del Lote 22. Sin URLs nuevas.
- **Sitemap del build posterior al commit `5cd1d4d`:** 162 URLs (`<loc>`). Sin `/ads` ni `/sitelink`. `/`, `/recursos/hitos-del-lenguaje-por-edad`, `/recursos/estimular-lenguaje-en-casa`, `/preguntas/que-hace-un-fonoaudiologo-infantil` y `/lenguaje-infantil/habla-como-bebe` quedan con `lastmod` `2026-10-28T12:22:04.000Z`. `/voz-online/fonoaudiologa-de-voz-online` sigue en `2026-10-24T04:02:09.000Z`: no se editó. No se tocó `app/sitemap.ts`.

---

## 2026-10-27: SEO Lote 22 — CTR de la ese y del orden de las palabras, y cuándo consultar por edad

### Contexto

**Datos GSC (90 días 2026-07-29 al 2026-10-26, sc-domain:katialafono.cl, dataState=all, pull 2026-10-27):**
- **90 clics**
- **7.122 impresiones**
- **Posición promedio: 8,1**

**Últimos 7 días (2026-10-20 al 2026-10-26):** 10 clics / 1.928 imp vs 7 días previos: 9 clics / 727 imp. El 2026-10-26 hubo 521 impresiones (récord del periodo).

Home `/` sigue congelada. No se tocó `/fonoaudiologa-ninos-chillan`, `/servicios/evaluacion-fonoaudiologica` (solo enlaces hacia esa URL), `/recursos/*`, `/voz-online/*`, `/comparaciones/*`, `/lectoescritura/*` ni las URLs de los Lotes 14–21. `app/preguntas/catalogo.ts` se editó el 2026-10-25: no se tocó. Sin páginas de otras ciudades, sin `/ads`, sin `/sitelink`. Sin precios, estadísticas, credenciales ni promesas nuevas. Las edades son las ya publicadas en hitos (18 meses sin palabras con significado; cerca de 50 palabras o más y frases de dos a los 2 años; oraciones que extraños entienden en gran parte alrededor de los 3; a los 4, claridad persistente o habla poco inteligible; erre fuerte hacia los 5 o 6).

Elegibilidad: `git log --since=2026-10-20` vacío en cada archivo editado. Último cambio de las dos guías de dislalia y del hub: 2026-10-17 (`6d8fe10`). La pregunta de cuándo consultar: 2026-10-16 (`ab22710`).

### Páginas optimizadas

Titles absolutos (`buildPageMetadata` / `guiaMetadata`), ≤60. Descriptions entre 120 y 155. H1 de las dos guías de dislalia se mantiene.

#### 1. `/dislalia/no-pronuncia-la-s`
**Métricas GSC:** 21 imp en los últimos 7 días, pos 8,0, 0 clics. Último cambio: 2026-10-17 (`6d8fe10`, ronda 2).

- **Title (36 → 57):** «Mi hijo no pronuncia la S: qué mirar» → «Mi hijo no pronuncia la S: ¿es normal y cuándo consultar?»
- **Description (115 → 148):** de la ese que se cae a mirar si es el único sonido, si se le entiende, y que no hay una edad única para la ese
- **H1:** se mantiene «Mi hijo no pronuncia la S»
- **Respuesta rápida** (3 frases, bajo el H1): no hay una edad propia de la ese; hacia los 4 años la mayoría de los sonidos suele estar más consolidada; la erre fuerte hacia los 5 o 6 no se copia a la ese; si hay más sonidos o cuesta entenderlo, conviene evaluar
- **FAQ nuevas** (mismo texto visible y en FAQPage): «¿Es normal que mi hijo no pronuncie la S?» y «¿Cuándo consultar si no dice la S?». Las tres FAQ anteriores siguen
- **Enlaces:** el ancla al tratamiento pasa a «tratamiento de la dislalia en Chillán». Se agrega en el cuerpo «evaluación fonoaudiológica» hacia `/servicios/evaluacion-fonoaudiologica`
- **Article:** JSON-LD local, `datePublished` 2026-10-17, `dateModified` 2026-10-27. No se cambió el helper compartido de `guia-ui.tsx` (otras guías siguen en 2026-10-17)

#### 2. `/dislalia/cambia-sonidos-al-hablar`
**Métricas GSC:** 19 imp, pos 9,3, 0 clics. Query vista: «cambiar el orden de las palabras al hablar». Último cambio: 2026-10-17 (`6d8fe10`).

- **Title (40 → 51):** «Cambia los sonidos al hablar: qué anotar» → «Cambia sonidos o el orden de las palabras al hablar»
- **Description (132 → 138):** «tasa» por casa no es lo mismo que cambiar el orden de las palabras al hablar; qué anotar y cuándo evaluar en Chillán
- **H1:** se mantiene «Cambia los sonidos al hablar»
- **Respuesta rápida** (3 frases, bajo el H1): un sonido cambiado y el orden de las palabras son escenas distintas; anotar el ejemplo; si se repite o no se le entiende, conviene evaluar
- **FAQ nuevas** (mismo texto visible y en FAQPage): «¿Cambiar el orden de las palabras al hablar es cambiar sonidos?» y «¿Qué anoto si cambia el orden de la frase?». Las tres FAQ anteriores siguen. El orden de las palabras no recibe un plazo de edad nuevo
- **Enlaces:** «evaluación fonoaudiológica» y, para el caso distinto de palabras que no se juntan, «dice palabras, pero no arma frases». El ancla de dislalia pasa a «tratamiento de la dislalia en Chillán»
- **Article:** igual que la ese, `dateModified` 2026-10-27 solo en esta página

#### 3. `/preguntas/cuando-llevar-a-mi-hijo-al-fonoaudiologo`
**Métricas GSC:** 14 imp, pos 26. Último cambio del `page.tsx`: 2026-10-16 (`ab22710`). `catalogo.ts` no se editó (2026-10-25).

- **Title (42):** se mantiene «¿Cuándo llevar a mi hijo al fonoaudiólogo?». El H1 es el mismo texto
- **Description (131 → 144):** señales por edad (18 meses sin palabras con significado, a los 2 sin frases de dos, a los 4 si cuesta entenderlo) y evaluación en Chillán
- **Respuesta rápida:** la respuesta bajo el H1 ahora nombra esas tres señales, ya publicadas en hitos, y mantiene que una sola duda menor con avance no es la misma situación y que en consulta particular no hace falta orden médica. El mismo texto es la primera pregunta del FAQPage
- **Cuerpo:** sección «Señales por edad» con 18 meses, 2 años (alrededor de 50 palabras o más y frases de dos), 3 años (oraciones que extraños entienden en gran parte) y 4 años (claridad persistente o habla poco inteligible; erre fuerte hacia los 5 o 6)
- **Enlaces:** el ancla al pilar pasa a «fonoaudiología infantil en Chillán». Se agrega «evaluación fonoaudiológica». `/recursos/hitos-del-lenguaje-por-edad` ya estaba enlazado y se mantiene en esa sección

#### 4. Ancla «evaluación fonoaudiológica» → `/servicios/evaluacion-fonoaudiologica`

La query «evaluacion fonoaudiologica» (44 imp, pos 19,9) cae en esa URL. Un enlace contextual por página, con el ancla exacta, además de los de los puntos 1 a 3. No se cambió title, meta ni H1.

- `/dislalia/lo-entienden-en-casa-no-afuera` (2026-10-17, `6d8fe10`): frase cuando afuera no lo siguen
- `/tartamudez/que-hacer-cuando-se-traba` (2026-10-17, `6d8fe10`): la frase que ya decía que la evaluación decide el trabajo ahora enlaza el servicio
- `/preguntas/hay-que-esperar-a-los-4-anos` (2026-10-17, `6d8fe10`): la primera hora, si ya no se va a esperar

### Hub

`/dislalia` es elegible (2026-10-17, `6d8fe10`) y ya enlaza `/dislalia/no-pronuncia-la-s` y `/dislalia/cambia-sonidos-al-hablar` en «Elige la guía», desde `DISLALIA_ARTICULOS`. No se editó el hub ni `articulos.ts`.

### Omitidas

- `app/preguntas/catalogo.ts`: editado el 2026-10-25 (`efbe17a`, Lote 20). La ficha de la pregunta no se reescribió
- Tartamudez congelada, no usada como origen del ancla: `app/tartamudez/articulos.ts` y `/tartamudez/hay-tartamudez-en-la-familia` y `/tartamudez/se-traba-al-leer-en-el-colegio` (2026-10-24), `/tartamudez/empezo-a-tartamudear-de-repente` (2026-10-23)
- Guías de Lote 21: `/guias-padres/de-los-gestos-a-las-palabras`, `/guias-padres/lectura-compartida-de-cuentos`, `/guias-padres/pantallas-y-lenguaje-infantil` (2026-10-26)
- Home, pilar, `/recursos/*`, `/voz-online/*`, `/comparaciones/*`, `/lectoescritura/*`, `/ads/*`, `/sitelink/*` y páginas de otras ciudades: no se editaron

### Métricas esperadas

Medir ~2026-11-10 al 2026-11-17:
- CTR > 0 en `/dislalia/no-pronuncia-la-s` y en `/dislalia/cambia-sonidos-al-hablar`. La query «cambiar el orden de las palabras al hablar» se lee en la segunda, separada de «tasa» por casa
- «¿Cuándo llevar a mi hijo al fonoaudiólogo?» con señales por edad en su URL
- «evaluacion fonoaudiologica» y «fonoaudiología infantil» se miden en `/servicios/evaluacion-fonoaudiologica` y en `/fonoaudiologa-ninos-chillan`. Esas dos páginas no se editaron

### Técnico

- No se editó `app/sitemap.ts` ni `lib/seo-routes.ts`. Sin URLs nuevas.
- Canonical `https://www.katialafono.cl` + path, `index, follow`. FAQPage de las dos guías de dislalia: 5 preguntas, el mismo texto visible. En la pregunta de cuándo consultar, la respuesta bajo el H1 es la primera entrada del FAQPage.
- **Build:** `npm run build` pasó (Next.js 16.1.1). 180 páginas estáticas, las mismas del Lote 21. Sin URLs nuevas. `npx tsc --noEmit` y `eslint` en los archivos editados pasaron.
- **Sitemap del build posterior al commit `9220b5f`:** 162 URLs (`<loc>`). Sin `/ads` ni `/sitelink`. `/dislalia/no-pronuncia-la-s`, `/dislalia/cambia-sonidos-al-hablar`, `/dislalia/lo-entienden-en-casa-no-afuera`, `/preguntas/cuando-llevar-a-mi-hijo-al-fonoaudiologo`, `/preguntas/hay-que-esperar-a-los-4-anos` y `/tartamudez/que-hacer-cuando-se-traba` quedan con `lastmod` `2026-10-27T12:13:22.000Z`. El hub `/dislalia` sigue en `2026-10-17T04:04:19.000Z`: no se editó. `/servicios/evaluacion-fonoaudiologica` sigue en `2026-10-17T04:04:19.000Z`, `/fonoaudiologa-ninos-chillan` en `2026-10-19T12:26:58.000Z` y `/recursos/hitos-del-lenguaje-por-edad` en `2026-10-19T12:26:58.000Z`: no se editaron. Home sigue en `2026-10-20T03:04:08.000Z`. No se tocó `app/sitemap.ts`.

---

## 2026-10-26: SEO Lote 21 — logopeda y logopedia, ancla de estimulación del lenguaje y hub de recursos

### Contexto

**Datos GSC (90 días 2026-07-28 al 2026-10-25, sc-domain:katialafono.cl, dataState=all, pull 2026-10-26):**
- **91 clics**
- **6.654 impresiones**
- **Posición promedio: 8,2**

**Últimos 7 días (2026-10-19 al 2026-10-25):** 9 clics / 1.529 imp vs 7 días previos (2026-10-12 al 2026-10-18): 9 clics / 638 imp. El 2026-10-25 hubo 327 impresiones (récord del periodo).

Home `/` sigue congelada (Lote 13, medir hasta ~2026-11-09). No se tocó `/fonoaudiologa-ninos-chillan`, el hub `/servicios`, `/recursos/*` salvo el hub `/recursos`, `/voz-online/*`, ni las URLs de los Lotes 17–20. Sin páginas de otras ciudades, sin `/ads`, sin `/sitelink`. Sin precios, estadísticas ni credenciales nuevas. La edad 0 a 3 años de la estimulación es la ya publicada en el servicio.

Elegibilidad: `git log --since=2026-10-19` vacío en cada archivo editado.

### Páginas optimizadas

Titles absolutos (`buildPageMetadata`), ≤60. Descriptions entre 120 y 155.

#### 1. `/glosario/logopeda`
**Métricas GSC:** 29 imp, 0 clics, pos 9,2. La home rankea «logopedia» (31 imp, pos 6,9, 0 clics) y «logopeda» (18 imp, pos 2,6, 0 clics). Último cambio: 2026-10-17 (`846e899`, Lote 11).

- **Title (41 → 38):** «¿Qué es un logopeda? | Logopedia infantil» → «Logopeda y logopedia: qué son en Chile»
- **Description (145 → 151):** de «nombres de España» a que logopeda y logopedia nombran, en España y otros países, al fonoaudiólogo y a la fonoaudiología de Chile, qué hace un logopeda infantil y cómo buscarlo
- **H1:** se mantiene «¿Qué es un logopeda?»
- **Respuesta rápida:** logopeda es la persona y logopedia la disciplina; en España y en algunos otros países así se llama al fonoaudiólogo y a la fonoaudiología de Chile; qué hace un logopeda infantil; en Chile se busca como fonoaudiólogo o fonoaudióloga
- **FAQ nuevas** (mismo texto visible y en FAQPage): «¿Logopedia y fonoaudiología son lo mismo?» y «¿Un logopeda atiende a niños y adultos?». Las dos FAQ viejas de definición ahora dicen «España y algunos otros países», sin listar países
- **Enlaces:** se mantiene fonoaudióloga infantil en Chillán. Se agrega en el cuerpo «terapia de voz online» hacia `/voz-online/fonoaudiologa-de-voz-online` (hub sin ciudad, solo voz de adultos) y la misma URL en «Para seguir». No se editó ninguna página de voz
- **Article `dateModified`:** 2026-10-26

#### 2. Ancla «estimulación del lenguaje» → `/servicios/estimulacion-temprana-del-lenguaje-chillan`

La query (68 imp, pos 32) sigue cayendo en `/recursos/estimular-lenguaje-en-casa`. Esa guía no se editó (Lote 14, 2026-10-20: cedió el término y se retargeteó a «terapia de lenguaje en casa»). Un enlace contextual por página, con el ancla exacta. La edad 0 a 3 años es la del servicio.

- `/lenguaje-infantil/nino-de-18-meses-no-habla` (último cambio 2026-10-17, `6d8fe10`): frase en «Dónde sigue la evaluación en Chillán»
- `/lenguaje-infantil/entiende-pero-no-habla` (2026-10-17, `6d8fe10`): frase al cierre, solo si tiene entre 0 y 3 años
- `/guias-padres/pantallas-y-lenguaje-infantil` (2026-10-16, `bfeb2b5`): el enlace al servicio ya estaba; el ancla pasa de «estimulación temprana del lenguaje» a «estimulación del lenguaje». El enlace «estimulación del lenguaje en casa» sigue yendo a la guía
- `/guias-padres/lectura-compartida-de-cuentos` (2026-10-16, `bfeb2b5`): frase nueva, solo de 0 a 3 años. «Estimulación del lenguaje en casa» sigue en la guía
- `/guias-padres/de-los-gestos-a-las-palabras` (2026-10-17, `6d8fe10`): frase nueva de la consulta presencial de 0 a 3 años, distinta de la guía de casa

No se cambió title, meta ni H1 de esas cinco.

#### 3. `/recursos`
**Métricas GSC:** 44 imp, pos 12,7. Último cambio del `page.tsx`: 2026-10-17 (`6d8fe10`). Eligible.

- **Title (57 → 49):** «Recursos y Guías Fonoaudiología Infantil | Padres Chillán» → «Guías para padres sobre lenguaje y habla infantil»
- **Description (127 → 151):** hitos, señales de alerta, qué puedes hacer en casa y cómo preparar la primera evaluación en Chillán
- **H1:** se mantiene «Recursos y guías para padres»
- **Enlaces:** `/guias-padres`, `/preguntas` y `/lenguaje-infantil` ya estaban en «Más guías por tema». No se duplicaron

### Omitidas

- `/recursos/estimular-lenguaje-en-casa`: editada el 2026-10-20 (`53550ae`, Lote 14). Fuera del corte. No se le devolvió «estimulación del lenguaje»
- `/recursos/hitos-del-lenguaje-por-edad` (2026-10-19), `/recursos/primera-evaluacion-fonoaudiologica-infantil` (2026-10-20) y `/recursos/senales-de-alerta-del-lenguaje-y-habla` (2026-10-24): fuera del corte. El hub `/recursos` sí era eligible y se retocó solo title y description
- `/glosario/tel` (2026-10-25) y `/glosario/dislalia` (2026-10-24): fuera del corte. No se usaron como origen del ancla
- `/lenguaje-infantil/a-los-3-anos-habla-poco` (2026-10-24) y `/lenguaje-infantil/a-que-edad-empieza-a-hablar-un-bebe` (2026-10-25): fuera del corte
- Home, pilar, `/servicios`, `/voz-online/*`, `/ads/*`, `/sitelink/*` y páginas de otras ciudades: no se editaron

### Métricas esperadas

Medir ~2026-11-09 al 2026-11-16:
- «logopeda» y «logopedia» en `/glosario/logopeda`, no en la home. CTR > 0 en esa URL
- «estimulación del lenguaje» en `/servicios/estimulacion-temprana-del-lenguaje-chillan`. La guía de casa se sigue midiendo por «terapia de lenguaje en casa»
- El hub `/recursos` se lee como guías para padres sobre lenguaje y habla infantil

### Técnico

- No se editó `app/sitemap.ts` ni `lib/seo-routes.ts`. Sin URLs nuevas.
- Canonical `https://www.katialafono.cl` + path, `index, follow`. FAQPage de `/glosario/logopeda`: 8 preguntas, el mismo texto visible.
- **Build:** `npm run build` pasó (Next.js 16.1.1). 180 páginas estáticas, las mismas del Lote 20. Sin URLs nuevas.
- **Sitemap del build posterior al commit `c5289a3`:** 162 URLs (`<loc>`). Sin `/ads` ni `/sitelink`. `/glosario/logopeda`, `/recursos`, `/lenguaje-infantil/nino-de-18-meses-no-habla`, `/lenguaje-infantil/entiende-pero-no-habla`, `/guias-padres/pantallas-y-lenguaje-infantil`, `/guias-padres/lectura-compartida-de-cuentos` y `/guias-padres/de-los-gestos-a-las-palabras` quedan con `lastmod` `2026-10-26T12:09:53.000Z`. `/recursos/estimular-lenguaje-en-casa` sigue en `2026-10-20T12:16:51.000Z` y `/voz-online/fonoaudiologa-de-voz-online` en `2026-10-24T04:02:09.000Z`: no se editaron. Home sigue en `2026-10-20T03:04:08.000Z`. No se tocó `app/sitemap.ts`.

---

## 2026-10-25: SEO Lote 20 — primeras palabras del bebé, diagnóstico del TEL y CTR corto

### Contexto

**Datos GSC (90 días 2026-07-27 al 2026-10-24, sc-domain:katialafono.cl, dataState=all, pull 2026-10-25):**
- **91 clics**
- **6.376 impresiones**
- **Posición promedio: 8,1**

**Últimos 7 días (2026-10-18 al 2026-10-24):** 9 clics / 1.253 imp vs 7 días previos (2026-10-11 al 2026-10-17): 11 clics / 646 imp. Impresiones diarias: 224 el 2026-10-23 y 258 el 2026-10-24.

Casi todo el sitio se editó entre el 2026-10-18 y el 2026-10-24. Este lote abre dos URLs nuevas (se indexan en ~12–24 h), un enlace de descubrimiento y un pase de title y meta solo en páginas cuyo último cambio de title, meta o cuerpo es del 2026-10-18 o anterior.

No se tocó home, el pilar, `/servicios`, hitos, `/recursos/*`, `/ads/*`, `/sitelink/*`, voz online, otras ciudades, ni el cuerpo de los Lotes 17, 18 y 19. En los hubs solo se agregó tarjeta (`articulos.ts` y `catalogo.ts`). No se reescribió `app/lenguaje-infantil/page.tsx` ni `app/preguntas/page.tsx`.

### Páginas nuevas

Entran solas al sitemap. Titles absolutos, todos ≤60. Descriptions entre 120 y 155. FAQPage con el mismo texto visible. Sin decretos, nombres de test, edades de corte, duraciones, precios ni estadísticas nuevas. Las edades del bebé son las ya publicadas en hitos.

1. `/lenguaje-infantil/a-que-edad-empieza-a-hablar-un-bebe` — title y H1 «¿A qué edad empieza a hablar un bebé?» (37). Meta 154. Ángulo: balbuceo, gestos y primeras palabras («mamá», «agua») entre los 11 y 14 meses; algunos a los 10 y otros a los 15; consultar si a los 18 meses no hay ninguna. No compite con hitos, que sigue con «a qué edad hablan los niños». Respuesta rápida: 50 palabras. 5 FAQ. Article + FAQPage + BreadcrumbList. Ancla «a qué edad hablan los niños» hacia hitos. También enlaza 18 meses, a los 3 años habla poco, retraso del lenguaje en Chillán y agendar. Tarjeta al inicio de `app/lenguaje-infantil/articulos.ts` (entra a `lib/seo-routes.ts` y al `hasPart` del hub).

2. `/preguntas/como-se-diagnostica-el-tel` — title y H1 «¿Cómo se diagnostica el TEL en niños?» (37). Meta 142. Quién evalúa (fonoaudióloga, entrevista, observación y pruebas de lenguaje), que el diagnóstico no sale de un comentario del colegio ni de una sola prueba, qué llevar si ya hay informes, y qué pasa después (terapia o informe para PIE / escuela de lenguaje, sin prometer cupo). Distinta de «¿el TEL se cura?», del servicio, del glosario y de TEL vs retraso. Chillán porque ahí atiende Katia. 5 FAQ además de la pregunta del H1 (FAQPage de `GeoFAQ`, mismo texto visible). Enlaces: esas cuatro páginas, evaluación, informe PIE, escuela de lenguaje o fonoaudióloga y agendar. Tarjeta en `catalogo.ts`.

### Enlace de descubrimiento

- `/tratamientos/retraso-del-lenguaje-chillan`: una frase nueva hacia la guía del bebé. No se cambió title, meta, H1 ni el resto del cuerpo. El párrafo que manda las edades a hitos se quedó igual. Último pase de esa URL: 2026-10-19 (Lote 13); por eso el cambio es solo el enlace.

### CTR (title y meta; H1 y cuerpo intactos)

Elegibles: último cambio de title, meta o cuerpo el 2026-10-18 o antes (`git log`).

#### 1. `/glosario/tel`
**Métricas GSC:** 50 imp, 0 clics, pos 8,4 (90 d). Último cambio de cuerpo: 2026-10-18 (`988009c`, Lote 12, un enlace). Title y meta de antes, del 2026-10-15.

- **Title (38 → 39):** «¿Qué es el TEL? Definición breve (TDL)» → «¿Qué es el TEL? No es solo hablar tarde»
- **Description (155 → 151):** de «definición breve» y «el tratamiento está en otra página» a la situación (no es solo hablar tarde), el 7 % ya publicado y la evaluación en Chillán
- **H1:** se mantiene «¿Qué es el TEL (TDL)?»

#### 2. `/sintomas/mi-hijo-no-habla-bien-chillan`
**Métricas GSC:** 28 imp, 0 clics, pos 6,1 (90 d). Último cambio: 2026-10-13 (`ebeb33d`, Lote 8).

- **Title (51 → 43):** «Mi hijo no habla bien: ¿Cuándo consultar? — Chillán» → «Mi hijo no habla bien: qué hacer en Chillán»
- **Description (141 → 148):** no se le entiende fuera de casa, habla como bebé o a los 2 años no junta dos palabras; señales por edad y evaluación en Chillán
- **H1:** se mantiene «Mi hijo no habla bien o no se le entiende: cuándo consultar en Chillán»

### Omitidas

- `/tratamientos/trastorno-fonologico-chillan` (115 imp, pos 8,4, 0 clics): el cuerpo y una FAQ se reescribieron el 2026-10-19 (`fe6acc6`, Lote 13). Fuera del corte.
- `/servicios/informe-fonoaudiologico-pie-chillan` (99 imp, pos 6,7, 2 clics): el 2026-10-24 (`c9d2441`, Lote 18) se agregaron enlaces a escuela de lenguaje y a PIE vs terapia. Fuera del corte.

### Métricas esperadas

Medir ~2026-11-08 al 2026-11-15:
- Indexar las 2 URLs nuevas. Las queries de bebé («a que edad empiezan a hablar los bebes» y cercanas) se miden en la guía nueva, no en el tratamiento de retraso. «A qué edad hablan los niños» se sigue midiendo en hitos.
- «tel diagnostico» y «cómo se diagnostica el TEL» en la pregunta nueva, sin quitarle «el tel se cura» a su página ni «qué es el TEL» al glosario.
- CTR > 0 en `/glosario/tel` y en `/sintomas/mi-hijo-no-habla-bien-chillan`.

### Técnico

- Rutas nuevas por `articulos.ts` y `catalogo.ts`, que ya alimentan `lib/seo-routes.ts`. No se editó `app/sitemap.ts`.
- Canonical `https://www.katialafono.cl` + path, `index, follow`, en las dos URLs nuevas y en las dos de CTR. FAQPage: 5 preguntas en la guía del bebé y 6 en el diagnóstico del TEL (la del H1 más 5), el mismo texto visible. Article y BreadcrumbList en la guía del bebé.
- **Build:** `npm run build` pasó (Next.js 16.1.1). 180 páginas estáticas (178 del Lote 19 más estas 2).
- **Sitemap del build posterior al commit `efbe17a`:** 162 URLs (`<loc>`). Sin `/ads` ni `/sitelink`. Las dos URLs nuevas, `/glosario/tel`, `/sintomas/mi-hijo-no-habla-bien-chillan` y `/tratamientos/retraso-del-lenguaje-chillan` quedan con `lastmod` `2026-10-25T12:13:51.000Z`. Los hubs `/lenguaje-infantil` y `/preguntas` siguen en `2026-10-17T04:04:19.000Z` y `2026-10-17T02:56:48.000Z`: no se editó su `page.tsx`; la tarjeta entra por `articulos.ts` y `catalogo.ts`. `/tratamientos/trastorno-fonologico-chillan` sigue en `2026-10-19T12:26:58.000Z` y `/servicios/informe-fonoaudiologico-pie-chillan` en `2026-10-24T04:02:09.000Z`: no se editaron.

---

## 2026-10-24: SEO Lote 19 — CTR en página 1 e intención de TEA y terapia de lenguaje

### Contexto

**Datos GSC (90 días 2026-07-26 al 2026-10-23, sc-domain:katialafono.cl, dataState=all, pull 2026-10-24):**
- **90 clics**
- **6.158 impresiones**
- **Posición promedio: 8,1**

**Últimos 7 días (2026-10-17 al 2026-10-23):** 9 clics / 1.005 imp vs 7 días previos (2026-10-10 al 2026-10-16): 9 clics / 597 imp. Desde el 2026-10-19 las impresiones diarias van de 150 a 223 (223 el 2026-10-23).

Lote chico. Solo páginas cuyo último pase de title y cuerpo es del 2026-10-16 o anterior. El commit del 2026-10-17 (`6d8fe10`, ronda 2) en lectoescritura, TEA y terapia de lenguaje cambió el retrato y, en dos de ellas, un enlace a un hub nuevo. No reescribió title ni cuerpo. Se siguió el alcance del brief.

No se tocó home, el pilar, `/servicios`, hitos, `/recursos/*`, `/ads/*`, `/sitelink/*`, voz online, otras ciudades, ni las URLs de los Lotes 17 y 18.

### Páginas optimizadas

Titles absolutos (`buildPageMetadata`), todos ≤60. Descriptions entre 120 y 155. Sin precios, cupos, estadísticas nuevas ni promesas. El 40 % de retraso de lenguaje en TEA ya estaba publicado y se mantuvo.

#### 1. `/sintomas/nino-no-entiende-instrucciones-chillan`
**Métricas GSC:** 47 imp, 0 clics, pos 6,1. Queries vistas: «para niños autistas», «tea no verbal». Último pase de contenido: 2026-10-13.

- **Title (40 → 47):** «Niño no entiende instrucciones | Chillán» → «No entiende instrucciones: qué hacer en Chillán»
- **Description (149 → 133):** de déficit de comprensión o atención a la situación concreta («ven» o dos pasos), comprensión del lenguaje y, a veces, TEA, sin diagnosticar, más qué hacer y evaluación en Chillán
- **H1:** se mantiene «¿Tu hijo no entiende instrucciones? Ayuda en Chillán»
- **Respuesta rápida:** una frase de que a veces se relaciona con TEA y que esta página no lo diagnostica
- **Enlaces nuevos:** `/servicios/tea-trastorno-espectro-autista` y `/chillan/tea-comunicacion`
- FAQPage sigue saliendo del mismo arreglo visible. No se agregaron preguntas

#### 2. `/servicios/dificultades-lectoescritura`
**Métricas GSC:** 44 imp, 0 clics, pos 6,6. Último pase de title: 2026-10-16.

- **Title (47 → 47):** «Mi hijo no aprende a leer ni escribir | Chillán» → «Lee lento o confunde letras | Evalúa en Chillán»
- **Description (147 → 142):** lee lento, confunde b/d o evita leer; qué evaluar (conciencia fonológica y comprensión) y evaluación en Chillán. La dislexia sigue en su página
- **H1:** se mantiene «Mi hijo no aprende a leer ni escribir»
- **Respuesta rápida:** la primera frase ahora dice que la evaluación en Chillán mira esas bases. El resto (rol de la página y diagnóstico formal en evaluaciones especializadas) no se reescribió
- **FAQPage:** se alineó al texto visible. Faltaban «¿Cuánto tiempo toma mejorar la lectura?» y «¿Qué relación tiene la lectura con el lenguaje oral?». No se reescribieron las respuestas (siguen los plazos que ya estaban)

#### 3. `/sintomas/hijo-no-arma-frases-chillan`
**Métricas GSC:** 31 imp, 0 clics, pos 6,4. Query «3 años y medio». Último pase de contenido: 2026-10-13.

- **Title (43 → 47):** «Mi hijo de 2 años no forma frases | Chillán» → «No arma frases a los 3 años | Evalúa en Chillán»
- **Description (146 → 141):** a los 3 años, oraciones de 3 o 4 palabras (hito ya publicado). Si a los 3, o con 3 años y medio, sigue en palabras sueltas, evaluación en Chillán
- **H1:** «Mi hijo de 2 años no forma frases: cuándo consultar en Chillán» → «No arma frases a los 2 o 3 años: cuándo consultar en Chillán». El H1 solo de 2 años no coincidía con la query que ya rankea
- **Edad:** «3 años y medio» no es un hito del sitio. El «y medio» publicado es 2 años y medio (conteo de palabras en hitos). Aquí nombra la edad del niño. La expectativa citada es la de los 3 años: oraciones de 3 o 4 palabras
- **Enlace nuevo:** `/lenguaje-infantil/a-los-3-anos-habla-poco`
- La FAQ de edad usa el mismo texto en la página y en el FAQPage

#### 4. `/servicios/tea-trastorno-espectro-autista`
**Métricas GSC:** 86 imp, 1 clic, pos 10,1. Último pase de title: 2026-10-15.

- **Title (45 → 43):** «Fonoaudiología para TEA en Chillán | Lenguaje» → «Fonoaudióloga TEA en Chillán | Comunicación»
- **Description (147 → 154):** comunicación en niños con autismo, lenguaje y pragmática, y que esta URL es el servicio. Agenda la evaluación
- **H1:** «Fonoaudiología para niños con TEA en Chillán» → «Fonoaudióloga para niños con autismo en Chillán»
- **Ángulo:** esta página es el servicio (qué trabaja la fonoaudióloga y cómo es la primera consulta). `/chillan/tea-comunicacion` sigue como guía local de señales (title «Comunicación y Lenguaje en Niños con TEA | Chillán», H1 «TEA y Comunicación en Chillán»). No comparten H1
- **FAQ nuevas, mismo texto en FAQPage:** «¿Esta página es la guía de señales de TEA en Chillán?» y «¿Si no sigue instrucciones, es autismo?». Sin estadística nueva y sin prometer resultado. La segunda enlaza el síntoma
- **Enlace nuevo** en la respuesta rápida: `/sintomas/nino-no-entiende-instrucciones-chillan`. El de `/chillan/tea-comunicacion` ya estaba
- **FAQPage:** la respuesta de la primera consulta ahora incluye la frase visible de las señales locales, que el JSON-LD omitía

#### 5. `/servicios/terapia-lenguaje-infantil`
**Métricas GSC:** 45 imp, 1 clic, pos 15,0. Query «especialista en terapia de lenguaje para niños» (pos 11,5). Último pase de title: 2026-10-16.

- **Title (46 → 44):** «Especialista en terapia de lenguaje para niños» → «Especialista en terapia de lenguaje infantil»
- **Description (146 → 153):** «terapia de lenguaje infantil» y «para niños», pocas palabras o sin frases, evaluación y plan con los padres. No se metió «fonoaudiólogo Chillán»: eso queda en home y en el pilar
- **H1:** alineado al title
- **Respuesta rápida:** 53 palabras. Antes eran unas 32. Manda la fonoaudiología infantil en general al pilar
- **Enlaces:** el pilar se mantiene con el ancla ya establecida «Fonoaudiología infantil en Chillán». Se agregó «Agendar la evaluación» hacia `/agendar-hora-fonoaudiologo-infantil-chillan`
- **Keywords:** se sacaron «fonoaudióloga para niños Chillán» y «fonoaudiología infantil Chillán»
- **FAQPage:** el nombre visible de las sesiones no coincidía con el schema, y faltaba la pregunta de precio (sin cifra: pide el valor por WhatsApp). Se alineó al texto visible. No se reescribieron las duraciones que ya estaban

### Anclas «fonoaudiólogo / fonoaudióloga en Chillán»

No se editó copy. En las cinco URLs elegibles el enlace contextual al pilar ya existía, con el ancla que fijaron el Lote 10 y el Lote 13: «fonoaudiología infantil en Chillán» → `/fonoaudiologa-ninos-chillan`. La home se quedó con «fonoaudióloga infantil en Chillán». Cambiar el ancla a «fonoaudióloga» mezclaría esos dos intents.

- `/chillan/dislalia`, `/chillan/apraxia-del-habla`, `/chillan/lectoescritura`: ancla «Fonoaudiología infantil en Chillán» en la respuesta rápida. El template `/chillan/[slug]` se tocó el 2026-10-18 (Lote 12) por otros slugs; el copy de estos tres sigue en `dateModified` 2026-10-16
- `/tratamientos/dislalia-infantil-chillan`: ancla «fonoaudiología infantil en Chillán». El 2026-10-17 solo se agregó el enlace a `/dislalia`
- `/servicios/terapia-lenguaje-infantil`: misma ancla, conservada en el pase de intención de arriba

### Métricas esperadas

Medir ~2026-11-07 al 2026-11-14:
- CTR > 0 en las tres URLs de página 1 que hoy están en 0 clics
- `/servicios/tea-trastorno-espectro-autista` sube de pos ~10 sin quitarle impresiones de señales a `/chillan/tea-comunicacion`
- «especialista en terapia de lenguaje para niños» y «terapia de lenguaje infantil» se quedan en `/servicios/terapia-lenguaje-infantil`, no en la query genérica de fonoaudiólogo en Chillán

### Técnico

- Sin URLs nuevas. No se tocó `app/sitemap.ts` ni `lib/seo-routes.ts`
- **Build:** `npm run build` pasó (Next.js 16.1.1). 178 páginas estáticas, igual que el Lote 18
- **Sitemap del build posterior al commit `614f497`:** 160 URLs (`<loc>`). Sin `/ads` ni `/sitelink`. Las cinco páginas editadas quedan con `lastmod` `2026-10-24T12:18:15.000Z`. `/chillan/dislalia`, `/chillan/apraxia-del-habla` y `/chillan/lectoescritura` siguen en `2026-10-18T12:22:21.000Z` (template del Lote 12) y `/tratamientos/dislalia-infantil-chillan` en `2026-10-17T04:04:19.000Z`: no se editaron en este lote

---

## 2026-10-24: SEO Lote 18 — clúster infantil, edad del habla y voz online en positivo

### Contexto

Sin pull nuevo de GSC. Se usa el corte del Lote 17 (90 días 2026-07-25 al 2026-10-22): **89 clics / 5.950 impresiones / posición 8,1**. El encargo trae la query «a que edad hablan los niños» en ~254 impresiones y posición 9,8. Esa URL es `/recursos/hitos-del-lenguaje-por-edad`. El title ya se cambió el 2026-10-19 y el último rastreo conocido sigue siendo el 2026-09-21, así que no se reescribió: un segundo pase antes del recrawl repetiría el Lote 13. Se refuerza con el ancla exacta desde hubs antiguos y con una pregunta distinta (a qué edad se le entiende).

Lote de fin de semana, más grande que el diario. Clúster infantil (tartamudez, dislexia/dislalia, lenguaje, escuela) más dos FAQ de voz online en positivo. Sin páginas de otras ciudades chilenas. Sin `/ads` ni `/sitelink`. No se reescribió el cuerpo de las URLs del Lote 17 ni de `/voz-online/miami`: solo se enlazan desde páginas más antiguas y desde el párrafo de países del hub de voz.

### Páginas nuevas

Entran solas al sitemap. Titles absolutos, todos ≤60. Descriptions entre 120 y 155. FAQPage con el mismo texto visible. Sin precios, cupos, colegios, licencias, seguros ni estadísticas nuevas. Edades solo las ya publicadas en hitos y glosario.

1. `/tartamudez/se-traba-al-leer-en-el-colegio` — title «Se traba al leer en el colegio: qué hacer» (41). Meta 148. Lectura en voz alta y respuesta en la sala. Distinta de «no quiere hablar en el jardín» y de «empezó de repente». Sin cura. 5 FAQ. Article + FAQPage + BreadcrumbList. Tarjeta en `app/tartamudez/articulos.ts`.

2. `/tartamudez/hay-tartamudez-en-la-familia` — title «Hay tartamudez en la familia: cuándo evaluar» (44). Meta 137. El antecedente no decide solo. La señal publicada es antecedente más empeoramiento, sin porcentaje de herencia. 5 FAQ. Tarjeta en el hub.

3. `/lenguaje-infantil/a-los-3-anos-habla-poco` — title «A los 3 años habla poco: qué mirar» (34). Meta 140. Oraciones hacia los 3 años. No repite la guía de dos palabras (hacia los 2) ni la de 18 meses. Sin un número de palabras inventado para los 3. 5 FAQ. Tarjeta en `articulos.ts`.

4. `/lectoescritura/el-colegio-dice-dislexia` — title «El colegio dice dislexia: qué evaluar» (37). Meta 136. La palabra del colegio no es el diagnóstico. El diagnóstico formal sigue en evaluaciones especializadas, como ya dice la comparación del Lote 17. 5 FAQ. Tarjeta en `articulos.ts`. Enlaza `/comparaciones/dislexia-vs-dislalia`.

5. `/preguntas/el-pie-reemplaza-la-terapia` — title «¿El PIE reemplaza la terapia particular?» (40). Meta 142. El PIE es apoyo en el colegio. La consulta evalúa, hace terapia y el informe. No es la escuela de lenguaje: esa decisión sigue en la URL del Lote 17. 5 FAQ además de la pregunta del H1. Tarjeta en `catalogo.ts`.

6. `/preguntas/a-que-edad-se-le-entiende` — title «¿A qué edad se le entiende lo que dice?» (39). Meta 150. A los 3, oraciones que extraños entienden en gran parte; hacia los 4 y 5, más claridad; si a los 4 cuesta entenderlo, evaluar. El ancla «a qué edad hablan los niños» apunta a hitos. 5 FAQ además del H1. No compite con el H1 de hitos.

7. `/comparaciones/dislalia-vs-disartria` — title «Dislalia vs disartria: qué las distingue» (40). Meta 151. Tabla con hechos del glosario. El médico acompaña la disartria. Si hay masticación o tragar, se lo comentas al médico; la hora mira la claridad del habla. Una línea separa la apraxia. 5 FAQ. Article + FAQPage + BreadcrumbList. Tarjeta en `/comparaciones`, más una frase del cuerpo hacia dislexia vs dislalia.

8. `/voz-online/terapia-de-voz-desde-otro-pais` — title «Terapia de voz online desde otro país» (37). Meta 138. Videollamada desde Chile, adultos, horario lun–vie 10:00–18:00 hora de Chile coordinado a tu zona. Enlace de cuerpo a `/voz-online/miami` y al resto de mercados. Sin descargos de licencia ni seguro. 5 FAQ.

9. `/voz-online/cuanto-dura-la-terapia-de-voz` — title «¿Cuánto dura la terapia de voz online?» (38). Meta 145. Sin número de sesiones. El plan sale de la evaluación vocal. Enlace a Miami y a la página de otro país. 5 FAQ.

### Enlaces de descubrimiento

Hacia el Lote 17 y Miami, desde páginas cuyo último commit de contenido era anterior al 2026-10-17, salvo la tarjeta y una frase en hubs que ya listan el clúster:

- `/sobre-katia-dominguez-fonoaudiologa-chillan` (rastreada 2026-10-21 a 2026-10-23): tartamudez de repente, dislexia vs dislalia, escuela de lenguaje, ancla de hitos y Miami.
- `/chillan`: las tres URLs del Lote 17.
- `/tratamientos/tel-trastorno-especifico-lenguaje-chillan`: escuela de lenguaje o fonoaudióloga.
- `/servicios/informe-fonoaudiologico-pie-chillan`: escuela de lenguaje y PIE vs terapia.
- `/glosario/dislalia`: dislexia vs dislalia y dislalia vs disartria.
- `/sintomas/nino-pronuncia-mal-chillan` y `/tratamientos/apraxia-del-habla-infantil-chillan`: dislalia vs disartria. Pronunciación también enlaza dislexia vs dislalia.
- `/sintomas/hijo-habla-poco-edad-chillan`: a los 3 años habla poco y el ancla «a qué edad hablan los niños».
- `/recursos/senales-de-alerta-del-lenguaje-y-habla`: el mismo ancla, más la pregunta de a qué edad se le entiende.
- `/voz-online/paralisis-cordal-rehabilitacion-online`: Miami y terapia desde otro país.
- Hub `/voz-online/fonoaudiologa-de-voz-online`: dos tarjetas nuevas y, en el párrafo de países, enlace de cuerpo a Miami. No se reescribió el resto del hub.

No se tocó `/ads`, `/sitelink`, home, `/servicios`, el pilar, hitos, ni el cuerpo de las 3 URLs del Lote 17 ni de las páginas de mercado del 2026-10-23.

### Métricas esperadas

Indexar las 9 URLs, reenviar el sitemap y pedir inspección de las 3 del Lote 17 y de `/voz-online/miami`. Medir ~2026-11-07 al 2026-11-14. La query de edad se mide en hitos, no en la pregunta nueva.

### Técnico

- Rutas nuevas en `lib/seo-routes.ts` (comparación y voz a mano; el resto entra por `articulos.ts` y `catalogo.ts`).
- **Build:** `npm run build` pasó (Next.js 16.1.1). 178 páginas estáticas (169 del Lote 17 más estas 9).
- **Sitemap del build:** 160 URLs (`<loc>`), 151 del lote anterior más estas 9. Las nueve están, con canonical a `https://www.katialafono.cl` + su path, `index, follow` y FAQPage. lastmod `2026-10-24T04:02:09.000Z` (commit `c9d2441`). Sin `/ads` ni `/sitelink`. No se tocó `app/sitemap.ts`.

---

## 2026-10-23: SEO Lote 17 — dislexia vs dislalia, tartamudez de repente y escuela de lenguaje

### Contexto

**Datos GSC (90 días 2026-07-25 al 2026-10-22, sc-domain:katialafono.cl, dataState=all, pull 2026-10-23):**
- **89 clics**
- **5.950 impresiones**
- **Posición promedio: 8,1**

**Últimos 7 días (2026-10-16 al 2026-10-22):** 10 clics / 891 imp vs 7 días previos (2026-10-09 al 2026-10-15): 8 clics / 672 imp. Desde el 2026-10-19 las impresiones diarias subieron a 150–178.

**URL Inspection (2026-10-23):** Google está rastreando más. `/sobre-katia`, `/fonoaudiologa-ninos-chillan`, `/servicios/evaluacion-fonoaudiologica` y `/preguntas/que-hace-un-fonoaudiologo-infantil` se rastrearon entre el 2026-10-21 y el 2026-10-23. Las páginas del Lote 16 (`/preguntas/el-tel-se-cura`, `/voz-online/disfonia-por-estres`) y las de mercado de anoche (`/voz-online/espana`, `/voz-online/presbifonia`) están indexadas. `/voz-online/miami` está «crawled, currently not indexed» y no se tocó. Home último rastreo 2026-10-18; hitos 2026-09-21; `/servicios/tel-trastorno-especifico-lenguaje` 2026-08-20.

El clúster de voz online recibió 14 páginas el 2026-10-23. Este lote vuelve al clúster infantil (el negocio de Chillán), con URLs nuevas sin ciudad o con contexto Chillán, porque las URLs nuevas se indexan más rápido.

La ronda 2 empezó a mostrar impresiones esta semana (`/lenguaje-infantil/habla-como-bebe` 25, `/preguntas/que-hace-un-fonoaudiologo-infantil` 22, `/preguntas/necesito-orden-medica-para-fonoaudiologo` 19, `/preguntas/es-normal-no-pronunciar-la-r-a-los-4` 15). No se editaron.

**SERP Chile (2026-10-21):** «dislalia» tiene PAA «¿Cuál es la diferencia entre dislexia y dislalia?». «tartamudez niños» tiene PAA sobre por qué empieza y qué hacer, y related «Porque un niño empieza a tartamudear de repente» y «La tartamudez tiene cura». No hay página de katialafono.cl en el top 10 de dislalia ni de tartamudez niños. «escuela de lenguaje chillan» mostró 1 impresión en posición 1 vía `/tratamientos/tel-trastorno-especifico-lenguaje-chillan`.

**Páginas congeladas:** no se editó copy ni metadata de Lotes 10–16, de las 14 páginas de voz online ni del copy de mercado del 2026-10-23, de la ronda 2, home, `/servicios` y `/servicios/*`, pilar, `/sobre-katia`, hitos, `/tratamientos/*`, `/chillan/*`, `/glosario/*`, `/comparaciones/*` ya existentes, `/recursos/*`, `/voz-online/*`, `/preguntas/*` ya existentes, `/tartamudez/*` ya existentes, `/dislalia/*` ni `/lectoescritura/*`. En los hubs solo se agregó tarjeta. No se tocó `/ads/*` ni `/sitelink/*`. No hay páginas nuevas de otras ciudades.

### Páginas nuevas

Entran solas al sitemap (se descubren los `page.tsx`). Titles absolutos, todos ≤60. Descriptions entre 120 y 155. FAQPage con el mismo texto visible. Sin estadísticas, porcentajes, precios, cupos, edades de corte ni colegios inventados.

1. `/comparaciones/dislexia-vs-dislalia` — title «Dislexia vs dislalia: diferencias y cuándo consultar» (52). Meta 138. H1 «Diferencia entre dislexia y dislalia». Respuesta rápida: 55 palabras (dislalia = habla; dislexia = lectoescritura; pueden coincidir; quién evalúa). Tabla, señales por edad ya publicadas en el glosario (4-5, 5-6, preescolar, 6-8 / primero y segundo básico). 5 FAQ. Una línea de disartria enlaza `/glosario/disartria`, sin página nueva. Article + FAQPage + BreadcrumbList (Inicio → Comparaciones). Enlaces: hub y las otras 3 comparaciones, glosario de dislalia y dislexia, `/dislalia`, `/lectoescritura`, tratamiento de dislalia en Chillán, `/chillan/dislexia`, dificultades de lectoescritura, agendar y evaluación. Tarjeta nueva en `/comparaciones`. Ruta en `lib/seo-routes.ts`.

2. `/tartamudez/empezo-a-tartamudear-de-repente` — title y H1 «Empezó a tartamudear de repente: qué hacer» (42). Meta 151. Respuesta rápida: 55 palabras. Ángulo distinto de `/tartamudez/repite-palabras-a-los-3`: esa guía es de una edad y de repetir la palabra entera; esta es del inicio brusco en preescolar. Sin cura prometida. En casa: calma, no completar palabras, no decir «habla más lento». Cuándo evaluar: sonidos, bloqueos, tensión, evitación, más de 6 meses, antecedentes familiares con empeoramiento (hechos ya publicados). 5 FAQ, incluida «¿La tartamudez tiene cura?» y «¿Es por algo que hicimos?». Article (fecha 2026-10-23, sin cambiar el helper compartido de las guías congeladas) + FAQPage + BreadcrumbList. Enlaces: hub, las otras 3 guías, `/chillan/disfemia`, `/sintomas/nino-tartamudea-chillan`, `/glosario/disfemia` y agendar. Tarjeta en el hub vía `app/tartamudez/articulos.ts` (también `hasPart` y `lib/seo-routes.ts`). No se reescribió el title, la description ni el cuerpo del hub.

3. `/preguntas/escuela-de-lenguaje-o-fonoaudiologa` — title y H1 «¿Escuela de lenguaje o fonoaudióloga particular?» (48). Meta 151. Escuela de lenguaje = establecimiento educacional; la consulta particular evalúa, hace terapia y el informe para postular o para el PIE. No se excluyen. Chillán nombrado porque ahí atiende Katia. Sin colegios, cupos, costos ni requisitos que el repo no publique: el establecimiento informa los suyos. 5 FAQ además de la pregunta del H1 (FAQPage de `GeoFAQ`, mismo texto visible). Enlaces: TEL servicio y tratamiento Chillán, informe PIE, `/preguntas/el-tel-se-cura`, derivación del jardín, informe del colegio, `/glosario/tel`, agendar y el hub. Tarjeta en `/preguntas` vía `catalogo.ts` (`hasPart`). No se editó `app/preguntas/page.tsx`.

### Métricas esperadas

Indexar las 3 URLs y reenviar el sitemap. Medir ~2026-11-06 al 2026-11-13.

### Técnico

- **Build:** `npm run build` pasó (Next.js 16.1.1). 169 páginas estáticas. El primer intento del typecheck se quedó sin heap; el build que pasó usó `NODE_OPTIONS=--max-old-space-size=4096`.
- **Sitemap del build previo al commit:** 151 URLs (`<loc>`), 148 del lote de voz online más estas 3. Las tres nuevas están, indexables (`index, follow`) y con canonical a `https://www.katialafono.cl` + su path. FAQPage con 5, 5 y 6 preguntas (la de escuela incluye la pregunta del H1), el mismo texto visible. Article en la comparación y en la guía de tartamudez. BreadcrumbList en las tres.
- **lastmod:** el build posterior al commit `2b67b73` lista las tres URLs nuevas y el hub `/comparaciones` con `2026-10-23T12:18:04.000Z`, la fecha git de esos `page.tsx`. Un build anterior al commit había caído al mtime (`2026-10-23T12:13:45.283Z`, `2026-10-23T12:14:11.555Z` y `2026-10-23T12:14:10.967Z`). `/tartamudez` sigue en `2026-10-17T04:04:19.000Z` y `/preguntas` en `2026-10-17T02:56:48.000Z`: no se editó su `page.tsx`; la tarjeta entra por `articulos.ts` y `catalogo.ts`. No se tocó `app/sitemap.ts`.

---

## 2026-10-23: Mercados de voz online — copy en positivo

Gonzalo pidió sacar los descargos negativos de las 9 páginas de mercado (`espana`, `argentina`, `miami`, `estados-unidos`, `canada`, `reino-unido`, `alemania`, `suiza`, `australia`).

Se quitaron de title, meta, cuerpo, FAQ y schema las frases de licencia, colegiación, matrícula, obra social, seguro, NHS, Medicare, Logopädie local, título local y «no es en francés». Las FAQ que solo decían eso se eliminaron. El FAQPage sigue saliendo del mismo texto visible.

La meta nueva dice terapia de voz en español, por videollamada desde Chile, para adultos, con el horario coordinado a la zona horaria. No se afirma licencia local, seguro, precio ni consulta en el país. El otorrino sigue como el médico que mira las cuerdas.

En el hub solo se ajustó la frase del bloque de países y la tarjeta de Alemania, que repetía «no Logopädie local».

### Metas nuevas

- `/voz-online/espana` (137): Logopedia de la voz para adultos en España, por videollamada desde Chile con una fonoaudióloga. El horario se coordina a tu zona horaria.
- `/voz-online/argentina` (150): Fonoaudióloga online para adultos en Argentina: terapia de voz en español, por videollamada desde Chile. El horario se coordina según tu zona horaria.
- `/voz-online/miami` (152): Terapia de voz en español para adultos en Miami y Florida, por videollamada desde Chile con una fonoaudióloga. El horario se coordina a tu zona horaria.
- `/voz-online/estados-unidos` (145): Terapia de voz en español para adultos en Nueva York, Texas y California, por videollamada desde Chile. El horario se coordina a tu zona horaria.
- `/voz-online/canada` (153): Terapia de voz en español para adultos en Toronto, Montreal y el resto de Canadá, por videollamada desde Chile. El horario se coordina a tu zona horaria.
- `/voz-online/reino-unido` (139): Terapia de voz en español para adultos en Londres y el Reino Unido, por videollamada desde Chile. El horario se coordina a tu zona horaria.
- `/voz-online/alemania` (149): Terapia de voz en español para adultos en Alemania, por videollamada desde Chile con una fonoaudióloga. El horario se coordina según tu zona horaria.
- `/voz-online/suiza` (146): Terapia de voz en español para adultos en Suiza, por videollamada desde Chile con una fonoaudióloga. El horario se coordina según tu zona horaria.
- `/voz-online/australia` (150): Terapia de voz en español para adultos en Australia, por videollamada desde Chile con una fonoaudióloga. El horario se coordina según tu zona horaria.

---

## 2026-10-23: Voz online — España, Argentina, mercados en español y temas nuevos

### Contexto

Gonzalo pidió empujar la terapia de voz online para adultos y abrirla, con honestidad, a pacientes que ya atiende fuera de Chile. Prioridad: mercados con población hispanohablante y mayor capacidad de pago. La sesión sigue siendo por videollamada desde Chile. El horario publicado sigue siendo lunes a viernes, 10:00 a 18:00, hora de Chile (`lib/site.ts`). La hora concreta se coordina por WhatsApp según la zona horaria del paciente. No se publica un desfase en horas.

No se inventan precios, monedas, seguros, licencias, matrículas, colegiaciones, resultados ni agendas locales. No hay Fonasa ni Isapre en estas páginas. No hay hreflang: mismo idioma `es`, canonical a sí misma. FAQPage sale de `GeoFAQ` con el mismo texto visible.

No se tocó `/ads`, `/sitelink`, home, header ni footer. En el hub `/voz-online/fonoaudiologa-de-voz-online` solo se agregaron tarjetas (temas nuevos y un bloque de países). No se reescribió el copy previo del hub.

La forma de agendar de la voz online sigue siendo WhatsApp, más el enlace a `/voz-online/como-es-la-sesion-de-voz-online`. No se enlaza `/agendar`: esa ruta redirige a la hora de fonoaudiología infantil en Chillán.

### Páginas que no se crearon

- **Madrid y Barcelona.** Misma lengua, mismo término (logopeda) y la misma videollamada que `/voz-online/espana`. Una URL por ciudad sería un duplicado. Quedan nombradas dentro de España.
- **Nueva York, Houston/Texas y Los Ángeles/California.** La sesión no cambia por ciudad y no hay consulta local. Quedan como secciones de `/voz-online/estados-unidos`. Miami sí tiene URL: la búsqueda «fonoaudióloga en español / speech therapist en español» en Florida es la que Gonzalo pidió aparte.
- **Toronto, Montreal y Londres** como URL propia. Toronto y Montreal están en `/voz-online/canada` (Montreal aclara que la sesión no es en francés). Londres está en `/voz-online/reino-unido`.
- **`/voz-online/europa`.** No hace falta: España (logopeda, residente), Reino Unido (speech therapist, NHS), Alemania (Logopädie) y Suiza (varios idiomas oficiales, sesión solo en español) no comparten la misma búsqueda.
- **México, Colombia y Perú.** Gonzalo pidió reemplazarlos por los mercados de arriba. Argentina se mantiene.
- **Calentamiento vocal.** Ya es el H1 y una keyword de `/voz-online/ejercicios-para-la-voz`.
- **Higiene vocal, docentes, voz ronca y fatiga al final del día.** Ya existen: `/voz-online/higiene-vocal-cuidado-voz`, `/voz-online/terapia-vocal-docentes-profesores`, `/voz-online/voz-ronca-causas-tratamiento`, `/voz-online/fatiga-vocal-tratamiento-online`.
- **Cantantes aficionados.** `/voz-online/rehabilitacion-vocal-profesionales-voz` ya rankea «terapia voz cantantes» y cubre calentamiento y proyección del profesional. Una segunda URL de canto canibalizaría esa página.

### Páginas nuevas

Entran solas al sitemap (se descubren los `page.tsx`). También quedaron en `lib/seo-routes.ts`. Titles absolutos, todos ≤60. Descriptions entre 120 y 155.

#### Mercados

1. `/voz-online/espana` — «Logopedia de la voz online si estás en España» (45). Meta 153. Logopeda / logopedia de la voz. Sin colegiación española. Madrid y Barcelona, misma videollamada.
2. `/voz-online/argentina` — «Fonoaudióloga online de la voz en Argentina» (43). Meta 144. Separa foniatría (médico) de fonoaudióloga. Sin matrícula ni obra social.
3. `/voz-online/miami` — «Fonoaudióloga en español online en Miami» (40). Meta 153. Speech therapist en español. Florida en esta URL. Sin licencia de EE.UU. ni seguro.
4. `/voz-online/estados-unidos` — «Terapia de voz en español en Estados Unidos» (43). Meta 151. Secciones de Nueva York, Texas/Houston y California/Los Ángeles. Enlaza Miami. Sin licencia estatal ni seguro.
5. `/voz-online/canada` — «Fonoaudióloga en español online en Canadá» (41). Meta 151. Toronto y Montreal. La sesión no es en francés. Sin licencia canadiense.
6. `/voz-online/reino-unido` — «Terapia de voz en español en el Reino Unido» (43). Meta 152. Londres dentro de la página. Sin NHS ni registro local.
7. `/voz-online/alemania` — «Terapia de voz en español si vives en Alemania» (46). Meta 143. Logopädie frente a logopeda en español. Sin seguro alemán.
8. `/voz-online/suiza` — «Terapia de voz en español si vives en Suiza» (43). Meta 144. Sesión en español aunque el cantón hable otro idioma. Sin título ni seguro suizo.
9. `/voz-online/australia` — «Fonoaudióloga en español online en Australia» (44). Meta 135. Speech pathologist en español. Sin Medicare ni licencia local. La distancia no se traduce a un desfase publicado.

#### Temas en Chile

10. `/voz-online/voz-en-call-center` — «Voz en call center y teletrabajo: terapia online» (48). Meta 144. No compite con la voz cansada del final del día ni con docentes.
11. `/voz-online/voz-y-menopausia` — «Voz y menopausia: cambios y terapia de voz» (42). Meta 152. No diagnostica hormonas. Distinta de la presbifonía.
12. `/voz-online/voz-despues-de-un-resfrio` — «La voz no vuelve tras un resfrío o el COVID» (43). Meta 149. No trata la infección. El otorrino mira las cuerdas. Distinta de ronquera general y de afonía.
13. `/voz-online/proyeccion-de-voz` — «Proyección de voz para hablar en público» (40). Meta 153. No es oratoria, ni docentes, ni cantantes, ni call center.
14. `/voz-online/presbifonia` — «Presbifonía: la voz en la adultez mayor» (39). Meta 147. Gonzalo la pidió en este lote. Antes no se había creado porque el sitio no ofrecía adulto mayor, deglución ni audición. La página deja ese límite: solo voz, sin deglución ni audición, sin diagnosticar por cámara.

Cada página enlaza el hub, al menos tres páginas del clúster y la sesión (ahí está cómo agendar), más WhatsApp.

Sitemap del build: **148** URLs (`<loc>`), 134 del lote anterior más estas 14. Canonical de cada página a sí misma. Sin `hreflang`. FAQPage con el mismo texto que las preguntas visibles.

### Métricas esperadas

Indexar las 14 URLs y reenviar el sitemap. Medir ~2026-11-06 al 2026-11-13.

---

## 2026-10-22: SEO Lote 16 — ¿el TEL se cura?, disfonía por estrés y disfonía espasmódica

### Contexto

**Datos GSC (90 días 2026-07-24 al 2026-10-21, sc-domain:katialafono.cl, dataState=all, pull 2026-10-22):**
- **85 clics**
- **5.790 impresiones**
- **Posición promedio: 8,1**

**Últimos 7 días (2026-10-15 al 2026-10-21):** 6 clics / 791 imp vs 7 días previos (2026-10-08 al 2026-10-14): 11 clics / 690 imp. Suben las impresiones y bajan los clics.

**URL Inspection (2026-10-22):** las páginas nuevas del Lote 15 (`/voz-online/afonia-perdi-la-voz`, `/voz-online/ejercicios-para-la-voz`, `/voz-online/reflujo-y-voz`) se rastrearon e indexaron en unas 12 horas. Las páginas editadas en los Lotes 8–14 siguen sin recrawl (por ejemplo `/servicios/tel-trastorno-especifico-lenguaje` último rastreo 2026-08-20, hitos 2026-09-21, `/voz-online/fonoaudiologa-de-voz-online` 2026-10-05). Un segundo pase sobre páginas ya editadas sigue siendo prematuro. Las URLs nuevas siguen siendo la palanca más rápida.

**Demanda sin página propia:** «el tel se cura» 27 imp / pos 9,5 / 0 clics, solo a través de `/servicios/tel-trastorno-especifico-lenguaje` (servicio congelado, sin recrawl desde el 2026-08-20). «tel diagnostico» ~6 imp. Estudio de SERP de voz (2026-10-21): disfonía espasmódica, disfonía por estrés o tensión, y la duda de nódulos (¿desaparecen solos? / cirugía o terapia). Se pidió reforzar la terapia de voz online para adultos, en todo Chile.

**Páginas congeladas:** no se editó copy ni metadata de Lotes 10–15, ronda 2, home, `/servicios` y `/servicios/*`, pilar, hitos, `/tratamientos/*`, `/chillan/*`, `/glosario/*`, `/comparaciones/*`, `/recursos/*`, ni del resto de `/voz-online/*` y `/preguntas/*`. En los hubs solo se agregaron tarjeta o enlace. No se tocó `/ads/*` ni `/sitelink/*`. No hay páginas nuevas de otras ciudades.

**Objetivo:** una pregunta directa sobre si el TEL se cura, y dos páginas de voz online sin ciudad. Medir ~2026-11-05 al 2026-11-12.

### Página que no se creó

No se creó `/voz-online/nodulos-cirugia-o-terapia`. `/voz-online/nodulos-vocales-tratamiento-online` ya es esa decisión: el H1 es «¿Se pueden tratar los nódulos vocales sin cirugía?», la respuesta rápida dice que la terapia suele ir primero y la cirugía queda si no hay respuesta o el otorrino la indica, y las FAQ preguntan si siempre hay que operar y qué es mejor, operar o hacer terapia. El solape con «cirugía o terapia» es demasiado alto. El ángulo «¿desaparecen solos?» no alcanza para una segunda URL que competiría con una página congelada.

### Páginas nuevas

Entran solas al sitemap (se descubren los `page.tsx`). La pregunta también queda en `app/preguntas/catalogo.ts` (y por eso en `lib/seo-routes.ts` y en el `hasPart` del hub). Las dos de voz quedaron en `lib/seo-routes.ts`. Canonical a sí mismas. Titles absolutos (`buildPageMetadata`), sin el sufijo de marca, todos ≤60 caracteres. Descriptions ≤155.

#### 1. `/preguntas/el-tel-se-cura`
- **Title:** «¿El TEL se cura? Lo que pasa con el trastorno del lenguaje» (58 caracteres)
- **H1:** «¿El TEL se cura?»
- **Description:** el TEL no se cura, acompaña y puede mejorar mucho con terapia y apoyo; edad, colegio y diagnóstico (129)
- **Respuesta bajo el H1:** 58 palabras. En `/preguntas` ese texto es el párrafo del patrón, no una caja aparte
- **Sin** porcentajes, plazos ni promesa de cura
- **FAQPage:** la pregunta del H1 más «¿El TEL dura toda la vida?», «¿Cuánto dura la terapia?» (sin inventar duración; el cuerpo enlaza `/preguntas/cuanto-dura-una-terapia-de-lenguaje`), «¿Cómo se diagnostica el TEL?» y «¿TEL y TDL son lo mismo?». El schema usa el mismo texto visible
- **BreadcrumbList:** Inicio / Preguntas / ¿El TEL se cura?
- **Enlaces:** servicio TEL, tratamiento TEL Chillán, comparación TEL vs retraso, agendar, glosario TEL, glosario TDL, informe PIE, pilar infantil (lo agrega el componente) y tres preguntas ya publicadas

#### 2. `/voz-online/disfonia-por-estres`
- **Title / H1:** «Disfonía por estrés o tensión: cuando la voz se aprieta» (55)
- **Description:** respiración, postura y hábitos; el otorrino descarta la lesión (140)
- **Respuesta rápida:** 54 palabras, bajo el H1
- **Hechos ya publicados:** disfonía por tensión muscular (estrés y sobrecarga, dolor o apriete), respiración, postura, higiene (silencio, no carraspear, no gritar), ronquera de más de dos semanas, la videollamada no reemplaza la nasofibrolaringoscopía
- **Schema:** FAQPage (4 preguntas visibles), Service con `areaServed` Chile, WebPage `datePublished` y `dateModified` 2026-10-22, BreadcrumbList
- **Enlaces:** hub, disfonía, fatiga vocal, afonía, disfonía espasmódica, higiene, ejercicios, cómo es la sesión, evaluación vocal, pilar infantil

#### 3. `/voz-online/disfonia-espasmodica`
- **Title / H1:** «Disfonía espasmódica: qué es y cómo ayuda la terapia de voz» (59)
- **Description:** la diagnostican el otorrino o el neurólogo; la terapia es complemento, sin cura (147)
- **Respuesta rápida:** 50 palabras
- **Límite:** condición neurológica; sin cura, sin cifras, sin nombres de fármacos ni dosis. El tratamiento médico lo decide el médico
- **Schema:** FAQPage (5 preguntas visibles), Service con `areaServed` Chile, WebPage `datePublished` y `dateModified` 2026-10-22, BreadcrumbList
- **Enlaces:** hub, disfonía por estrés, parálisis cordal, tratamiento de disfonía, higiene, cómo es la sesión, evaluación vocal, ejercicios, pilar infantil

### Enlaces agregados

- Tarjeta nueva en `/preguntas`: el índice sale de `app/preguntas/catalogo.ts`. No se cambió title, description, H1 ni los párrafos de `/preguntas`.
- Tarjetas nuevas en el bloque del hub `/voz-online/fonoaudiologa-de-voz-online`: «Disfonía por estrés» y «Disfonía espasmódica». No se cambió title, description, H1 ni el párrafo del hub.
- No hay un componente de «páginas relacionadas» en `/voz-online/*`. `RelatedGuides` no se usa en esa línea. Las dos páginas se enlazan entre sí y cada una apunta al hub y a más de tres páginas de voz ya existentes.
- No se editaron home, footer, header, `/ads`, `/sitelink` ni landings de ciudad.

### Chequeo técnico

- **Build:** `npm run build` pasó (Next.js 16.1.1). 152 páginas estáticas (149 del Lote 15 más estas 3).
- **Sitemap del build previo al commit:** 134 URLs (antes 131). Las tres nuevas están, indexables (`index, follow`) y con canonical a `https://www.katialafono.cl` + su path. Service `areaServed` Chile en las dos de voz. FAQPage con 5, 4 y 5 preguntas, el mismo texto visible. BreadcrumbList en las tres.
- **lastmod:** el build posterior al commit `13c0cbb` lista las tres URLs nuevas y el hub de voz con `2026-10-22T12:19:27.000Z`, la fecha git de esos `page.tsx`. Un build anterior al commit había caído al mtime `2026-10-22T12:15:40.006Z`. `/preguntas` sigue en `2026-10-17T02:56:48.000Z`: no se editó su `page.tsx`; la tarjeta entra por `catalogo.ts`. No se tocó `app/sitemap.ts`.
- **`/voz-online/terapia-de-voz-adultos-mayores`:** no existe en el repo, no está en el sitemap y no hay enlaces en `*.ts` / `*.tsx`.
- **Apex:** no se cambió código de redirección.

### Métricas esperadas

- Las tres URLs nuevas se rastrean rápido, como las del Lote 15.
- «el tel se cura» deja de depender solo de la página de servicio congelada.
- Disfonía por estrés y disfonía espasmódica entran al cluster de voz online de adultos, sin competir con las landings de ciudad.
- Nódulos sigue en `/voz-online/nodulos-vocales-tratamiento-online`.

### Indexar en GSC

`/preguntas/el-tel-se-cura`, `/voz-online/disfonia-por-estres` y `/voz-online/disfonia-espasmodica`. Reenviar el sitemap.

---

## 2026-10-21: SEO Lote 15 — afonía, ejercicios para la voz y reflujo

### Contexto

**Datos GSC (90 días 2026-07-23 al 2026-10-20, sc-domain:katialafono.cl, dataState=all, pull 2026-10-21):**
- **87 clics**
- **5.670 impresiones**
- **Posición promedio: 8,1**

**Últimos 7 días (2026-10-14 al 2026-10-20):** 8 clics / 753 imp vs 7 días previos (2026-10-07 al 2026-10-13): 8 clics / 682 imp

**URL Inspection (2026-10-21):** Google todavía no volvió a rastrear páginas editadas en los Lotes 8–14 (por ejemplo `/servicios/evaluacion-fonoaudiologica` último rastreo 2026-09-26, `/servicios/tel-trastorno-especifico-lenguaje` 2026-08-20, hitos 2026-09-21, `/voz-online/fonoaudiologa-de-voz-online` 2026-10-05). Un segundo pase sobre páginas ya editadas es prematuro. Las dos URLs nuevas del 2026-10-20 (`/voz-online/polipos-en-las-cuerdas-vocales` y `/voz-online/como-es-la-sesion-de-voz-online`) sí se rastrearon e indexaron el mismo día.

**Demanda de voz online en GSC (90 días):** «fonoaudiólogo especialista en voz» 30 imp / 3 clics / pos 7,8; «fonoaudiologo online» 10 imp / pos 19; «fonoaudiologia voz» 8 imp / pos 29; «rehabilitacion de la voz en profesionales» 5 imp / pos 28; «fonoaudiologia adulto mayor» 4 imp / pos 2,5 y «fonoaudiólogo adulto» 4 imp / pos 3,8 (ambas caen en la home, que es de niños); «impostar voz» 1 imp; «fono online funciona» 1 imp. `/voz-online/paralisis-cordal-rehabilitacion-online` 152 imp. `/voz-online/higiene-vocal-cuidado-voz` 67 imp / 3 clics.

**Páginas congeladas:** no se editó copy ni metadata de Lotes 9–14, ronda 2, home, `/servicios`, pilar, hitos, `/tratamientos/*`, `/chillan/*`, `/glosario/*`, `/comparaciones/*`, estimulación temprana, guías de casa y primera evaluación, ni del resto de `/voz-online/*`. En el hub solo se agregaron tres tarjetas. No se tocó `/ads/*` ni `/sitelink/*`. No hay páginas nuevas de otras ciudades.

**Objetivo:** contenido nuevo en la línea de terapia de voz online para adultos, en todo Chile. Medir ~2026-11-04 al 2026-11-11.

### Página que se cambió

No se creó `/voz-online/terapia-de-voz-adultos-mayores`. El copy del sitio dice «adultos» y no abre la terapia de voz a adultos mayores, ni ofrece deglución ni audición. «Adulto mayor» solo aparece como palabra negativa de Ads. En su lugar: `/voz-online/reflujo-y-voz`, porque la ronquera por reflujo y el cuidado «evitar comer tarde» ya están publicados (ronquera e higiene) y no tenían URL propia.

### Páginas nuevas

Entran solas al sitemap (se descubren los `page.tsx`). También quedaron en `lib/seo-routes.ts`. Cada una tiene FAQPage (las mismas 4 preguntas visibles), Service con `areaServed` Chile, BreadcrumbList, WebPage con `datePublished` y `dateModified` 2026-10-21, y CTA de WhatsApp. Canonical a sí mismas. El otorrinolaringólogo diagnostica; la videollamada no reemplaza el examen de laringe.

#### 1. `/voz-online/afonia-perdi-la-voz`
- **Title / H1:** «Me quedé sin voz (afonía): qué hacer y cuándo consultar» (55 caracteres)
- **Description:** cuándo ver al otorrino y cuándo la terapia ayuda si la afonía vuelve por el uso (147)
- **Respuesta rápida:** 59 palabras, bajo el H1
- **Enlaces:** hub, disfonía, higiene vocal, voz cansada, ronquera, evaluación, cómo es la sesión, reflujo y voz, pilar infantil

#### 2. `/voz-online/ejercicios-para-la-voz`
- **Title / H1:** «Ejercicios para la voz: calentamiento y cuidado vocal» (53)
- **Description:** se indican después de la evaluación; sin prometer resultados (151)
- **Respuesta rápida:** 59 palabras
- **Hechos ya publicados:** bostezos, tarareos suaves, resonancia, no carraspear, silencio vocal, al menos 2 litros de agua
- **Enlaces:** hub, docentes, cantantes y locutores, evaluación, cómo es la sesión, higiene, disfonía, afonía

#### 3. `/voz-online/reflujo-y-voz`
- **Title / H1:** «Voz ronca por reflujo: qué hace la terapia de voz» (49)
- **Description:** el gastroenterólogo o el otorrino tratan el ácido; la terapia apoya los hábitos (145)
- **Respuesta rápida:** 57 palabras
- **Enlaces:** hub, ronquera, higiene, evaluación, cómo es la sesión, disfonía, afonía

### Enlaces agregados

- Tarjetas nuevas en el bloque del hub `/voz-online/fonoaudiologa-de-voz-online`: «Me quedé sin voz», «Ejercicios para la voz», «Reflujo y voz». No se cambió title, description, H1 ni el párrafo del hub.
- No hay un componente de «páginas relacionadas» en `/voz-online/*`. `RelatedGuides` no se usa en esa línea. Las tres páginas se enlazan entre sí y cada una apunta al hub y a más de tres páginas de voz ya existentes, así que no quedan huérfanas.
- No se editaron home, footer, header, `/ads` ni landings de ciudad.

### Chequeo técnico

- **Build:** `npm run build` pasó (Next.js 16.1.1). 149 páginas estáticas. Hizo falta `NODE_OPTIONS=--max-old-space-size=6144` en esta máquina; el primer intento se quedó sin heap en el chequeo de TypeScript.
- **Sitemap del build:** 131 URLs (antes 128). Las tres nuevas están, indexables en el HTML (`index, follow`) y con canonical a `https://www.katialafono.cl` + su path.
- **lastmod:** el build posterior al commit lista las tres URLs con `2026-10-21T12:12:48.000Z`, la fecha git de sus `page.tsx`. El hub queda con la misma fecha porque se le agregaron tarjetas. Un build anterior al commit había caído al mtime `2026-10-21T12:08:51Z`. No se tocó `app/sitemap.ts`.
- **Apex:** `http://katialafono.cl/` responde 308 a `https://katialafono.cl/` (Vercel) y ese segundo salto 308 va a `https://www.katialafono.cl/` (200). `https://katialafono.cl/` hace un solo 308 a www. No se cambió código. El salto directo a www se configura en dominios de Vercel.

### Métricas esperadas

- Las tres URLs nuevas se rastrean rápido, como pólipos y «cómo es la sesión» el 2026-10-20.
- Capturan afonía, ejercicios / calentamiento vocal y ronquera por reflujo sin competir con la home infantil ni con las landings de ciudad.
- «fonoaudiología adulto mayor» sigue sin página propia hasta que el copy del sitio diga que la terapia de voz atiende a adultos mayores.

### Indexar en GSC

`/voz-online/afonia-perdi-la-voz`, `/voz-online/ejercicios-para-la-voz` y `/voz-online/reflujo-y-voz`. Reenviar el sitemap.

---

## 2026-10-20: SEO Lote 14 — terapia en casa, primera evaluación y chequeo de rastreo

### Contexto

**Datos GSC (90 días 2026-07-22 al 2026-10-19, sc-domain:katialafono.cl, dataState=all, pull 2026-10-20):**
- **88 clics**
- **5.577 impresiones**
- **Posición promedio: 8,1**

**Últimos 7 días (2026-10-13 al 2026-10-19):** 9 clics / 671 imp vs 7 días previos (2026-10-06 al 2026-10-12): 7 clics / 608 imp

**URL Inspection (2026-10-20):** ninguna página del Lote 8 (editada el 2026-10-13) fue rastreada de nuevo. Último rastreo: estimular en casa 2026-09-10, TEL 2026-08-20, evaluación 2026-09-26, sobre Katia 2026-09-21, síntomas entre 2026-08-20 y 2026-10-03. Los números de GSC siguen viendo la versión anterior. `/recursos/primera-evaluacion-fonoaudiologica-infantil` sí se rastreó el 2026-10-16. `/voz-online/polipos-en-las-cuerdas-vocales` sigue desconocida para Google.

**Sitemap:** GSC (www) lo bajó el 2026-10-11 con 85 URLs. El sitemap vivo lista 128.

**Solape:** el Lote 12 dejó «estimulación del lenguaje» en `/servicios/estimulacion-temprana-del-lenguaje-chillan`. Esta guía seguía con ese término en title y H1, y en GSC aparece en pos 33 (61 imp, 0 clics). Su cluster real es «terapia de lenguaje en casa / cómo empezar» (pos ~10-16).

**Primera evaluación:** 90 días 77 imp / 0 clics / pos 8,4. En 7 días subió de 19 a 33 imp. La única query visible es «evaluacion fonoaudiologica» (3 imp, pos 39,7), que pertenece a `/servicios/evaluacion-fonoaudiologica`.

**Páginas congeladas:** no se editó copy ni metadata del resto del Lote 8, Lotes 9–13, ronda 2, home, `/servicios`, pilar, hitos, `/tratamientos/*`, `/chillan/*`, `/glosario/*`, `/comparaciones/*`, estimulación temprana, `/voz-online/*`, `/ads/*` ni `/sitelink/*`. Enlazar hacia ellas sí.

**Objetivo:** ceder «estimulación del lenguaje» a la página de servicio y capturar el cluster de terapia en casa; subir el CTR de la guía de la primera evaluación sin competir con el servicio. Medir ~2026-11-03 al 2026-11-10.

### Páginas optimizadas

#### 1. `/recursos/estimular-lenguaje-en-casa`
- **Title:** `"Estimulación del Lenguaje en Casa | Terapia de Lenguaje"` → `"Terapia de lenguaje en casa: cómo empezar con tu hijo"` (53 caracteres; `buildPageMetadata` usa título absoluto)
- **Description:** cómo empezar: seguir la atención, modelar, expandir y no interrogar; 15-20 minutos varias veces al día (dato ya publicado)
- **H1:** «Terapia de lenguaje en casa: cómo empezar con tu hijo»
- **Respuesta rápida:** 52 palabras, justo bajo el H1, a «¿Cómo empezar la terapia de lenguaje en casa?»
- **H2:** «¿Cómo empezar la terapia de lenguaje en casa?», «¿Cómo hacer terapia de lenguaje en casa paso a paso?», «¿Cuándo no basta con lo que haces en casa?»
- **Enlace:** una sola mención, con ancla «estimulación del lenguaje en Chillán», hacia `/servicios/estimulacion-temprana-del-lenguaje-chillan`. Se sacó el término del title, del H1, de las keywords principales y de la FAQ «¿Qué es la estimulación del lenguaje?»
- **FAQPage:** el schema repite las preguntas visibles. Se mantienen las de cómo hacer, cómo empezar, tiempo, pantallas y cuándo evaluar
- **Article:** `dateModified` 2026-10-20. Sin cifras ni técnicas nuevas

#### 2. `/recursos/primera-evaluacion-fonoaudiologica-infantil`
- **Title:** `"Primera evaluación fonoaudiológica infantil"` → `"Primera evaluación: qué esperar y cómo preparar a tu hijo"` (57 caracteres)
- **Description:** qué pasa en la sesión, qué llevar, cómo explicárselo y el informe
- **H1:** «Primera evaluación fonoaudiológica: qué esperar y cómo preparar a tu hijo»
- **Respuesta rápida** bajo el H1: entrevista, juego, pruebas, unos 60 minutos, cómo explicarlo y el informe. Los 60 minutos y el informe escrito son los ya publicados en `/servicios/evaluacion-fonoaudiologica`. Se dejó atrás el rango «60 a 90 minutos», que no está en esa página de servicio
- **FAQ + FAQPage:** «¿Qué llevar a la primera evaluación?», «¿Cómo le explico a mi hijo que va al fonoaudiólogo?», «¿Qué pasa después de la evaluación?». El schema usa el mismo texto visible
- **CTA:** bloque con ancla «evaluación fonoaudiológica en Chillán» hacia `/servicios/evaluacion-fonoaudiologica` y enlace a `/agendar-hora-fonoaudiologo-infantil-chillan`
- **Article:** `dateModified` 2026-10-20
- No se compite por «evaluacion fonoaudiologica»: ese término queda en el servicio

### Chequeo técnico (sin cambio de código)

- **Sitemap vivo:** las 8 URLs del Lote 8 y las dos de voz (`/voz-online/polipos-en-las-cuerdas-vocales`, `/voz-online/como-es-la-sesion-de-voz-online`) están, con `lastmod` por página. En 9 de esas 10 el `lastmod` coincide con el último commit del `page.tsx` (el generador usa git y, si no hay historial, `lib/page-lastmod.json`).
- **Excepción:** `/sintomas/mi-hijo-no-habla-bien-chillan` sale en el sitemap vivo como `2026-10-15T12:13:31Z`. Git y el JSON dicen `2026-10-13T12:55:27Z`. El generador local, con el mismo código, devuelve la fecha de git. No se tocó `app/sitemap.ts`: no hay un fallo reproducible que corregir. El JSON de respaldo no incluye las dos páginas nuevas de voz (en producción no importa: el build sí tiene git y el `lastmod` vivo es `2026-10-20`).
- **Indexación:** las 10 responden 200, `index, follow` y canonical a sí mismas en `https://www.katialafono.cl`.
- **Enlaces entrantes** (archivos distintos, sin la propia página; `/seo-links` es noindex y no entra):
  - estimular en casa: 16 (footer, índice de recursos, guías y síntomas)
  - TEL: 9 (footer, home, `/servicios`)
  - hub de voz: 20 (footer, header, home y `/servicios`)
  - evaluación fonoaudiológica: 43
  - sobre Katia: 7 (footer y home)
  - niño no entiende instrucciones: 5
  - mi hijo no habla bien: 9
  - hijo no arma frases: 16
  - pólipos: 5, entre ellas el hub de voz
  - cómo es la sesión: 6, entre ellas el hub de voz
- **Apex:** `http://katialafono.cl/` sigue en dos saltos 308: primero a `https://katialafono.cl/` (Vercel) y después a `https://www.katialafono.cl/` (200). No se cambió código. El salto directo a www se configura en dominios de Vercel.

### Métricas esperadas

- La guía de casa deja de rankear «estimulación del lenguaje» y gana clics en «cómo empezar / cómo hacer terapia de lenguaje en casa».
- La guía de la primera evaluación sube el CTR con el snippet de qué esperar y cómo preparar, y la query «evaluacion fonoaudiologica» se queda en el servicio.
- Que Google rastree de nuevo la guía de casa (último rastreo 2026-09-10) y descubra `/voz-online/polipos-en-las-cuerdas-vocales`.

### Indexar en GSC

`/recursos/estimular-lenguaje-en-casa` y `/recursos/primera-evaluacion-fonoaudiologica-infantil`. Reenviar el sitemap (GSC lo bajó el 2026-10-11).

---

## 2026-10-20: SEO voz online adultos — hub, títulos y dos páginas nuevas

### Contexto

Sin pull nuevo de GSC. El último corte sigue siendo el del Lote 13 (90 días al 2026-10-18: 90 clics / 5.495 imp / pos 8,1).

La línea de voz ya tenía hub y páginas de disfonía, nódulos, fatiga, docentes, profesionales, higiene, ronquera, evaluación y parálisis. No se crearon páginas de ciudades. No se tocó `/ads` ni `/sitelink`.

**Objetivo:** que el servicio nacional (terapia de voz online para adultos) se lea en títulos, H1 y enlaces, y cubrir solo las intenciones que no tenían URL. Medir ~2026-11-03 al 2026-11-10.

### Páginas nuevas

- `/voz-online/polipos-en-las-cuerdas-vocales` — terapia de apoyo. El otorrino diagnostica; la videollamada no reemplaza el examen ni una cirugía indicada. FAQPage + Service `areaServed` Chile.
- `/voz-online/como-es-la-sesion-de-voz-online` — qué es la videollamada, para quién, cómo sigue después de la evaluación y cuándo ver al otorrino antes. FAQPage + Service `areaServed` Chile.

Entran solas al sitemap (se descubren los `page.tsx`). También quedaron en `lib/seo-routes.ts`.

### Títulos (antes → después)

| URL | Title antes | Title después | H1 antes | H1 después |
| --- | --- | --- | --- | --- |
| `/voz-online/fonoaudiologa-de-voz-online` | Fonoaudióloga Especialista en Voz Online \| Todo Chile | Terapia de voz online para adultos en Chile | Fonoaudióloga especialista en voz online para todo Chile | Terapia de voz online para adultos en todo Chile |
| `/voz-online/tratamiento-disfonia-online` | (igual) Tratamiento Disfonía Online Chile \| ¿Ronquera persistente? | (igual) | Saca esa ronquera de tu vida con Tratamiento de Disfonía Online | Tratamiento de disfonía online |
| `/voz-online/voz-ronca-causas-tratamiento` | ¿Por qué tengo la voz ronca? Causas y qué hacer | Ronquera persistente: por qué y qué hacer | ¿Por qué tengo la voz ronca? | Ronquera persistente: ¿por qué tengo la voz ronca? |
| `/voz-online/fatiga-vocal-tratamiento-online` | ¿Por qué se me cansa la voz? Fatiga vocal online | Voz cansada: ¿por qué se me cansa la voz? | ¿Por qué se me cansa la voz? | Voz cansada: ¿por qué se me cansa la voz? |
| `/voz-online/terapia-vocal-docentes-profesores` | Terapia vocal para docentes \| Online | Voz cansada en profesores \| Terapia online | ¿Sobrevives apenas tus clases porque tu voz no da más? | Voz cansada en profesores: terapia vocal online |
| `/voz-online/rehabilitacion-vocal-profesionales-voz` | Rehabilitación de la Voz en Profesionales \| Online | Cantantes y locutores: terapia vocal online | Rehabilitación de la voz en profesionales | Terapia vocal para cantantes y locutores |
| `/voz-online/nodulos-vocales-tratamiento-online` | Nódulos Vocales: ¿Se curan sin cirugía? \| Online | Nódulos en las cuerdas vocales \| Terapia | (igual) ¿Se pueden tratar los nódulos vocales sin cirugía? | (igual) |
| `/voz-online/higiene-vocal-cuidado-voz` | ¿Cómo Cuidar la Voz? Higiene Vocal Día a Día | Higiene vocal: cómo cuidar la voz cada día | ¿Cómo cuidar la voz? Higiene vocal | Higiene vocal: cómo cuidar la voz |

El hub gana respuesta directa, Service con `areaServed` Chile y tarjetas a las páginas del cluster (incluidas las dos nuevas). Las de ciudad no se editaron.

### Entrada desde el sitio infantil

- Home: la frase de voz online del hero ahora enlaza, y hay una tarjeta «¿Eres adulto? Terapia de voz online en todo Chile».
- `/servicios`: la misma frase, enlazada, bajo la intro. La tarjeta de voz online ya existía; solo se ajustó su descripción.

### Métricas esperadas

- Impresiones del hub en «terapia de voz online», «fonoaudióloga voz online» y «fonoaudiología voz adultos».
- Que Google descubra las dos URLs nuevas.
- Clics desde home y `/servicios` hacia el hub.

### Indexar en GSC

`/voz-online/fonoaudiologa-de-voz-online`, `/voz-online/polipos-en-las-cuerdas-vocales`, `/voz-online/como-es-la-sesion-de-voz-online`, `/voz-online/tratamiento-disfonia-online`, `/voz-online/voz-ronca-causas-tratamiento`, `/voz-online/fatiga-vocal-tratamiento-online`, `/voz-online/terapia-vocal-docentes-profesores`, `/voz-online/rehabilitacion-vocal-profesionales-voz`, `/voz-online/nodulos-vocales-tratamiento-online`, `/voz-online/higiene-vocal-cuidado-voz`, `/` y `/servicios`. Reenviar el sitemap.

---

## 2026-10-19: SEO Lote 13 — segundo pase de las páginas del Lote 7

### Contexto

**Datos GSC (90 días 2026-07-21 al 2026-10-18, sc-domain:katialafono.cl, pull 2026-10-19):**
- **90 clics**
- **5.495 impresiones**
- **Posición promedio: 8,1**

**Últimos 7 días (2026-10-12 al 2026-10-18):** 9 clics / 628 imp vs 7 días previos (2026-10-05 al 2026-10-11): 7 clics / 707 imp

**URL Inspection (2026-10-19):** Google todavía no vio el Lote 7 (2026-10-12). Último rastreo: hitos 2026-09-21, `/fonoaudiologa-ninos-chillan` 2026-10-09, `/servicios` 2026-10-11, `/tratamientos/retraso-del-lenguaje-chillan` 2026-10-05, `/tratamientos/trastorno-fonologico-chillan` 2026-09-11. Home sí se rastreó el 2026-10-18. Todas indexadas.

**Sitemap:** GSC (www) lo bajó el 2026-10-11 con 85 URLs. El sitemap vivo lista 126.

**Query principal:** «a que edad hablan los niños» en hitos, 223 imp, 0 clics, pos 9,9. El title no contenía la consulta.

**Páginas congeladas:** no se editó copy ni metadata de Lotes 8–12, `/chillan/*`, `/glosario/*`, `/comparaciones/*`, `/voz-online/*` (salvo el enlace al hub desde `/servicios`), `/ads/*` ni `/sitelink/*`. Enlazar hacia ellas sí.

**Objetivo:** que el snippet de hitos responda la consulta, recuperar el hub `/servicios`, separar home y pilar en «fonoaudiología infantil», y marcar los dos tratamientos como páginas de terapia en Chillán. Medir ~2026-11-02 al 2026-11-09.

### Páginas optimizadas

#### 1. `/recursos/hitos-del-lenguaje-por-edad`
- **Title:** `"¿A qué edad hablan los niños? Hitos del lenguaje por edad"` (57 caracteres; `buildPageMetadata` usa título absoluto, no agrega la marca)
- **Description:** respuesta directa (11–14 meses) + tabla, señales de alerta y cuándo consultar
- **H1:** «¿A qué edad hablan los niños?»
- **Respuesta rápida:** párrafo de 53 palabras, justo bajo el H1, que empieza «Los niños empiezan a hablar…». Mismas edades que ya estaban en la página
- **FAQ nuevas, con el mismo texto en FAQPage:** «¿A qué edad hablan los bebés?», «¿A qué edad hablan bien los niños?», «¿Hablan antes las niñas que los niños?» (sin cifra ni estudio)
- **Bloque:** «¿Y si mi hijo no habla a esa edad?» hacia el tratamiento de retraso del lenguaje y las señales de alerta. También enlace al tratamiento del trastorno fonológico
- **Schema:** Article y WebPage con `dateModified` 2026-10-19

#### 2. `/fonoaudiologa-ninos-chillan`
- **Title y H1:** se mantienen («Fonoaudiología infantil en Chillán»)
- **FAQ visibles = FAQPage:** qué cubre, desde qué edad consultar, cómo es la primera evaluación en Chillán (60 min, informe y plan) y presencial vs voz online para adultos
- **Enlaces:** agendar hora, evaluación, tratamiento del retraso del lenguaje y tratamiento del trastorno fonológico, con ancla descriptiva

#### 3. `/` (home)
- **Solo description.** Title y H1 se mantienen: «Fonoaudióloga infantil en Chillán»
- La description nombra fonoaudióloga y fonoaudiología en Chillán, y la terapia de voz online en todo Chile. No se agregó «fonoaudiología infantil» al title ni al H1. No se tocó el layout

#### 4. `/servicios`
- **Title y H1:** «Servicios de fonoaudiología infantil en Chillán»
- **Description** propia, distinta de home y del pilar
- **Listado agrupado** con ancla descriptiva: evaluación, terapia del lenguaje, retraso del lenguaje, terapia del habla, trastornos del habla, trastorno fonológico, TEL, TEA, lectoescritura, informe PIE, conciencia fonológica, estimulación del lenguaje y el hub de voz online
- **OfferCatalog** del `MedicalBusiness` repite esa lista visible

#### 5. `/tratamientos/trastorno-fonologico-chillan` y `/tratamientos/retraso-del-lenguaje-chillan`
- **Title y description:** se mantienen
- **Intro** de cada una dice que es el tratamiento en Chillán: para quién, qué mira la evaluación y cómo son las sesiones
- Retraso del lenguaje no vuelve a la consulta de edades: manda a hitos
- Trastorno fonológico deja las señales en `/chillan/trastorno-fonologico` (ancla «señales y cuándo consultar»)
- **FAQ** nueva en cada una, schema alineado al texto visible
- **MedicalWebPage** + Service, `dateModified` 2026-10-19
- Enlaces entrantes desde hitos, `/servicios` y el pilar

### Métricas esperadas

- CTR de «a que edad hablan los niños» en hitos (hoy 223 imp, 0 clics, pos 9,9).
- Impresiones de `/servicios`, que venían cayendo (49, 45, 27, 13, 6, 6, 3).
- Menos solape de «fonoaudiología infantil» entre home y el pilar.
- Que Google vuelva a rastrear las dos páginas de tratamiento (último rastreo 2026-09-11 y 2026-10-05).

---

## 2026-10-18: SEO Lote 12 — prioridad de rastreo en páginas Lote 6

### Contexto

**Datos GSC (90 días 2026-07-20 al 2026-10-17, dataState=all, pull 2026-10-18):**
- **89 clics**
- **5.490 impresiones**
- **Posición promedio: 8,0**

**Últimos 7 días (2026-10-11 al 2026-10-17):** 10 clics / 634 imp vs 7 días previos (2026-10-04 al 2026-10-10): 5 clics / 727 imp

**URL Inspection (2026-10-18):** las 23 URLs del Lote 6 siguen en 0 impresiones a los 7 días. Descubiertas y sin indexar: `/comparaciones`, `/comparaciones/retraso-del-habla-vs-retraso-del-lenguaje`, glosario de retraso del lenguaje, conciencia fonológica, disartria, disfemia, praxias y TDL, y `/recursos/senales-de-alerta-del-lenguaje-y-habla`. Desconocidas para Google: `/comparaciones/dislalia-vs-trastorno-fonologico`, `/comparaciones/tel-vs-retraso-del-lenguaje`, `/glosario/trastorno-fonologico` y `/contacto-fonoaudiologa-chillan`. Indexadas pero sin recrawl desde antes del Lote 6: estimulación temprana (último rastreo 2026-08-28), evaluación del habla (2026-06-17), `/chillan/trastorno-fonologico` (2026-09-26) y `/chillan/retraso-del-habla` (2026-10-11).

**Sitemap:** GSC lo bajó el 2026-10-11 (85 URLs). El sitemap vivo ya lista 126. Técnicas básicas en 200, index,follow y canonical propio. El cuello es prioridad de rastreo. Sin URLs nuevas.

**Huérfana:** `/glosario/tdl` no tenía enlaces entrantes internos (solo a sí misma) y no salía en el índice del glosario.

**Query:** «estimulación del lenguaje» (59 imp, pos 33,5, 90 días) cae en `/recursos/estimular-lenguaje-en-casa`. La página de servicio no recibía esa query.

**Páginas congeladas:** no se editó el copy de home, Lotes 7–11, rondas 1–2, `/recursos/*`, `/tratamientos/*`, `/sintomas/*`, `/voz-online/*`, `/ads/*` ni `/sitelink/*`. Enlazar hacia ellas desde páginas de este lote sí. El hub `/glosario` no se reescribió: TDL entra porque el listado sale de `GLOSARIO_TERMINOS`.

**Objetivo:** que Google descubra las páginas Lote 6 desde URLs que ya conoce, separar la estimulación profesional de la guía de casa, y que `/chillan/retraso-del-habla` y `/chillan/trastorno-fonologico` dejen de competir con los tratamientos. Medir ~2026-11-01 al 2026-11-08.

### Páginas optimizadas

#### 1. `/servicios/estimulacion-temprana-del-lenguaje-chillan`
- **Title:** `"Estimulación del lenguaje infantil en Chillán"`
- **Description:** servicio presencial de 0 a 3 años, distinto de la guía para casa
- **H1:** «Estimulación del lenguaje infantil en Chillán»
- **Contenido:** se sacó la frase de «estudios internacionales» (no hay fuente en el sitio). Quedan las edades que ya estaban (balbuceo, 12, 18 y 24 meses / 50 palabras). Sección nueva que separa la consulta de lo que se hace en casa
- **FAQ + FAQPage:** 3 preguntas visibles, el schema repite el mismo texto
- **Enlaces:** guía de casa, hitos, lenguaje infantil, señales de alerta, diferencia TEL vs retraso, retraso del lenguaje, TDL, agendar, contacto, evaluación del habla

#### 2. `/servicios/evaluacion-del-habla-infantil-chillan`
- **Title:** se mantiene «Evaluación del habla infantil en Chillán»
- **Description:** pronunciación y claridad; distinta de la evaluación del lenguaje y de la evaluación fonoaudiológica completa
- **H1:** se mantiene
- **Contenido:** la intro dice que es la pronunciación, no el lenguaje ni la evaluación completa
- **FAQ:** pregunta nueva de las tres evaluaciones. Schema solo de lo visible
- **Enlaces:** praxias, evaluación fonoaudiológica completa (ancla con esas palabras), señales de trastorno fonológico, diferencia dislalia vs trastorno fonológico, `/dislalia`, glosario de trastorno fonológico, tratamiento, disartria, disfemia, señales de alerta, contacto

#### 3. `/chillan/retraso-del-habla`
- **Rol:** señales y cuándo consultar. El tratamiento queda en `/tratamientos/retraso-del-habla-chillan`
- **Title:** `"Retraso del habla en Chillán | Señales"`
- **H1:** «Retraso del habla en Chillán»
- **Sin 301, noindex ni canonical**
- **Enlaces:** tratamiento, glosario, diferencia habla vs lenguaje, retraso del lenguaje, señales de alerta, contacto

#### 4. `/chillan/trastorno-fonologico`
- **Rol:** señales y cuándo consultar. El tratamiento queda en `/tratamientos/trastorno-fonologico-chillan`
- **Title:** `"Trastorno fonológico en Chillán | Señales"`
- **H1:** «Trastorno fonológico en Chillán»
- **Sin 301, noindex ni canonical**
- **Enlaces:** tratamiento, glosario, diferencia con dislalia, evaluación del habla, señales de alerta, contacto

#### 5. Huérfana `/glosario/tdl`
- Entra al índice de `/glosario` por el listado de datos (el copy del hub no se reescribió) y queda en `STATIC_GLOSSARY_SLUGS` para no chocar con `[slug]`
- Enlaces nuevos desde `/glosario/tel`, `/glosario/disfasia` y `/comparaciones/tel-vs-retraso-del-lenguaje`
- **FAQ schema:** el JSON-LD usa el texto visible de cada respuesta. La cita ASHA sigue en la página, aparte

#### 6. Segundo pase de comparaciones y glosario Lote 6
- **Titles** con «diferencia entre» o «qué es» / «qué son», dentro de 60 caracteres
- `/comparaciones`, las 3 hijas y los términos Lote 6 (trastorno fonológico, retraso del lenguaje, conciencia fonológica, disfasia, disartria, apraxia, disfemia, praxias) ganan enlaces contextuales a señales de alerta, contacto, TDL o la evaluación del habla, según el tema
- WhatsApp de las comparaciones de dislalia y de TEL pasa por `whatsappUrl()`

#### 7. `/contacto-fonoaudiologa-chillan`
- **ContactPage** nuevo, con `mainEntity` al `@id` `#business`
- El `MedicalBusiness` (subtipo de LocalBusiness) sigue saliendo de `lib/site.ts`: teléfono, Chillán, Ñuble, horario lun–vie 10:00–18:00. Sin calle
- Enlace a las señales de alerta

### Código muerto (no se borró)

`app/(site)/evaluacion-fonoaudiologica-infantil-chillan/page.tsx` sigue en el repo, pero `next.config.ts` responde **308** a `/servicios/evaluacion-fonoaudiologica`. La pregunta de consolidación del Lote 6 ya está resuelta por ese redirect. La ruta está excluida del sitemap.

### Recomendaciones para Gonzalo

1. En GSC, pedir indexación de `/glosario/tdl`, las 3 comparaciones, los glosarios Lote 6 que siguen en «desconocida» o «descubierta, sin rastrear», `/recursos/senales-de-alerta-del-lenguaje-y-habla` y `/contacto-fonoaudiologa-chillan`. Reenviar el sitemap (la última descarga es del 2026-10-11).
2. No consolidar todavía `/chillan/retraso-del-habla` ni `/chillan/trastorno-fonologico` con sus tratamientos. Si hacia el 2026-11-08 siguen en la misma query que `/tratamientos/*`, recién ahí un 301 o canonical al tratamiento.
3. Medir si «estimulación del lenguaje» empieza a mostrarse en la página de servicio y no solo en la guía de casa.
4. No borrar todavía el `page.tsx` de `/evaluacion-fonoaudiologica-infantil-chillan`: el 308 ya manda a `/servicios/evaluacion-fonoaudiologica`.

### Métricas esperadas

- Impresiones en las URLs Lote 6 que hoy están en 0 (objetivo: que Google las rastree).
- «estimulación del lenguaje» asociada a `/servicios/estimulacion-temprana-del-lenguaje-chillan`.
- `/chillan/retraso-del-habla` y `/chillan/trastorno-fonologico` dejan de competir con la página de tratamiento del mismo tema.

---

## 2026-10-17: SEO Lote 11 — indexación, logopeda, conciencia fonológica y hub de trastornos del habla

### Contexto

**Datos GSC (90 días 2026-07-19 al 2026-10-16, dataState=all, pull 2026-10-17):**
- **89 clics**
- **5.469 impresiones**
- **Posición promedio: 8,0**

**Últimos 7 días (2026-10-10 al 2026-10-16):** 9 clics / 649 imp vs 7 días previos (2026-10-03 al 2026-10-09): 5 clics / 711 imp

**URL Inspection (2026-10-17):** `/glosario/logopeda` descubierta, nunca rastreada. `/servicios/conciencia-fonologica-chillan` rastreada, sin indexar. `/servicios/trastornos-del-habla` indexada, 14 imp, pos 54,6; la query visible es «fonoaudiologo chillan» en pos 92. Queries «logopeda» (25 imp, pos 2,5), «logopedia» (29, pos 6,9) y «logopeda infantil» (5) caen en la home con 0 clics. Páginas Lote 5 indexadas con casi 0 imp: test (2), evaluación del lenguaje (3), terapia del habla (3), retraso del habla (1), mi hijo no comprende (7).

**Sitemap GSC:** última descarga 2026-10-11 (85 URLs). El sitemap vivo ya lista más (126 al corte del brief).

**Páginas congeladas:** no se editó home ni lo tocado por Lotes 6–10 ni por las rondas 1–2 (PRs #2–#5), salvo el alcance explícito de este lote. En particular no se editaron `/ads/*`, `/sitelink/*` ni landings de otras ciudades. El footer ya enlazaba los hubs nuevos; no se tocó.

**Objetivo:** que Google tenga una página de logopeda que valga indexar, una conciencia fonológica distinta del glosario, un hub de trastornos del habla que descubra `/dislalia` y `/tartamudez`, y `lastmod` por página. Medir ~2026-10-31 al 2026-11-07.

### Páginas optimizadas

#### 1. `/glosario/logopeda`
**Estado previo:** descubierta, sin indexar. La ficha del glosario dinámico era corta.

**Cambios:**
- **Página estática** (el template `[slug]` no se tocó; el slug sale de `STATIC_GLOSSARY_SLUGS`)
- **Title:** `"¿Qué es un logopeda? | Logopedia infantil"`
- **Description:** logopeda/logopedia = nombres de España; fonoaudiólogo/fonoaudiología en Chile; qué hace un logopeda infantil y cómo buscarlo
- **H1:** «¿Qué es un logopeda?»
- **Contenido:** logopeda vs logopedia, equivalente en Chile, qué trabaja en niños (hechos ya publicados), cómo buscarlo, cuándo consultar, horario desde `lib/site.ts`
- **FAQ + FAQPage:** 6 preguntas visibles, el schema repite el mismo texto
- **Enlaces:** pilar, `/lenguaje-infantil`, `/dislalia`, `/tartamudez`, agendar, qué hace un fonoaudiólogo infantil
- **Enlazada desde** `/glosario`, `/servicios/trastornos-del-habla` y las tres páginas de servicio Lote 5 (indexadas)

#### 2. `/servicios/conciencia-fonologica-chillan`
**Estado previo:** rastreada, sin indexar. Se parecía al glosario.

**Cambios:**
- **No hay canonical ni 301.** La página queda como la evaluación y la estimulación en la consulta. La definición sigue en `/glosario/conciencia-fonologica`
- **Title:** `"Conciencia fonológica en la consulta | Chillán"`
- **H1:** «Evaluación de conciencia fonológica en Chillán»
- **Contenido:** qué se mira en la sesión (rimas, sílabas, sonido inicial, cambiar un sonido), edad 4–5 años, enlace a lectoescritura y a las tres guías
- **FAQ:** pregunta nueva de rol (esta no es la definición) más las dos de edad y la conexión con lectoescritura. Schema solo de lo visible
- **Recomendación:** si en ~21 días sigue sin indexar, valorar canonical al glosario. No se hizo ahora

#### 3. `/servicios/trastornos-del-habla`
**Métricas GSC previas:** 14 imp, pos 54,6; query «fonoaudiologo chillan» pos 92

**Cambios:**
- **Title:** `"Trastornos del habla infantil | Dislalia y tartamudez"`
- **Description / H1:** mapa de trastornos del habla infantil, no landing genérica de fonoaudiólogo en Chillán
- **Intro:** la query de fonoaudióloga Chillán se manda al pilar; logopeda se manda al glosario
- **Contenido:** tarjetas de dislalia, trastorno fonológico, apraxia, tartamudez/disfemia y disartria, cada una con enlaces a hub, tratamiento o glosario ya existentes
- **FAQ:** las cuatro respuestas que ya estaban, más la pregunta de qué ordena la página. El schema cubre las cinco (antes el JSON-LD omitía una visible)
- **Enlaces de descubrimiento:** `/dislalia`, `/tartamudez`, `/lenguaje-infantil`, terapia del habla, logopeda

#### 4. Segundo pase de descubrimiento en páginas Lote 5
Titles y descriptions se mantienen: ya nombran el intent. Se agregó un bloque «Guías relacionadas».

- `/servicios/test-de-lenguaje-infantil-chillan`: lenguaje infantil, entiende y no habla, palabras sin frases, informe del colegio, solo una evaluación, logopeda
- `/servicios/evaluacion-del-lenguaje-infantil-chillan`: lenguaje infantil, habla como bebé, palabras sin frases, gestos a palabras, cuándo consultar, logopeda
- `/servicios/terapia-del-habla-infantil-chillan`: dislalia (hub, cambia sonidos, se entiende solo en casa), tartamudez (hub y qué hacer al trabarse), logopeda
- `/tratamientos/retraso-del-habla-chillan`: dislalia, se entiende solo en casa, habla como bebé, corregir al hablar mal, tartamudez como caso distinto, guías de casa
- `/sintomas/mi-hijo-no-comprende-chillan`: lenguaje infantil, entiende y no habla (caso contrario), otitis y audición, educadora, cuándo consultar, fono o psicólogo

### Técnico

- **Sitemap `lastmod`:** en producción todas las URLs salían con el mismo segundo (`2026-10-17T04:05:15Z`) porque `lastModified` usaba el mtime del checkout. Ahora es la fecha del último commit de cada `page.tsx`. Si el build no tiene ese historial, usa `lib/page-lastmod.json`. Si una URL tiene página concreta y template `[slug]`, gana la concreta (así `/glosario/logopeda` no hereda la fecha del glosario dinámico).
- **Hubs ronda 1 y 2:** siguen en el sitemap (cada uno con su `page.tsx`) y en el footer. Además quedan enlazados desde páginas indexadas no congeladas (trastornos del habla y Lote 5).
- **Apex:** `https://katialafono.cl` ya responde **308** a `https://www.katialafono.cl` (`next.config.ts`, host `katialafono.cl`). `http://katialafono.cl` responde **308** a `https://katialafono.cl/` (HTTPS de Vercel) y recién el siguiente salto llega a www. No se cambió código: el primer salto es del hosting.
- **robots.txt:** sin cambios (`/seo-links`, `/interno`).

### Recomendaciones para Gonzalo

1. En GSC, pedir indexación de `/glosario/logopeda`, `/servicios/conciencia-fonologica-chillan`, `/servicios/trastornos-del-habla` y de los hubs de ronda 1–2 que siguen en «URL desconocida». Reenviar el sitemap (la última descarga es del 2026-10-11).
2. En dominios de Vercel, redirigir el apex (http y https) directo a `https://www.katialafono.cl` para evitar la cadena de dos 308.
3. No consolidar todavía conciencia fonológica ni «mi hijo no comprende» vs «no entiende instrucciones». Si conciencia sigue rastreada y sin indexar hacia el 2026-11-07, recién ahí un canonical al glosario.
4. Medir ~14–21 días: impresiones de «logopeda» / «logopedia» en `/glosario/logopeda` (hoy 0 porque no está indexada) y si «fonoaudiologo chillan» deja de ser la query de trastornos del habla.

### Métricas esperadas

- Indexación de `/glosario/logopeda` y de `/servicios/conciencia-fonologica-chillan`.
- `/servicios/trastornos-del-habla` deja de promediar pos ~50 por la query genérica de Chillán.
- Impresiones en las guías de ronda 2 descubiertas desde estas páginas indexadas.

---

## 2026-10-17: Ronda 2 — cobertura informativa para padres

### Contexto

- La ronda 1 ya publicó `/preguntas` y `/guias-padres`.
- Esta ronda abre los clusters que aún no tenían hub informativo y suma páginas en preguntas y guías.
- Sin datos clínicos nuevos, sin Fonasa, sin precio y sin páginas de otras ciudades.
- Detalle de oportunidades que no se implementan ahora: `docs/seo-oportunidades-ronda2.md`.

### Páginas nuevas

- `/lenguaje-infantil` y 4 guías (18 meses, entiende y no habla, habla como bebé, palabras sin frases).
- `/dislalia` y 3 guías (la S, cambia sonidos, solo se entiende en casa). La erre a los 4 sigue en `/preguntas`.
- `/tartamudez` y 3 guías (repeticiones a los 3, qué hacer al trabarse, silencio en el jardín).
- `/lectoescritura` y 3 guías (confunde letras, letras al revés, primero básico).
- 4 preguntas: fono o psicólogo, esperar a los 4, informe del colegio, habla en casa y calla en el jardín.
- 3 guías de casa: abuelos, gestos a palabras, qué contarle a la educadora.

### Enlaces e imágenes

- Enlaces desde el pilar, el footer, recursos, síntomas, comparaciones, terapia de lenguaje, dislalia (tratamiento) y tartamudez (síntoma).
- Inventario en `lib/seo-routes.ts`. El sitemap las toma solas al existir `page.tsx`.
- Retrato: alt descriptivo por página, `sizes`, carga diferida fuera del hero. El hero sigue con prioridad.

### Métricas esperadas

- Indexación de las URLs nuevas en GSC.
- En ~14-21 días: impresiones en las queries de padre de cada guía, sin caídas fuertes de las landings Chillán que ya rankean el mismo tema.

---

## 2026-10-16: SEO Lote 10 — Segundo pase data-driven en páginas Lote 4

### Contexto

**Datos GSC (90 días 2026-07-18 al 2026-10-15, dataState=all, pull 2026-10-16):**
- **87 clics totales**
- **5.407 impresiones**
- **CTR promedio: 1,6%**
- **Posición promedio: 8,1**

**Datos últimos 7 días (2026-10-09 al 2026-10-15):** 8 clics / 587 imp vs 7 días previos (2026-10-02 al 2026-10-08): 5 clics / 629 imp

**Páginas congeladas (Lotes 5-9, 2026-10-09 al 2026-10-15, más home editada el 2026-10-12):** Sin cambios de contenido. En particular `/`, `/servicios`, `/fonoaudiologa-ninos-chillan`, `/recursos/*`, `/agendar-hora-fonoaudiologo-infantil-chillan`, `/voz-online/*` no-ciudad, tratamientos TEL / retraso / trastorno fonológico, servicios de evaluación, TEL y TEA, `/glosario/tel`, `/chillan/tel`, `/chillan/tea-comunicacion`, sobre Katia y el resto de Lotes 5-8. Solo se enlazó hacia ellas.

**No se editaron** landings de ciudad (`/voz-online/fonoaudiologa-voz-*`), `/ads/*` ni `/sitelink/*`.

**Problema detectado:**
1. Cluster dislalia sin dueño claro y la página de tratamiento empeoró: `/tratamientos/dislalia-infantil-chillan` 36 imp / 0 / pos 27,4 (antes pos 22,6; query «dislalia» pos 2,5 y «fonoaudiologo chillan» pos 85,8). `/chillan/dislalia` 15 imp / 0 / pos 24,7. `/glosario/dislalia` 19 imp / 0 / pos 8,5. El glosario repetía el plan de tratamiento.
2. Lectoescritura/dislexia: `/servicios/dificultades-lectoescritura` 49 imp / 1 / pos 6,4 (buen puesto, CTR bajo). `/chillan/dislexia` 54 imp / 1 / pos 16,9 («fonoaudiologia dislexia» pos 10,5). `/glosario/dislexia` 18 imp / 1 / pos 6,1. `/chillan/lectoescritura` 11 imp / 0 / pos 16,1.
3. Informe PIE: 90 imp / 2 / pos 6,5 (7d 10 imp vs 7). Query «informe fonoaudiologico» pos 10,7. GSC muestra 1 imp en `/servicios/informe-fonoaudiol%C3%B3gico-pie-chillan`. El redirect con «ó» ya estaba en `next.config.ts`, pero no matchea el path codificado (`url.parse` no decodifica `%C3%B3`). Se agregó el source codificado.
4. Apraxia: tratamiento 22 imp / 0 / pos 11,0; `/chillan/apraxia-del-habla` 18 imp / 2 / pos 7,8 (se mantienen title y description).
5. Síntomas: tartamudez 39 imp / 2 / pos 9,8 («tartamudez en niños de 2 a 3 años» pos 1; «escala fils» pos 30,5, sin contenido nuevo porque la escala no está en el repo). Habla poco 39 imp / 1 / pos 4,3 (~3% CTR). Pronuncia mal 16 imp / 0 / pos 13,7.
6. `/servicios/terapia-lenguaje-infantil` 41 imp / 1 / pos 15,4 («especialista en terapia de lenguaje para niños» pos 11,5).
7. `/chillan/disfemia` 41 imp / 6 / pos 5,8 (~15% CTR): solo enlaces internos. Title y description sin cambio.
8. «fonoaudiologo chillan» 29 imp / pos 16,9 cae en muchas URLs profundas. En las páginas de este lote hay un enlace contextual a `/fonoaudiologa-ninos-chillan`. No se metió esa query en los titles.

**Objetivo:** Roles distintos en cada cluster, snippet en palabras de padres y FAQ solo con hechos ya publicados. Medir ~2026-10-30 al 2026-11-06.

### Páginas optimizadas

#### 1. `/tratamientos/dislalia-infantil-chillan`
**Métricas GSC previas:** 36 imp, 0 clics, pos 27,4

**Cambios:**
- **Title:** `"Tratamiento Dislalia Infantil Chillán | Terapia Pronunciación"` → `"Tratamiento de Dislalia Infantil en Chillán"`
- **Description:** De rotacismo/sigmatismo/postítulo a cómo es el tratamiento (r, s, praxias, juego, práctica en casa)
- **H1:** Se mantiene «Tratamiento de dislalia infantil en Chillán»
- **Contenido:** Caja de respuesta: esta página es el tratamiento. Se quitó la definición larga del primer párrafo
- **FAQ:** Nueva pregunta de rol (esta es la página de tratamiento). El resto de la FAQ ya existía
- **Schema:** `dateModified` 2026-10-16
- **Enlaces:** glosario, `/chillan/dislalia` y pilar

**Objetivo:** Que «dislalia» / «tratamiento dislalia Chillán» consoliden aquí; la pos media baja hoy por «fonoaudiologo chillan» (pos 85,8), que debe ir al pilar

---

#### 2. `/glosario/dislalia`
**Métricas GSC previas:** 19 imp, 0 clics, pos 8,5

**Cambios:**
- **Title:** `"Definición Dislalia | ¿Qué es y cómo se trata?"` → `"¿Qué es la dislalia? | Definición breve"`
- **Description:** Definición corta (omitir, sustituir, distorsionar) y envío al tratamiento
- **Contenido:** Se sacó el paso a paso del tratamiento (estaba duplicado). Quedan definición, tipos y edad de consulta, con enlace a la página de tratamiento
- **Schema:** `dateModified` 2026-10-16
- **WhatsApp:** pasa por `whatsappUrl()`
- **Enlace:** pilar

**Objetivo CTR:** > 2% en pos ~8, sin competir por «tratamiento»

---

#### 3. `/chillan/dislalia`
**Métricas GSC previas:** 15 imp, 0 clics, pos 24,7

**Cambios:**
- **Title:** `"Dislalia en Chillán | Señales y cuándo consultar"` → `"Dislalia en Chillán | Señales por edad"`
- **Description:** Señales locales («tasa» por casa) y aviso de que el tratamiento está en otra página
- **H1:** Se mantiene «Dislalia en Chillán». Bajada y cuerpo pasan de «tratamiento» a señales
- **FAQ + caja:** Esta página no es el tratamiento
- **Schema:** `dateModified` 2026-10-16
- **Enlaces:** tratamiento (dueño), glosario y pilar. La tarjeta de servicio ahora apunta al tratamiento

**Objetivo:** Dejar de competir con la página de tratamiento

---

#### 4. `/servicios/dificultades-lectoescritura`
**Métricas GSC previas:** 49 imp, 1 clic, pos 6,4

**Cambios:**
- **Title:** `"Dificultades de Lectura y Escritura Chillán | Fonoaudiología"` → `"Mi hijo no aprende a leer ni escribir | Chillán"`
- **Description:** Palabras de padres (lee lento, confunde b/d, evita leer) y aviso de que la dislexia tiene su página
- **H1:** `"Mi hijo no aprende a leer ni escribir"` + caja de respuesta
- **Schema:** `dateModified` 2026-10-16
- **Enlaces:** `/chillan/dislexia`, glosario, `/chillan/lectoescritura`, pilar
- No se afirma que Katia diagnostique dislexia. Se mantiene el hecho ya publicado: el diagnóstico formal es con evaluaciones especializadas

**Objetivo CTR:** > 4% en pos ~6 (hoy ~2%)

---

#### 5. `/chillan/dislexia`
**Métricas GSC previas:** 54 imp, 1 clic, pos 16,9

**Cambios:**
- **Title:** `"Dislexia y Fonoaudiología Chillán | Evaluación Lectura"` → `"Fonoaudiología y Dislexia en Chillán"`
- **Description / H1:** Query «fonoaudiología y dislexia»: evaluación de bases del lenguaje oral
- **Contenido:** Caja y FAQ que separan definición, servicio de lectoescritura y diagnóstico formal (hecho ya publicado, sin atribuirlo a Katia)
- **Schema:** `dateModified` 2026-10-16
- **Enlaces:** glosario, servicio, lectoescritura local, pilar

**Objetivo:** Subir «fonoaudiologia dislexia» desde pos ~10,5

---

#### 6. `/glosario/dislexia`
**Métricas GSC previas:** 18 imp, 1 clic, pos 6,1

**Cambios:**
- **Title:** `"Definición Dislexia | ¿Qué es y cómo ayuda la fonoaudiología?"` → `"¿Qué es la dislexia? | Definición breve"`
- **Description:** Definición corta y envío a la evaluación local
- **Contenido:** Párrafo solo en este slug que enlaza Chillán, servicio, lectoescritura local y pilar. El resto del template de glosario no cambia
- **Schema:** `dateModified` 2026-10-16 solo en este slug (los otros términos siguen en 2026-05-20)

**Objetivo:** Mantener pos ~6 y el rol de definición

---

#### 7. `/chillan/lectoescritura`
**Métricas GSC previas:** 11 imp, 0 clics, pos 16,1

**Cambios:**
- **Title:** `"Dificultades de Lectoescritura Chillán | Base Lenguaje"` → `"Lectoescritura en Chillán | Base del lenguaje"`
- **Description / H1:** Página local de la base en el lenguaje oral, distinta del servicio y de dislexia
- **FAQ + caja** con enlaces a las otras tres
- **Schema:** `dateModified` 2026-10-16
- **Glosario de la tarjeta:** `/glosario/conciencia-fonologica`

**Objetivo:** ≥1 clic y snippet que no duplique al servicio

---

#### 8. `/servicios/informe-fonoaudiologico-pie-chillan`
**Métricas GSC previas:** 90 imp, 2 clics, pos 6,5

**Cambios:**
- **Title:** `"Informe Fonoaudiológico para PIE Chillán | Colegio Decreto 170"` → `"Informe Fonoaudiológico | Qué es y quién lo pide"`
- **Description:** Qué es (evaluación, test y plan) y quién lo pide (colegio/PIE, escuela de lenguaje, pediatra)
- **H1:** `"Informe fonoaudiológico: qué es y quién lo pide"` + caja con hechos ya escritos (60 min, TEPROSIF-R, TECAL, STSG, Decreto 170)
- **FAQ:** Sin preguntas nuevas
- **Schema:** `dateModified` 2026-10-16
- **Enlace:** pilar
- **Redirect:** se mantiene el 308 del path con «ó» y se agrega el source `%C3%B3`, que es la forma en que llega el request (el anterior no redirigía)

**Objetivo CTR:** > 4% en pos ~6 (hoy ~2,2%)

---

#### 9. `/tratamientos/apraxia-del-habla-infantil-chillan`
**Métricas GSC previas:** 22 imp, 0 clics, pos 11,0

**Cambios:**
- **Title:** `"Tratamiento Apraxia del Habla Infantil Chillán | CAS"` → `"Tratamiento de Apraxia del Habla en Chillán"`
- **Description / H1:** Cómo es la terapia (aprendizaje motor y práctica en casa). Las señales quedan en `/chillan/apraxia-del-habla`
- **FAQ:** Pregunta de rol. El resto ya existía
- **Schema:** `dateModified` 2026-10-16
- **Enlace:** pilar

**Objetivo:** ≥1 clic y snippet distinto al de la página que ya convierte

---

#### 10. `/chillan/apraxia-del-habla` (light touch)
**Métricas GSC previas:** 18 imp, 2 clics, pos 7,8

**Cambios:** Title y description **sin cambio**. Caja que deja las señales aquí y el tratamiento en la otra página. FAQ de una pregunta. `dateModified` 2026-10-16. Enlaces a tratamiento, glosario de apraxia y pilar. La tarjeta principal ahora va al tratamiento.

**Objetivo:** Mantener los clics (hoy ~11% CTR)

---

#### 11. `/sintomas/nino-tartamudea-chillan`
**Métricas GSC previas:** 39 imp, 2 clics, pos 9,8

**Cambios:**
- **Title:** `"Mi hijo tartamudea | ¿Es normal o preocupante? Chillán"` → `"Tartamudez en niños de 2 a 3 años | ¿Es normal?"`
- **Description / H1 / caja:** La respuesta ya publicada (disfluencia normal entre 2 y 5 años; consultar si hay sonidos, bloqueos, tensión o más de 6 meses)
- **No se creó** contenido sobre la escala FILS
- **Schema:** `dateModified` 2026-10-16
- **Enlace:** pilar (el de `/chillan/disfemia` ya estaba)

**Objetivo:** Sostener la query en pos 1 y CTR > 5%

---

#### 12. `/sintomas/hijo-habla-poco-edad-chillan`
**Métricas GSC previas:** 39 imp, 1 clic, pos 4,3

**Cambios:**
- **Title:** `"Mi hijo de 2 años habla poco: ¿es normal? | Chillán"` → `"Mi hijo de 2 años habla poco: ¿es normal?"`
- **Description:** La respuesta en el snippet: unas 50 palabras y frases de dos («mamá agua»)
- **H1 + caja** con ese mismo hecho (ya estaba en la FAQ)
- **Schema:** `dateModified` 2026-10-16
- **Enlace:** pilar

**Objetivo CTR:** > 6% en pos ~4 (hoy ~2,6%)

---

#### 13. `/sintomas/nino-pronuncia-mal-chillan`
**Métricas GSC previas:** 16 imp, 0 clics, pos 13,7

**Cambios:**
- **Title:** `"Mi hijo no se le entiende al hablar | Pronuncia mal Chillán"` → `"No se le entiende al hablar | Pronunciación Chillán"`
- **Description / H1:** «habla como bebé», «tasa» por casa, 3-4 años
- **Schema:** `dateModified` 2026-10-16
- **Enlaces:** tratamiento de dislalia (ya estaba) y pilar

**Objetivo:** ≥1 clic

---

#### 14. `/servicios/terapia-lenguaje-infantil`
**Métricas GSC previas:** 41 imp, 1 clic, pos 15,4

**Cambios:**
- **Title:** `"Terapia de Lenguaje Infantil Chillán | Especialista Niños"` → `"Especialista en terapia de lenguaje para niños"`
- **Description / H1:** La query exacta, con Chillán y el alcance ya escrito (retraso, pocas palabras, frases, evaluación y padres)
- **Schema:** `dateModified` 2026-10-16
- **Enlace:** pilar

**Objetivo:** Subir la query desde pos ~11,5; CTR > 3%

---

#### 15. `/chillan/disfemia` (solo enlaces)
**Métricas GSC previas:** 41 imp, 6 clics, pos 5,8

**Cambios:** Title y description **sin cambio** (siguen saliendo de `titulo` y `descripcion` en `patologias.ts`). Párrafo con enlaces a `/sintomas/nino-tartamudea-chillan`, `/glosario/disfemia` y el pilar. La tarjeta de glosario ahora va a `/glosario/disfemia`. `dateModified` 2026-10-16.

**Objetivo:** Mantener CTR ~15%

### Métricas esperadas

Medir ~2026-10-30 al 2026-11-06, tras indexación:
1. **CTR `/servicios/dificultades-lectoescritura`:** > 4% (baseline pos 6,4, 1/49)
2. **CTR `/servicios/informe-fonoaudiologico-pie-chillan`:** > 4% (baseline pos 6,5, 2/90)
3. **CTR `/sintomas/hijo-habla-poco-edad-chillan`:** > 6% (baseline pos 4,3, 1/39)
4. **Cluster dislalia:** la query «dislalia» se queda en el tratamiento; glosario y `/chillan/dislalia` bajan impresiones de esa query
5. **`/chillan/dislexia`:** «fonoaudiologia dislexia» mejor que pos 10,5
6. **`/chillan/disfemia` y `/chillan/apraxia-del-habla`:** no perder los clics actuales
7. **Pilar:** más impresiones de «fonoaudiologo chillan» y menos en URLs profundas de este lote (hoy pos 20-90)

### Próximos pasos

1. Pedir indexación en GSC de las 15 URLs (la del informe con tilde no: debe seguir redirigiendo).
2. No crear una página de escala FILS ni afirmar diagnóstico de dislexia sin un hecho nuevo en el repo.
3. Lote 11, si estos snippets no mueven el CTR: la query «fonoaudiologo chillan» en el pilar (congelado hasta medir este lote) y el grupo «terapia de lenguaje en casa».

## 2026-10-15: SEO Lote 9 — Segundo pase data-driven en páginas Lote 3 + 2 páginas Lote 1

### Contexto

**Datos GSC (90 días 2026-07-17 al 2026-10-14, dataState=all, pull 2026-10-15):**
- **87 clics totales**
- **5.335 impresiones**
- **CTR promedio: 1,6%**
- **Posición promedio: 8,1**

**Datos últimos 7 días (2026-10-08 al 2026-10-14):** 10 clics / 597 imp vs 7 días previos (2026-10-01 al 2026-10-07): 2 clics / 609 imp

**Páginas congeladas (Lotes 4-8, 2026-10-08 al 2026-10-13):** Sin cambios. En particular home, `/servicios`, `/fonoaudiologa-ninos-chillan`, `/recursos/hitos-del-lenguaje-por-edad`, `/tratamientos/retraso-del-lenguaje-chillan`, `/tratamientos/trastorno-fonologico-chillan`, páginas Lote 8 (`/recursos/estimular-lenguaje-en-casa`, `/servicios/tel-trastorno-especifico-lenguaje`, `/voz-online/fonoaudiologa-de-voz-online`, `/servicios/evaluacion-fonoaudiologica`, `/sobre-katia-dominguez-fonoaudiologa-chillan`, 3 síntomas) y el resto de Lotes 4-6. Solo se enlazó hacia ellas.

**No se editaron** landings de ciudad (`/voz-online/fonoaudiologa-voz-*`), `/ads/*` ni `/sitelink/*`.

**Problema detectado:**
1. `/agendar-hora-fonoaudiologo-infantil-chillan`: 164 imp / 0 clics / pos 6,4 (7d 7 vs 3). Posición de clic sin clics: el snippet no dice qué es la primera hora.
2. `/tratamientos/tel-trastorno-especifico-lenguaje-chillan`: 142 imp / 0 clics / pos 9,7. Queries «tel» 21 imp pos 20,3; «tel diagnostico» 2 imp pos 8,5; «escuela de lenguaje chillan» 1 imp pos 1. Tenía que quedar como página de tratamiento local, distinta del servicio (¿se cura?, congelado) y del glosario (definición).
3. `/glosario/tel` 46 imp / 0 / pos 8,6 y `/chillan/tel` 7 imp / 0 / pos 6,0: roles todavía poco explícitos en el snippet.
4. `/servicios/tea-trastorno-espectro-autista`: 78 imp / 1 clic / pos 10,4. Faltaba enlace visible a `/chillan/tea-comunicacion` y FAQ de padres.
5. Voz online no-ciudad (Lote 3, ~8 días): parálisis cordal 149 imp / 5 clics / pos 8,8 (light touch); higiene 65 / 2 / 7,5; rehabilitación profesionales 28 / 0 / 11,8 («rehabilitacion de la voz en profesionales» pos 27,7, «impostar voz» pos 8); fatiga 27 / 0 / 8,9; nódulos 23 / 1 / 8,3; evaluación vocal 16 / 0 / 6,0 (snippet); voz ronca 14 / 0 / 10,1; docentes 16 / 2 / 7,6 (light touch).

**Objetivo:** Query-match de title/H1/snippet y FAQ con hechos ya publicados. Medir ~2026-10-29 al 2026-11-05.

### Páginas optimizadas

#### 1. `/agendar-hora-fonoaudiologo-infantil-chillan`
**Métricas GSC previas:** 164 imp, 0 clics, pos 6,4

**Cambios:**
- **Title:** `"Agendar Hora Fonoaudiólogo Infantil en Chillán | Respuesta en 24h"` → `"Agendar Hora Fonoaudiólogo Infantil en Chillán"`
- **Description:** De copy genérico de WhatsApp a primera cita = evaluación (60-90 min), informe y plan, lun–vie 10:00–18:00 (`lib/site.ts` + guía de primera evaluación ya publicada)
- **H1:** `"Agendar hora fonoaudiólogo infantil en Chillán"`
- **Contenido:** Caja de respuesta rápida; pasos en tú; sección «Qué ocurre en la primera cita»
- **FAQ + FAQPage:** Cómo agendar, qué incluye la primera hora, qué llevar, comunas de Ñuble, horario
- **Schema:** `ContactPage` con `dateModified` 2026-10-15 y horario lun–vie
- **Enlaces:** `/recursos/primera-evaluacion-fonoaudiologica-infantil` y `/servicios/evaluacion-fonoaudiologica`

**Objetivo:** CTR > 2% en pos ~6 (hoy 0%)

---

#### 2. `/tratamientos/tel-trastorno-especifico-lenguaje-chillan`
**Métricas GSC previas:** 142 imp, 0 clics, pos 9,7

**Cambios:**
- **Title:** `"Tratamiento TEL en Chillán | Trastorno Específico del Lenguaje Infantil"` → `"Tratamiento del TEL en Chillán | Cómo es la terapia"`
- **Description / H1:** Foco en tratamiento local, no en la definición
- **Contenido:** Caja de respuesta; sección «Cómo es la terapia» (evaluación, plan, 1-2 sesiones/semana y 1-3 años ya publicados en el servicio/glosario, casa y colegio); sección «Terapia particular y escuela de lenguaje» (no se afirma que Katia trabaje en una escuela; el informe para postular ya está en la página de informe PIE)
- **FAQ:** Cómo es el tratamiento, qué esperar, cómo se diagnostica, diferencia con escuela de lenguaje, informe escolar. Se sacó «¿El TEL se cura?» de esta FAQ para no competir con `/servicios/tel-trastorno-especifico-lenguaje`
- **Schema:** `dateModified` 2026-10-15
- **Enlaces:** glosario, `/chillan/tel`, servicio «¿se cura?», comparación TEL vs retraso, informe PIE

**Objetivo:** ≥1 clic; bajar «tel» desde pos ~20; el snippet de «escuela de lenguaje chillan» debe decir que esta página no es una escuela

---

#### 3. `/glosario/tel`
**Métricas GSC previas:** 46 imp, 0 clics, pos 8,6

**Cambios (light):**
- **Title:** `"Definición TEL (TDL) | Qué es el Trastorno del Desarrollo del Lenguaje"` → `"¿Qué es el TEL? Definición breve (TDL)"`
- **Description:** Definición corta + 7% ya publicado + envío al tratamiento
- **Lead:** Deja explícito que el tratamiento en Chillán está en otra página
- **Enlaces:** Tarjeta a tratamiento Chillán y a `/comparaciones/tel-vs-retraso-del-lenguaje`. El CTA superior a «¿Se cura el TEL?» se mantiene
- **Schema:** `dateModified` 2026-10-15
- **WhatsApp:** pasa por `whatsappUrl()` (mismo número)

**Objetivo CTR:** > 2%

---

#### 4. `/chillan/tel`
**Métricas GSC previas:** 7 imp, 0 clics, pos 6,0

**Cambios (light, solo el slug `tel` en `patologias.ts` y overrides/bloques `slug === "tel"`):**
- **Title:** `"TEL en niños Chillán | ¿Habla poco o no se entiende?"` → `"TEL en Chillán | Evaluación y terapia local"`
- **Description:** Hub local: señales, evaluación, definición y tratamiento en otras páginas
- **H1:** `"TEL en Chillán"`
- **Contenido:** Caja de respuesta que separa hub / glosario / tratamiento; FAQ visibles alineadas al schema
- **Schema:** `dateModified` 2026-10-15 solo en este slug
- **No cambió** el HTML de los otros slugs de `/chillan/[slug]`

**Objetivo:** Mantener pos ~6 y que el snippet no compita con glosario ni con tratamiento

---

#### 5. `/servicios/tea-trastorno-espectro-autista`
**Métricas GSC previas:** 78 imp, 1 clic, pos 10,4

**Cambios:**
- **Title:** `"Fonoaudiología TEA Chillán | Comunicación y lenguaje en autismo"` → `"Fonoaudiología para TEA en Chillán | Lenguaje"`
- **Description:** Pregunta de padres + 40% ya publicado
- **H1:** `"Fonoaudiología para niños con TEA en Chillán"`
- **Contenido:** Caja de respuesta; FAQ de la primera consulta en Chillán; la FAQ de niños no verbales entra al `FAQPage` (ya estaba visible)
- **Enlace:** `/chillan/tea-comunicacion` en la caja, en la FAQ y en relacionados
- **Schema:** `dateModified` 2026-10-15

**Objetivo CTR:** > 2,5%

---

#### 6. `/voz-online/paralisis-cordal-rehabilitacion-online` (light touch)
**Métricas GSC previas:** 149 imp, 5 clics, pos 8,8

**Cambios:** Title, description y H1 sin cambio. `dateModified` 2026-10-15. Se quitó el `FAQPage` duplicado (quedó uno). Enlace a `/voz-online/voz-ronca-causas-tratamiento`.

**Objetivo:** Mantener CTR (hoy ~3,4%)

---

#### 7. `/voz-online/higiene-vocal-cuidado-voz`
**Métricas GSC previas:** 65 imp, 2 clics, pos 7,5

**Cambios:**
- **Title:** `"Higiene Vocal: Cómo Cuidar tu Voz Todos los Días"` → `"¿Cómo Cuidar la Voz? Higiene Vocal Día a Día"`
- **H1:** `"¿Cómo cuidar la voz? Higiene vocal"` + caja de respuesta (hábitos ya listados en la página)
- **Enlaces:** rehabilitación de profesionales y terapia para docentes
- **Schema:** `dateModified` 2026-10-15

**Objetivo CTR:** > 4%

---

#### 8. `/voz-online/rehabilitacion-vocal-profesionales-voz`
**Métricas GSC previas:** 28 imp, 0 clics, pos 11,8

**Cambios:**
- **Title:** `"Rehabilitación de la Voz en Profesionales | Online Chile"` → `"Rehabilitación de la Voz en Profesionales | Online"`
- **H1:** De gancho emocional a `"Rehabilitación de la voz en profesionales"` (el gancho queda como bajada)
- **Contenido:** Caja de respuesta + FAQ «¿Qué es impostar la voz?» usando el sentido ya escrito en la página (forzar un tono, p. ej. grave artificial)
- **Enlaces:** fatiga, nódulos, higiene, docentes, evaluación
- **Schema:** `dateModified` 2026-10-15

**Objetivo:** Subir «rehabilitacion de la voz en profesionales» desde pos ~28; CTR > 3%

---

#### 9. `/voz-online/fatiga-vocal-tratamiento-online`
**Métricas GSC previas:** 27 imp, 0 clics, pos 8,9

**Cambios:**
- **Title:** `"Fatiga Vocal: ¿Por qué se me cansa la voz? Tratamiento Online"` → `"¿Por qué se me cansa la voz? Fatiga vocal online"`
- **H1:** `"¿Por qué se me cansa la voz?"` + caja con la definición ya publicada
- **Enlaces:** higiene, nódulos, docentes, evaluación
- **Schema:** `dateModified` 2026-10-15

**Objetivo CTR:** > 3%

---

#### 10. `/voz-online/nodulos-vocales-tratamiento-online`
**Métricas GSC previas:** 23 imp, 1 clic, pos 8,3

**Cambios:**
- **Title:** `"Nódulos Vocales: Tratamiento Online | ¿Se pueden curar sin cirugía?"` → `"Nódulos Vocales: ¿Se curan sin cirugía? | Online"`
- **H1:** `"¿Se pueden tratar los nódulos vocales sin cirugía?"` + caja (terapia como primera línea, hecho ya en la FAQ)
- **Enlaces:** voz ronca, higiene, fatiga, evaluación
- **Schema:** `dateModified` 2026-10-15

**Objetivo CTR:** > 4%

---

#### 11. `/voz-online/evaluacion-vocal-online`
**Métricas GSC previas:** 16 imp, 0 clics, pos 6,0

**Cambios:**
- **Title:** `"Evaluación Vocal Online | ¿Qué incluye el diagnóstico de voz?"` → `"Evaluación Vocal Online | Qué incluye el diagnóstico"`
- **Description / H1 / caja:** La primera frase lista anamnesis, GRBAS/CAPE-V, acústico, tiempos de fonación, s/z e informe (ya estaba en la FAQ, no en el H1)
- **Enlaces:** voz ronca, fatiga, nódulos
- **Schema:** `WebPage` `dateModified` 2026-10-15

**Objetivo CTR:** > 4% en pos ~6 (hoy 0%)

---

#### 12. `/voz-online/voz-ronca-causas-tratamiento`
**Métricas GSC previas:** 14 imp, 0 clics, pos 10,1

**Cambios:**
- **Title:** `"Voz Ronca: ¿Por qué y qué hacer? Tratamiento Online Chile"` → `"¿Por qué tengo la voz ronca? Causas y qué hacer"`
- **H1:** `"¿Por qué tengo la voz ronca?"` + caja (vibración asimétrica, >2 semanas, causas ya listadas)
- **Enlaces:** fatiga y docentes
- **Schema:** `dateModified` 2026-10-15

**Objetivo CTR:** > 3%

---

#### 13. `/voz-online/terapia-vocal-docentes-profesores` (light touch)
**Métricas GSC previas:** 16 imp, 2 clics, pos 7,6

**Cambios:** Title y H1 sin cambio (ya convierten). Caja de respuesta con lo que ya dice la FAQ (proyección sin gritar, higiene, calentamiento, horario escolar). Enlaces a higiene, rehabilitación de profesionales y fatiga. `dateModified` 2026-10-15. Se conserva el 58% ASHA ya publicado.

**Objetivo:** Mantener CTR alto (> 10%)

### Métricas esperadas

**Medición ~2026-10-29 al 2026-11-05 (14-21 días post-indexación):**

- `/agendar-hora-fonoaudiologo-infantil-chillan`: ≥1 clic (CTR > 2% sobre ~164 imp/90d)
- `/tratamientos/tel-trastorno-especifico-lenguaje-chillan`: ≥1 clic; pos < 15 en «tel»
- `/glosario/tel`: ≥1 clic
- `/servicios/tea-trastorno-espectro-autista`: ≥2 clics
- `/voz-online/evaluacion-vocal-online`: ≥1 clic
- `/voz-online/paralisis-cordal-rehabilitacion-online`: no perder los ~5 clics / 90d
- Totales sitio: mantener o mejorar 10 clics / 597 imp semanales

### Siguientes pasos

1. Pedir indexación en GSC de las 13 URLs
2. No reescribir estas páginas ni las de Lotes 4-8 hasta el corte (~2026-10-29)
3. Lote 10 candidato: páginas con impresiones que este lote no tocó (ver ideas en el informe del lote, no en URLs de ciudad ni ads)

---

## 2026-10-13: SEO Lote 8 — Segundo pase data-driven en páginas Lote 2 (7 días)

### Contexto

**Datos GSC (90 días 2026-07-15 al 2026-10-12, dataState=all; pull 10-13 no posible por OAuth expirado):**
- **87 clics totales**
- **5.146 impresiones**
- **CTR promedio: 1,7%**
- **Posición promedio: 8,0**

**Datos últimos 7 días (2026-10-06 al 2026-10-12):** 7 clics / 542 imp / pos 8,2 vs 7 días previos: 6 / 605 / pos 7,5

**Páginas congeladas (Lotes 3-7, city pages de voz-online, `/ads`, `/sitelink`):** Sin cambios. Relacionadas TEL/evaluación listadas en el brief tampoco se editaron (`/tratamientos/tel-trastorno-especifico-lenguaje-chillan`, `/glosario/tel`, `/comparaciones/tel-vs-retraso-del-lenguaje`, `/evaluacion-fonoaudiologica-infantil-chillan`, `/recursos/primera-evaluacion-fonoaudiologica-infantil`).

**Problema detectado (páginas Lote 2, ~7 días post-cambio):**
1. `/recursos/estimular-lenguaje-en-casa`: 302 imp / 4 clics / pos 14,8. Query «estimulación del lenguaje» 55 imp pos 34; cluster «cómo hacer/empezar terapia de lenguaje en casa» pos 9-16 con 0 clics.
2. `/servicios/tel-trastorno-especifico-lenguaje`: 82 imp / 0 clics / pos 10,7. «el tel se cura» 22 imp pos 9,4; «tel diagnostico» sin captura.
3. `/voz-online/fonoaudiologa-de-voz-online`: 262 imp / 9 clics / pos 8,6; 7d 0/35. Queries «fonoaudiólogo especialista en voz», «fonoaudiologo online», «fonoaudiologia voz». H1 previo no tenía keyword.
4. `/servicios/evaluacion-fonoaudiologica`: 119 imp / 1 clic / pos 9,9. Query exacta «evaluacion fonoaudiologica» 36 imp pos 18.
5. `/sobre-katia-dominguez-fonoaudiologa-chillan`: 208 imp / 3 clics / pos 6,5. «katia dominguez» pos 11 (home gana); «fonoaudiologo chillan» pos 55.
6. Síntomas Lote 2 con casi nulas impresiones: `/sintomas/nino-no-entiende-instrucciones-chillan` (42 imp pos 5,4), `/sintomas/mi-hijo-no-habla-bien-chillan` (28 imp pos 5,8), `/sintomas/hijo-no-arma-frases-chillan` (26 imp pos 5,8).

**Objetivo:** Query-match on-page (title/H1/H2/FAQ/snippet) sin inventar datos clínicos, duraciones ni NAP. Medir 14-21 días post-indexación.

### Páginas optimizadas

#### 1. `/recursos/estimular-lenguaje-en-casa`
**Métricas GSC previas:** 302 imp 90d, 4 clics, pos 14,8; 7d 0/25

**Cambios:**
- **Title:** `"¿Cómo Empezar a Estimular el Lenguaje en Casa? Guía Práctica"` → `"Estimulación del Lenguaje en Casa | Terapia de Lenguaje"`
- **Description / H1:** Incluyen «estimulación del lenguaje» y «cómo hacer terapia de lenguaje en casa»
- **Contenido:** Caja de respuesta rápida; H2 «¿Qué es la estimulación del lenguaje?» y «¿Cómo hacer terapia de lenguaje en casa?» (reutiliza pautas ya existentes: seguir atención, modelar, expandir, no interrogar)
- **FAQ:** Añadidas las 3 queries GSC; se mantiene el dato ya publicado de 15-20 minutos (no se inventó duración nueva)
- **Schema:** `dateModified` 2026-10-13
- **Enlaces:** Terapia de lenguaje infantil + evaluación

**Objetivo:** Bajar de pos ~34 en «estimulación del lenguaje» y capturar el cluster «terapia de lenguaje en casa» (CTR > 2%)

---

#### 2. `/servicios/tel-trastorno-especifico-lenguaje`
**Métricas GSC previas:** 82 imp, 0 clics, pos 10,7 — «el tel se cura» 0/22 pos 9,4

**Cambios:**
- **Title:** `"TEL: ¿Se Cura? Tratamiento del Trastorno Específico del Lenguaje — Chillán"` → `"¿El TEL Se Cura? Diagnóstico y Tratamiento | Chillán"`
- **Description / H1 / caja de respuesta:** «El TEL no se cura» + mejora con terapia intensiva (copy ya existente)
- **Contenido:** Sección «¿Cómo se diagnostica el TEL?» con hechos ya en la página (evaluación, sin causa evidente, inteligencia conservada)
- **FAQ + schema:** «¿Qué es el TEL?» visible; «¿Cómo se diagnostica el TEL?»
- **Enlaces:** A `/glosario/tel` y `/comparaciones/tel-vs-retraso-del-lenguaje` (páginas no editadas)
- **No se añadieron** porcentajes, duraciones ni tests nuevos; se conservan 7% y 1-3 años ya publicados

**Objetivo CTR:** > 3% en «el tel se cura»; visibilidad en «tel diagnostico»

---

#### 3. `/voz-online/fonoaudiologa-de-voz-online`
**Métricas GSC previas:** 262 imp, 9 clics, pos 8,6; 7d 0/35

**Cambios:**
- **Title:** `"Fonoaudióloga de Voz Online — Todo Chile, 100% por Videollamada"` → `"Fonoaudióloga Especialista en Voz Online | Todo Chile"`
- **H1:** De copy emocional sin keyword a `"Fonoaudióloga especialista en voz online para todo Chile"` (el gancho emocional queda como subtítulo)
- **Keywords / body:** «fonoaudiólogo especialista en voz», «fonoaudiologo online», «fonoaudióloga online», «fonoaudiologia voz»
- **FAQ:** Qué hace una especialista en voz; atención online en todo Chile
- **No se editaron** landings de ciudad (`/voz-online/fonoaudiologa-voz-*`)

**Objetivo:** Subir «fonoaudiologo online» (pos ~20) y «especialista en voz» (pos ~11); CTR > 3%

---

#### 4. `/servicios/evaluacion-fonoaudiologica`
**Métricas GSC previas:** 119 imp, 1 clic, pos 9,9 — query exacta pos 18,1 (36 imp)

**Cambios:**
- **Title:** `"Evaluación Fonoaudiológica Infantil en Chillán — 60 min + Informe"` → `"Evaluación Fonoaudiológica: Qué Es, 60 min e Informe | Chillán"`
- **H1:** `"Evaluación fonoaudiológica: qué es y cómo se hace en Chillán"`
- **Contenido:** Caja de respuesta + H2 «¿Qué es una evaluación fonoaudiológica?» (60 min, informe para el colegio: datos ya en FAQ)
- **No se editaron** `/evaluacion-fonoaudiologica-infantil-chillan` ni `/recursos/primera-evaluacion-fonoaudiologica-infantil`

**Objetivo ranking:** Top 10 en «evaluacion fonoaudiologica» (desde pos ~18)

---

#### 5. `/sobre-katia-dominguez-fonoaudiologa-chillan`
**Métricas GSC previas:** 208 imp, 3 clics, pos 6,5 — «fonoaudiologo chillan» pos 55

**Cambios:**
- **Title:** `"Katia Domínguez, Fonoaudióloga Infantil en Chillán"` → `"Katia Domínguez, Fonoaudióloga en Chillán | Fonoaudiólogo Infantil"`
- **Keywords:** «katia dominguez» sin tilde; «fonoaudiologo chillan»
- **Cuerpo:** U. de Chile + postítulo en trastorno fonológico (ya en home); horario lun–vie 10:00–18:00 desde `lib/site.ts`; 5,0 / 42 reseñas desde `lib/google-reviews.ts`
- **FAQ:** «¿Quién es Katia Domínguez?»; «¿Hay fonoaudiólogo en Chillán para niños?»
- **No se inventó** calle, precios ni credenciales nuevas

**Objetivo:** Visibilidad en «fonoaudiologo chillan» (desde pos 55); marca «katia dominguez» sin canibalizar de más la home

---

#### 6–8. Síntomas Lote 2 (baja impresión, pos ~5-6)

**`/sintomas/nino-no-entiende-instrucciones-chillan`** (42 imp): caja de respuesta comprensión vs atención; H2 «qué puede estar pasando» con contenido (ya no solo un párrafo de links); FAQ «¿Qué hago si mi hijo no entiende lo que le digo?»

**`/sintomas/mi-hijo-no-habla-bien-chillan`** (28 imp): caja de respuesta; bloques «no se le entiende» / «habla como bebé» / habla vs lenguaje (hechos ya en FAQ)

**`/sintomas/hijo-no-arma-frases-chillan`** (26 imp): caja de respuesta con hito 18-24 meses ya publicado; se corrigió el enlace interno que apuntaba a sí mismo → `/sintomas/mi-hijo-no-habla-bien-chillan`; enlace a estimular en casa

**Objetivo:** Ampliar cobertura de queries hermanas (impresiones) manteniendo pos top ~5-6; CTR > 3%

### Métricas esperadas

**Medición 14-21 días (post-indexación ~2026-10-27 al 2026-11-03):**

- `/recursos/estimular-lenguaje-en-casa`: pos < 20 en «estimulación del lenguaje»; ≥1 clic en cluster «terapia de lenguaje en casa»
- `/servicios/tel-trastorno-especifico-lenguaje`: ≥1 clic en «el tel se cura»
- `/voz-online/fonoaudiologa-de-voz-online`: pos < 15 en «fonoaudiologo online» / «especialista en voz»
- `/servicios/evaluacion-fonoaudiologica`: pos < 12 en «evaluacion fonoaudiologica»
- `/sobre-katia-dominguez-fonoaudiologa-chillan`: impresiones en «fonoaudiologo chillan»
- Totales sitio: mantener o mejorar 7 clics / 542 imp semanales

### Siguientes pasos

1. Solicitar indexación GSC de las 8 URLs
2. No tocar estas páginas ni las de Lotes 3-7 hasta el siguiente corte (~14-21 días)

---

## 2026-10-12: SEO Lote 7 — Segundo pase data-driven en páginas Lote 1 (7 días) + linking interno

### Contexto

**Datos GSC (90 días 2026-07-15 al 2026-10-12):**
- **87 clics totales**
- **5.146 impresiones**
- **CTR promedio: 1,7%**
- **Posición promedio: 8,0**

**Datos últimos 7 días (2026-10-06 al 2026-10-12):** 7 clics / 542 imp / pos 8,2 vs 7 días previos (2026-09-29 al 2026-10-05): 6 clics / 605 imp / pos 7,5

**Páginas congeladas (Lotes 2-6, desde 2026-10-06):** Mantener sin cambios para medir impacto. Solo optimizar páginas Lote 1 (2026-10-05, ahora con 7 días de indexación) y agregar enlaces desde Lote 1.

**Problema detectado:**
1. `/recursos/hitos-del-lenguaje-por-edad`: 451 imp en 90d, **0 clics**, pos ~9-10 en query principal "a que edad hablan los niños" (173 imp, pos 9.9). Múltiples variantes ("a qué edad hablan los bebés", "cuantas palabras por edad", "cuando hablan fluido", "primeras palabras"). Necesita respuesta directa para featured snippet, tabla de hitos, secciones matching queries y FAQ expandido.
2. `/fonoaudiologa-ninos-chillan`: Compite con home en queries genéricas ("fonoaudiólogo", "fonoaudióloga") pero rankea mal en su query objetivo "fonoaudiología infantil" (pos 17-26) y "fonoaudiólogo infantil chillán". Necesita diferenciación clara hacia fonoaudiología infantil.
3. **Linking interno:** Páginas Lote 1 no enlazan suficientemente entre sí ni a páginas de comparación Lote 6.

**Objetivo:** Mejorar ranking y CTR en hitos (objetivo top 5, > 1% CTR), diferenciar pilar infantil hacia su query objetivo, fortalecer red de enlaces internos desde Lote 1.

### Páginas optimizadas

#### 1. `/recursos/hitos-del-lenguaje-por-edad`
**Métricas GSC previas:** 451 imp en 90d, 0 clics, pos 9.9 (query "a que edad hablan los niños" 173 imp)

**Cambios:**
- **Contenido:**
  - Agregada **caja de respuesta rápida** al inicio: "Los niños suelen decir sus primeras palabras entre los 11 y 14 meses, a los 2 años combinan unas 50 palabras en frases de dos palabras…" (optimizada para featured snippet)
  - Agregada **tabla resumen de hitos** con columnas: Edad / Palabras aproximadas / Frases-Comprensión / Inteligibilidad (12m, 18m, 2a, 3a, 4a, 5a)
  - Agregada sección **"¿A qué edad los niños hablan bien (con fluidez)?"** matching query variant
  - Agregada sección **"¿Cuántas palabras debería decir mi hijo por edad?"** con lista por edad (12m: 1-2 palabras; 18m: 10-20; 2a: ~50; 2.5a: 200-300; 3a: 500-1000; 4-5a: miles)
- **FAQ:** Agregadas preguntas adicionales: "¿A los cuántos años habla un niño?", "¿A qué edad los niños dicen sus primeras palabras?" (matching variantes de búsqueda)
- **Schema:** Actualizado `dateModified` a 2026-10-12
- **Title/description:** Mantenidos (ya optimizados en Lote 1)

**Objetivo CTR:** > 1% en 21 días, objetivo ranking top 5 para query principal

---

#### 2. `/fonoaudiologa-ninos-chillan`
**Métricas GSC previas:** 185 imp, 0 clics en query objetivo "fonoaudiología infantil" (pos 17.6)

**Cambios:**
- **Title:** `"Fonoaudióloga Infantil en Chillán | Especialista en Niños"` → `"Fonoaudiología Infantil en Chillán | Fonoaudióloga Especialista en Niños"` (query objetivo al inicio)
- **Description:** Expandida con "fonoaudiología infantil en Chillán: evaluación y terapia de lenguaje, habla, pronunciación, lectoescritura, TEL y TDL para niños…"
- **H1:** `"Fonoaudióloga infantil en Chillán para niños"` → `"Fonoaudiología infantil en Chillán"` (foco en query objetivo)
- **Contenido:**
  - Agregada sección completa **"¿Qué es la fonoaudiología infantil?"** con 4 bloques: Lenguaje (comprensión/expresión), Habla y pronunciación, Lectoescritura, TEL/TDL y otras dificultades
  - Cada bloque enlaza a páginas de tratamiento/servicio relevantes (retraso-lenguaje, TEL, dislalia, trastorno-fonologico, retraso-habla, apraxia, lectoescritura, conciencia-fonologica, dislexia, TEA, informe PIE)

**Objetivo ranking:** Mejorar de pos 17-26 a top 10 en "fonoaudiología infantil (Chillán)" en 21 días

---

#### 3. Linking interno desde páginas Lote 1

**Cambios en home (`/`):**
- Agregado enlace contextual a `/fonoaudiologa-ninos-chillan` con anchor "fonoaudiología infantil en Chillán" en sección About
- Ya existía enlace a `/recursos/hitos-del-lenguaje-por-edad` en sección servicios

**Cambios en `/servicios`:**
- Agregados enlaces a comparaciones Lote 6 en párrafo relacionados: `/comparaciones/dislalia-vs-trastorno-fonologico`, `/comparaciones/retraso-del-habla-vs-retraso-del-lenguaje`, `/comparaciones/tel-vs-retraso-del-lenguaje`
- Ya existía enlace a hitos del lenguaje

**Cambios en `/tratamientos/retraso-del-lenguaje-chillan`:**
- Agregados 3 enlaces en sección "Recursos relacionados":
  - `/recursos/hitos-del-lenguaje-por-edad` (Hitos del lenguaje)
  - `/comparaciones/tel-vs-retraso-del-lenguaje` (TEL vs Retraso lenguaje)
  - `/comparaciones/retraso-del-habla-vs-retraso-del-lenguaje` (Habla vs Lenguaje)

**Cambios en `/tratamientos/trastorno-fonologico-chillan`:**
- Agregados 2 enlaces en sección "Recursos relacionados":
  - `/recursos/hitos-del-lenguaje-por-edad` (Hitos del lenguaje)
  - `/comparaciones/dislalia-vs-trastorno-fonologico` (Dislalia vs Trastorno fonológico)

**Páginas editadas sin cambio de metadata:** `/` (home), `/servicios`, `/tratamientos/retraso-del-lenguaje-chillan`, `/tratamientos/trastorno-fonologico-chillan`

### Métricas esperadas

**Objetivos de medición 14-21 días (post-indexación ~2026-10-19 al 2026-10-26):**

- **`/recursos/hitos-del-lenguaje-por-edad`:**
  - CTR > 1% (actual: 0%)
  - Ranking top 5 para "a que edad hablan los niños" (actual: pos 9.9)
  - Al menos 3-5 clics semanales
- **`/fonoaudiologa-ninos-chillan`:**
  - Ranking < 10 para "fonoaudiología infantil" (actual: pos 17.6)
  - Al menos 1 clic en query objetivo
- **Comparaciones Lote 6:**
  - Activación con primeras impresiones (actualmente 0 imp)
- **Totales sitio:**
  - Mantener o mejorar 7 clics / 542 imp semanales
  - Consolidar pos 8.0 o mejorar

---

## 2026-10-11: SEO Lote 6 — Comparaciones, glosario zero-imp, hubs y páginas sin impresiones

### Contexto

**Datos GSC (90 días 2026-07-11 al 2026-10-08):**
- **85 clics totales**
- **5.112 impresiones**
- **CTR promedio: 1,66%**
- Posición promedio: 8,0

**Datos últimos 7 días (10-02 al 10-08):** 5 clics / 629 imp / pos 7,95 vs 7 días previos 9 / 589 / pos 8,2

**Páginas congeladas (Lotes 1-5):** Home, pilar infantil, todos los recursos previos, agendar-hora, servicios principales (evaluacion-fonoaudiologica, tel, terapia-lenguaje-infantil, trastornos-del-habla, tea, dificultades-lectoescritura, test-de-lenguaje, evaluacion-lenguaje, terapia-del-habla, conciencia-fonologica, informe-pie), sobre-katia, todos los tratamientos previos (tel, dislalia, trastorno-fonologico, retraso-lenguaje, retraso-habla, apraxia), glosario dinámicos previos (dislalia, tel, retraso-habla, tea, trastorno-fonologico, retraso-lenguaje, conciencia-fonologica, disfasia, disartria, apraxia-del-habla, disfemia, dislexia, praxias-orofaciales, logopeda), todos /chillan/* previos (dislalia, tel, apraxia, dislexia, lectoescritura, disfemia, tea-comunicacion), todos /sintomas/* previos (mi-hijo-no-habla-bien, nino-pronuncia-mal, hijo-habla-poco-edad, hijo-no-arma-frases, nino-no-entiende-instrucciones, nino-tartamudea, mi-hijo-no-comprende), voz-online previos (todos excepto tratamiento-disfonia).

**Problema detectado:** Hub `/comparaciones` y páginas hijas con **0 impresiones en 90 días**. Múltiples términos glosario (trastorno-fonologico, retraso-lenguaje, conciencia-fonologica, disfasia, disartria, apraxia, disfemia, praxias, tdl) con **0 impresiones**. Páginas de servicio (`/recursos/senales-alerta`, `/servicios/estimulacion-temprana-chillan`, `/evaluacion-del-habla-infantil-chillan`, `/evaluacion-fonoaudiologica-infantil-chillan`, `/contacto-fonoaudiologa-chillan`), hubs `/chillan` y `/sintomas`, y patologías chillan `retraso-del-habla` y `trastorno-fonologico` sin impresiones. `/voz-online/tratamiento-disfonia-online` no trabajado en lotes previos.

**Objetivo:** Activar páginas con 0 impresiones mediante títulos query-matched ("diferencia entre X y Y", "¿Qué es X?"), descriptions con ejemplos concretos, FAQs con FAQPage schema, tablas comparativas, enlaces internos a páginas de servicio/tratamiento y contenido diferenciado por intent (definición vs tratamiento vs señales).

### Páginas optimizadas

#### 1. `/comparaciones` — Hub comparaciones
**Métricas GSC previas:** 0 imp en 90 días

**Cambios:**
- **Title:** `"Comparaciones clínicas | Fonoaudiología infantil Chillán"` → `"Diferencia entre... | Comparaciones Fonoaudiología Infantil Chillán"`
- **Description:** Expandida con "Diferencia entre dislalia y trastorno fonológico, TEL vs retraso del lenguaje, retraso del habla vs lenguaje. Tabla comparativa, señales y cuándo consultar en Chillán."
- **Keywords:** Añadido "diferencia entre dislalia trastorno fonológico", "TEL vs retraso del lenguaje", "retraso del habla vs retraso del lenguaje", "comparación fonoaudiología"
- **H1:** Reforzado con pregunta "¿Cuál es la diferencia entre...?"
- **Objetivo:** Capturar queries "diferencia entre X y Y" con hub claro

**Objetivo CTR:** > 2% en 21 días (nueva, activar con query match)

---

#### 2. `/comparaciones/dislalia-vs-trastorno-fonologico`
**Métricas GSC previas:** 0 imp

**Cambios:**
- **Title:** `"Dislalia vs Trastorno Fonológico | Diferencias y Cuándo Consultar"` → `"Diferencia entre Dislalia y Trastorno Fonológico | Tabla Comparativa"`
- **Description:** Query exacta "¿Cuál es la diferencia entre dislalia y trastorno fonológico? Tabla comparativa, ejemplos, señales por edad y cuándo consultar fonoaudióloga en Chillán."
- **Keywords:** Añadido "diferencia entre dislalia y trastorno fonológico", "comparación dislalia trastorno fonológico"
- **Contenido:** Tabla comparativa ya presente, FAQPage schema ya presente, enlaces internos OK
- **Objetivo:** Capturar queries "diferencia entre dislalia y trastorno fonológico"

**Objetivo CTR:** > 3% en 21 días

---

#### 3. `/comparaciones/tel-vs-retraso-del-lenguaje`
**Métricas GSC previas:** 0 imp

**Cambios:**
- **Title:** `"TEL vs Retraso del Lenguaje | Diferencias y Cuándo Consultar"` → `"Diferencia entre TEL y Retraso del Lenguaje | ¿Es transitorio o persistente?"`
- **Description:** Query "¿Cuál es la diferencia entre TEL y retraso del lenguaje? Tabla comparativa, evolución, prevalencia y cuándo evaluar con fonoaudióloga en Chillán."
- **Keywords:** Añadido "diferencia entre TEL y retraso del lenguaje", "cuándo TEL cuándo retraso lenguaje"
- **Objetivo:** Diferenciación transitorio (retraso) vs persistente (TEL)

**Objetivo CTR:** > 3% en 21 días

---

#### 4. `/comparaciones/retraso-del-habla-vs-retraso-del-lenguaje`
**Métricas GSC previas:** 0 imp

**Cambios:**
- **Title:** `"Retraso del Habla vs Retraso del Lenguaje | Diferencias"` → `"Diferencia entre Retraso del Habla y Retraso del Lenguaje | Tabla"`
- **Description:** Query "¿Cuál es la diferencia entre retraso del habla y del lenguaje? Tabla comparativa: pronunciación vs vocabulario/frases, ejemplos, señales y evaluación en Chillán."
- **Keywords:** Añadido "diferencia entre retraso del habla y lenguaje", "pronunciación vs vocabulario niños"
- **Objetivo:** Tabla clarifica pronunciación (habla) vs vocabulario/comprensión (lenguaje)

**Objetivo CTR:** > 3% en 21 días

---

#### 5. Glosario términos — Titles "¿Qué es X?" y descriptions con definición
**Métricas GSC previas:** 0 imp en 90 días cada uno

**Cambios globales:**
- **Patrón title:** Cambiado a formato "¿Qué es X? | [aspecto diferenciador]" para capturar featured snippets
- **Patrón description:** Iniciado con "Definición de X:" seguido de características, diferencias y cuándo evaluar
- **Keywords:** Añadido "qué es X", "X definición", "definición X" y diferenciaciones clave

**Términos optimizados:**
- `/glosario/trastorno-fonologico`: Title "¿Qué es el Trastorno Fonológico? | Patrones de error del habla"; description con "patrones sistemáticos de errores (omisiones, sustituciones)", diferencia con dislalia
- `/glosario/retraso-del-lenguaje`: Title "¿Qué es el Retraso del Lenguaje? | Definición, señales y hitos"; description con "desarrollo más lento (vocabulario, frases, comprensión)", diferencia con TEL
- `/glosario/conciencia-fonologica`: Title "¿Qué es la Conciencia Fonológica? | Rimas, sílabas y fonemas"; description con "habilidad para reconocer sonidos sin leer", base lectoescritura
- `/glosario/disfasia`: Title "¿Qué es la Disfasia? | Término antiguo para TEL/TDL"; description con "nombre tradicional del TEL", relación con TDL
- `/glosario/disartria`: Title "¿Qué es la Disartria? | Alteración neuromuscular del habla"; description con "alteración de músculos (labios, lengua)", diferencia con dislalia
- `/glosario/apraxia-del-habla`: Title "¿Qué es la Apraxia del Habla Infantil? | AHS Definición"; description con "dificultad para programar movimientos", errores inconsistentes
- `/glosario/disfemia`: Title "¿Qué es la Disfemia? | Tartamudez Definición y Señales"; description con "alteración de fluidez (repeticiones, prolongaciones, bloqueos)", cuándo intervenir
- `/glosario/praxias-orofaciales`: Title "¿Qué son las Praxias Orofaciales? | Ejercicios boca y lengua"; description con "ejercicios para fortalecer labios, lengua", cuándo se usan
- `/glosario/tdl` (no editable, estático): Ya optimizado en glosario/tdl/page.tsx previo

**Objetivo CTR:** > 2,5% en 21 días (definiciones orientadas a snippets)

---

#### 6. `/recursos/senales-de-alerta-del-lenguaje-y-habla`
**Métricas GSC previas:** 0 imp

**Cambios:**
- **Title:** `"Señales de Alerta del Lenguaje y el Habla en Niños"` → `"Señales de Alerta del Lenguaje y Habla en Niños por Edad | Chillán"`
- **Description:** Expandida con "Señales de alerta del lenguaje y habla por edad (0-5 años): cuándo no responde al nombre, no arma frases, pronuncia mal. Checklist y cuándo evaluar en Chillán."
- **Keywords:** Añadido "señales de alerta habla por edad", "niño no responde al nombre", "no arma frases edad"
- **Contenido:** Ya tiene listas por edad (0-2, 2-3, 4-5 años), checklist práctico y FAQ con FAQPage schema
- **Objetivo:** Capturar queries "señales de alerta lenguaje" por edad específica

**Objetivo CTR:** > 3% en 21 días

---

#### 7. `/servicios/estimulacion-temprana-del-lenguaje-chillan`
**Métricas GSC previas:** 0 imp

**Cambios:**
- **Title:** `"Estimulación Temprana del Lenguaje en Chillán | 0 a 3 Años"` → `"Estimulación Temprana del Lenguaje Chillán | Profesional 0-3 Años"`
- **Description:** Reforzado "Estimulación profesional del lenguaje para bebés y niños 0-3 años en Chillán. Intervención fonoaudiológica presencial: balbuceo, primeras palabras, comprensión."
- **Keywords:** Añadido "estimulación del lenguaje profesional", "bebé no balbucea", "fonoaudióloga 0-3 años Chillán"
- **Objetivo:** Diferenciarse de guía DIY `/recursos/estimular-lenguaje-en-casa` (pos 34, 55 imp en lote anterior); esta es servicio profesional

**Objetivo CTR:** > 2% en 21 días

---

#### 8. `/servicios/evaluacion-del-habla-infantil-chillan`
**Métricas GSC previas:** 0 imp

**Cambios:**
- **Title:** `"Evaluación del Habla Infantil en Chillán | Pronunciación"` → `"Evaluación del Habla Infantil Chillán | Articulación y Pronunciación"`
- **Description:** Más específica "Evaluación específica del habla en Chillán: articulación, fonología, inteligibilidad, fluidez. Para niños con dislalia, trastorno fonológico o habla poco clara. Con informe."
- **Keywords:** Añadido "evaluación articulación niños", "evaluación fonología Chillán"
- **Objetivo:** Diferenciarse como evaluación específica del habla (no lenguaje general)

**Decisión:** **Se mantiene independiente** de `/servicios/evaluacion-fonoaudiologica` (general, lenguaje+habla+lectura, tocada en Lote 2) y `/evaluacion-fonoaudiologica-infantil-chillan` (general infantil, optimizada aquí). Intent distinto: esta es solo habla/articulación.

**Objetivo CTR:** > 2,5% en 21 días

---

#### 9. `/evaluacion-fonoaudiologica-infantil-chillan`
**Métricas GSC previas:** 0 imp

**Cambios:**
- **Title:** `"Evaluación Fonoaudiológica Infantil en Chillán | Lenguaje y Habla"` → `"Evaluación Fonoaudiológica Infantil Chillán | Lenguaje, Habla, Lectura"`
- **Description:** Reforzada como completa "Evaluación fonoaudiológica completa en Chillán: lenguaje (vocabulario, frases, comprensión), habla (articulación), fluidez, lectoescritura. Con informe para colegio/PIE."
- **Keywords:** Añadido "evaluación completa lenguaje Chillán", "informe fonoaudiológico PIE"
- **Objetivo:** Evaluación completa (lenguaje + habla + lectura), diferente de evaluación específica del habla

**Decisión:** **Se mantiene independiente** de `/servicios/evaluacion-fonoaudiologica` (servicio general sin geo, tocada en Lote 2) y `/servicios/evaluacion-del-habla-infantil-chillan` (solo habla, optimizada aquí). Intent distinto: esta es completa infantil en Chillán.

**Candidato consolidación:** Revisar post-Lote 6 si `/evaluacion-fonoaudiologica-infantil-chillan` y `/servicios/evaluacion-fonoaudiologica` (frozen) canibalizan. Diferenciación: una es geo Chillán infantil, otra es servicio general. Por ahora se mantienen separadas con cross-links claros.

**Objetivo CTR:** > 2,5% en 21 días

---

#### 10. `/contacto-fonoaudiologa-chillan`
**Métricas GSC previas:** 0 imp

**Cambios:**
- **Title:** `"Contacto Fonoaudióloga en Chillán | Agenda por WhatsApp"` → `"Contacto Fonoaudióloga Infantil Chillán | WhatsApp y Horarios"`
- **Description:** Más específica con datos reales "Contacto fonoaudióloga infantil en Chillán: WhatsApp 9 9549 7838, horario lunes-viernes 10:00-18:00. Cómo agendar evaluación, qué llevar, ubicación presencial Ñuble."
- **Keywords:** Añadido "WhatsApp fonoaudióloga Chillán", "horario fonoaudióloga infantil", "fonoaudióloga presencial Chillán"
- **Contenido:** Ya incluye LocalBusiness/MedicalBusiness schema con datos de `lib/site.ts` (NAP, horario, WhatsApp)
- **Objetivo:** Página de contacto clara con info práctica (horarios, cómo agendar, qué llevar)

**Objetivo CTR:** > 2% en 21 días

---

#### 11. `/chillan/retraso-del-habla`
**Métricas GSC previas:** 0 imp

**Cambios (overrides en chillan/[slug]/page.tsx):**
- **Title override:** Añadido `"Retraso del Habla Chillán | Niño habla poco o no se le entiende"`
- **Description override:** `"Habla poco o se le entiende mal para su edad: señales de retraso del habla en Chillán. Evaluación fonoaudiológica, articulación y claridad. Agenda por WhatsApp."`
- **Keywords override:** Añadido "niño habla poco edad", "no se le entiende al hablar", "claridad del habla niños"
- **Objetivo:** Diferenciarse de `/chillan/retraso-del-lenguaje` (frozen Lote 1): habla = pronunciación/claridad, lenguaje = vocabulario/frases

**Objetivo CTR:** > 2% en 21 días

---

#### 12. `/chillan/trastorno-fonologico`
**Métricas GSC previas:** 0 imp

**Cambios (overrides en chillan/[slug]/page.tsx):**
- **Title override:** Añadido `"Trastorno Fonológico Chillán | Patrones de error en sonidos"`
- **Description override:** `"Patrones de error en varios sonidos (omite, sustituye, simplifica): trastorno fonológico. Evaluación especializada en Chillán. Postítulo fonología. WhatsApp."`
- **Keywords override:** Añadido "patrones fonológicos", "errores fonológicos niños", "postítulo fonología"
- **Objetivo:** Diferenciarse de `/tratamientos/trastorno-fonologico-chillan` (frozen Lote 1) y `/glosario/trastorno-fonologico` (optimizado aquí): página local con señales específicas y CTA

**Objetivo CTR:** > 2% en 21 días

---

#### 13. `/chillan` — Hub patologías Chillán
**Métricas GSC previas:** 0 imp

**Cambios:**
- **Title:** `"Patologías del lenguaje y habla en Chillán"` → `"Tratamiento por Patología en Chillán | Fonoaudiología Infantil"`
- **Description:** Expandida con "Tratamiento fonoaudiológico en Chillán por patología: dislalia, TEL/TDL, retraso lenguaje/habla, trastorno fonológico, apraxia, dislexia, tartamudez, TEA. Presencial +20 años."
- **Keywords:** Añadido "tratamiento dislalia Chillán", "TEL Chillán", "trastorno fonológico Chillán", "fonoaudióloga patologías infantiles"
- **Objetivo:** Hub claro de tratamiento por patología en Chillán

**Objetivo CTR:** > 2% en 21 días

---

#### 14. `/sintomas` — Hub síntomas
**Métricas GSC previas:** 0 imp

**Cambios:**
- **Title:** `"Síntomas frecuentes en niños | Fonoaudiología Chillán"` → `"Síntomas Frecuentes en Niños | Mi hijo no habla bien, pronuncia mal..."`
- **Description:** Expandida con ejemplos "Guías por síntoma: hijo habla poco, pronuncia mal, no arma frases, no entiende instrucciones, tartamudea. Señales, causas y cuándo evaluar en Chillán."
- **Keywords:** Añadido "mi hijo no habla bien", "niño pronuncia mal", "hijo no arma frases", "síntomas habla infantil"
- **Objetivo:** Hub de síntomas con wording de padres

**Objetivo CTR:** > 2% en 21 días

---

#### 15. `/voz-online/tratamiento-disfonia-online`
**Métricas GSC previas:** 0 imp (no trabajado en lotes previos)

**Cambios:**
- **Title:** `"Tratamiento de Disfonía Online | Fonoaudióloga Chile"` → `"Tratamiento Disfonía Online Chile | ¿Ronquera persistente?"`
- **Description:** Query "Tratamiento de disfonía online para todo Chile: voz ronca, áspera o tensa que persiste. Rehabilitación vocal 100% por videollamada. Agenda evaluación hoy."
- **Keywords:** Añadido "disfonía tratamiento", "voz ronca tratamiento", "rehabilitación vocal online Chile"
- **Contenido:** Ya tiene FAQPage schema, testimonios, tipos de disfonía y proceso online
- **Objetivo:** Capturar queries "disfonía tratamiento" / "tratamiento disfonía online"

**Objetivo CTR:** > 2,5% en 21 días

---

#### 16. Redirect URL encoding — `/servicios/informe-fonoaudiológico-pie-chillan`
**GSC:** 1 impresión en variante con tilde (ya reportado en Lote 3)

**Verificación:** Redirect 301 ya presente en `next.config.ts` línea 108-111:
```typescript
{
  source: "/servicios/informe-fonoaudiológico-pie-chillan",
  destination: "/servicios/informe-fonoaudiologico-pie-chillan",
  permanent: true,
},
```

**Acción:** Ya resuelto. No requiere cambios.

---

### Otras mejoras transversales

1. **Títulos query-matched:** Hub `/comparaciones` y páginas hijas con "Diferencia entre X y Y" para capturar featured snippets comparativos
2. **Glosario definiciones:** Formato "¿Qué es X?" en titles para snippets informativos; descriptions iniciadas con "Definición de X:"
3. **Diferenciación intent:** Evaluación habla (articulación específica) vs evaluación completa (lenguaje+habla+lectura) vs servicio general evaluacion-fonoaudiologica (frozen)
4. **Estimulación profesional vs DIY:** `/servicios/estimulacion-temprana-chillan` (servicio) claramente diferenciada de `/recursos/estimular-lenguaje-en-casa` (guía padres, frozen)
5. **Hubs activados:** `/comparaciones`, `/chillan` y `/sintomas` con keywords de páginas hijas y wording de padres
6. **Datos reales en contacto:** WhatsApp, horarios, ubicación desde `lib/site.ts` (no inventados)
7. **Cross-links:** Comparaciones → glosario + tratamiento; glosario → tratamiento Chillán + servicio; chillan patologías → glosario + servicio
8. **FAQPage schema:** Ya presente en todas las comparaciones y glosario; contenido específico por página

### Candidatos a consolidación (para Gonzalo)

1. **`/evaluacion-fonoaudiologica-infantil-chillan`** vs **`/servicios/evaluacion-fonoaudiologica`** (frozen Lote 2):
   - Posible overlap: ambas son evaluación completa de lenguaje y habla
   - Diferenciación aplicada: una es geo Chillán infantil específica; otra es servicio general sin geo
   - Evaluar post-Lote 6 si vale la pena dos páginas o consolidar en una sola con variaciones geo
   - Por ahora se mantienen separadas con cross-links claros

### Métricas a monitorear (GSC)

**Periodo de medición:** 14-21 días post-indexación (desde 2026-10-11)

**KPIs Lote 6:**
1. **CTR general del sitio:** objetivo > 1,8% (baseline 1,66%)
2. **Impresiones páginas 0-imp:** objetivo > 10 imp cada una en 21 días (baseline 0, activación)
3. **CTR `/comparaciones/*` (hub + 3 hijas):** objetivo > 2,5% (nuevas, query "diferencia entre")
4. **CTR glosario optimizados (8 términos):** objetivo > 2,5% (definiciones snippet)
5. **CTR `/recursos/senales-alerta`:** objetivo > 3% (checklist por edad)
6. **CTR hubs (`/chillan`, `/sintomas`):** objetivo > 2% (activación)
7. **Clics totales:** objetivo estable o +5% sobre baseline 85 clics/90d (páginas nuevas sumando)

**URLs a seguir de cerca:**
- `/comparaciones/dislalia-vs-trastorno-fonologico` (esperado 1-2 imp iniciales, CTR 2,5%)
- `/comparaciones/tel-vs-retraso-del-lenguaje` (esperado 1-2 imp, CTR 2,5%)
- `/comparaciones/retraso-del-habla-vs-retraso-del-lenguaje` (esperado 1-2 imp, CTR 2,5%)
- Glosario `/trastorno-fonologico`, `/retraso-lenguaje`, `/conciencia-fonologica` (esperado 2-5 imp cada uno, snippets)
- `/recursos/senales-de-alerta-del-lenguaje-y-habla` (esperado 5-10 imp, checklist)
- `/servicios/estimulacion-temprana-del-lenguaje-chillan` (esperado 3-5 imp, servicio profesional)
- `/contacto-fonoaudiologa-chillan` (esperado 2-3 imp, contacto local)
- `/voz-online/tratamiento-disfonia-online` (esperado 3-5 imp, query "disfonía tratamiento")

### Siguientes pasos

1. **Post-deploy:**
   - Solicitar indexación manual en GSC para las 30+ URLs optimizadas (comparaciones, glosario, servicios, hubs)
   - Validar que los cambios de metadata se reflejan en SERPs (inspeccionar URL)
   - Verificar que tablas comparativas renderizan correctamente en mobile

2. **Monitoreo:**
   - Revisar GSC en 7 días (primeras impresiones de páginas 0-imp)
   - Revisar GSC en 14-21 días (medición completa activación)
   - Comparar impresiones 0 → X para cada página optimizada
   - Monitorear si query "diferencia entre X y Y" captura comparaciones

3. **Ideas Lote 7 (post-21d, esperar medición):**
   - Si páginas 0-imp siguen sin impresiones: revisar canonical, sitemap, estructura de URL
   - Si `/comparaciones` activa bien: considerar más comparaciones (ej. "apraxia vs dislalia", "trastorno fonológico vs retraso del habla")
   - Si glosario snippets capturan: añadir DefinedTerm schema explícito (no presente en formato actual)
   - Revisar candidato consolidación `/evaluacion-fonoaudiologica-infantil-chillan` vs `/servicios/evaluacion-fonoaudiologica`
   - Otras páginas sitemap con 0 imp aún no tocadas (si las hay)

---

## 2026-10-09: SEO Lote 5 — Recursos hub, TEA comunicación, páginas de baja visibilidad y nuevo glosario

### Contexto

**Datos GSC (90 días 2026-07-11 al 2026-10-08):**
- **82 clics totales**
- **5.004 impresiones**
- **CTR promedio: 1,6%**
- Posición promedio: 8,0

**Datos últimos 7 días (2026-10-02 al 10-08):** 2 clics / 521 imp / pos 8,1 vs 7 días previos (9-25 al 10-01): 9 clics / 589 imp / pos 8,2

**Páginas congeladas (Lotes 1-4):** Home, pilar infantil, todos los recursos, agendar-hora, servicios principales, sobre-katia, todos los tratamientos previos (TEL, dislalia, trastorno fonológico, retraso del lenguaje, apraxia), glosario/tel/dislalia/dislexia, todos /chillan/* excepto tea-comunicacion, todos /sintomas/* excepto mi-hijo-no-comprende, todas /voz-online/*.

**Problema detectado:** 
1. `/recursos` (43 imp, pos 11.8, 1 click): hub sin schema CollectionPage ni intro optimizada para "guías/recursos fonoaudiología infantil padres".
2. `/chillan/tea-comunicacion` (18 imp, pos 9, 0 clicks): query "katya dominguez" aterriza aquí; necesita diferenciación vs servicio general TEA, title/description para padres buscando "comunicación lenguaje niños TEA/autismo Chillán", FAQs específicas.
3. **Páginas de baja visibilidad (1-7 imp cada una):** test-de-lenguaje, terapia-del-habla, evaluacion-del-lenguaje, conciencia-fonologica (servicios Chillán), retraso-del-habla (tratamiento), mi-hijo-no-comprende (síntoma) — algunas sin diferenciación clara vs páginas congeladas.
4. **Queries logopeda:** "logopeda" (35 imp), "logopedia" (27), "logopeda infantil" (5) aterrizan en home con 0 clicks — necesitan página glosario explicando término España vs Chile.

**Objetivo:** Sharpear hub recursos con schema, diferenciar TEA local, optimizar páginas de baja visibilidad con titles/descriptions únicos (o marcar consolidación si canibalizan), capturar queries "logopeda" con nuevo glosario.

### Páginas optimizadas

#### 1. `/recursos` — Hub recursos padres
**Métricas GSC previas:** 43 imp, pos 11.8, 1 click

**Cambios:**
- **Title:** `"Guías lenguaje infantil | Recursos para padres Chillán"` → `"Recursos y Guías Fonoaudiología Infantil | Padres Chillán"`
- **Description:** Expandida con "Guías prácticas de fonoaudiología infantil para padres en Chillán: hitos del lenguaje por edad, señales de alerta, estimulación en casa y preparación para la primera consulta. Todo gratuito."
- **H1:** `"Recursos para padres"` → `"Recursos y guías para padres"`
- **Intro:** Reescrita con "Guías prácticas de fonoaudiología infantil para padres en Chillán: cuándo preocuparse, cómo estimular en casa y qué esperar de la evaluación fonoaudiológica."
- **Keywords:** Añadido "recursos fonoaudiología padres Chillán", "guías fonoaudiología infantil", "recursos padres fonoaudióloga"
- **Schema:** Añadido `CollectionPage` JSON-LD con hasPart apuntando a cada guía (hitos, señales alerta, estimular en casa, primera evaluación)

**Objetivo CTR:** > 3% en 21 días (hub debe convertir mejor con schema y descripción específica)

---

#### 2. `/chillan/tea-comunicacion` — Landing local TEA
**Métricas GSC previas:** 18 imp, pos 9, 0 clicks (query "katya dominguez" aterriza aquí)

**Cambios:**
- **Title override:** `"TEA y autismo Chillán | Comunicación infantil"` → `"Comunicación y Lenguaje en Niños con TEA | Chillán"`
- **Description override:** Mejorada "Comunicación y lenguaje en niños con TEA/autismo en Chillán: apoyo fonoaudiológico presencial para lenguaje funcional, pragmática y habilidades sociales. 40% tiene retraso significativo. Agenda WhatsApp."
- **FAQs específicas:** Añadidas 3 preguntas al schema FAQPage: "¿Qué trabaja la fonoaudióloga con niños con TEA en Chillán?", "¿A qué edad conviene iniciar terapia fonoaudiológica en niños con TEA?", "¿El tratamiento es solo para niños con TEA que no hablan?"
- **Glosario link:** Actualizado de `/glosario` genérico a `/glosario/tea` (definición específica)
- **Objetivo:** Claramente diferenciado de `/servicios/tea-trastorno-espectro-autista` (local Chillán, práctico, señales + agendar vs servicio general nacional)

**Objetivo CTR:** > 3% en 21 días (posición 9, diferenciación local + FAQs específicas deben capturar query)

---

#### 3. Páginas de baja visibilidad — Diferenciación y optimización

##### `/servicios/test-de-lenguaje-infantil-chillan`
**Métricas GSC previas:** < 7 imp

**Cambios:**
- **Title:** `"Test de Lenguaje para Niños en Chillán | Evaluación Formal"` → `"Test de Lenguaje Infantil en Chillán | TECAL, TEPROSIF-R, STSG"`
- **Description:** Más específica con nombres de test "TEPROSIF-R fonología, TECAL comprensión, STSG gramática. Informe válido para PIE y escuelas de lenguaje."
- **Keywords:** Añadido "test de lenguaje infantil Chillán", "TECAL Chillán", "TEPROSIF-R Chillán", "test lenguaje PIE", "informe fonoaudiológico PIE"
- **Objetivo:** Intent claro = aplicación formal de test (diferente de evaluación general)

**Decisión:** **Se mantiene independiente** — intent distinto (test formales TECAL/TEPROSIF vs evaluación fonoaudiológica integral).

---

##### `/servicios/evaluacion-del-lenguaje-infantil-chillan`
**Métricas GSC previas:** < 7 imp

**Cambios:**
- **Title:** `"Evaluación de lenguaje infantil | Niño habla poco Chillán"` → `"Evaluación Lenguaje Infantil Chillán | Vocabulario y Comprensión"`
- **Description:** Reforzada diferencia con evaluación fonoaudiológica integral: "Evaluación específica del lenguaje (no habla) en Chillán: vocabulario, comprensión, frases, morfosintaxis. Para niños que hablan poco, no arman frases o entienden menos. Con informe."
- **Keywords:** Añadido "evaluación lenguaje expresivo comprensivo", "vocabulario niños Chillán", "niño habla poco evaluación"
- **Objetivo:** Diferenciarse como evaluación **específica del lenguaje** (no habla/voz/deglución)

**Decisión:** **Se mantiene independiente** — intent distinto vs `/servicios/evaluacion-fonoaudiologica` (general, incluye habla/voz/deglución). Cross-links claros entre ambas en contenido.

---

##### `/servicios/terapia-del-habla-infantil-chillan`
**Métricas GSC previas:** < 7 imp

**Cambios:**
- **Title:** `"Terapia del Habla Infantil en Chillán | Fonoaudióloga Especialista"` → `"Terapia del Habla Infantil Chillán | Articulación y Pronunciación"`
- **Description:** Clarificada diferencia habla vs lenguaje: "Terapia del habla (no lenguaje) en Chillán: articulación, pronunciación, claridad, fluidez. Tratamiento presencial de cómo produce los sonidos. Fonoaudióloga infantil."
- **Keywords:** Añadido "terapia del habla infantil Chillán", "articulación niños Chillán", "pronunciación infantil", "claridad del habla", "terapia articulatoria"
- **Objetivo:** Diferenciarse como terapia **del habla** (articulación, claridad) vs terapia de lenguaje (vocabulario, frases)

**Decisión:** **Se mantiene independiente** — intent distinto vs `/servicios/trastornos-del-habla` (condiciones específicas vs proceso terapéutico).

---

##### `/servicios/conciencia-fonologica-chillan`
**Métricas GSC previas:** < 7 imp

**Cambios:**
- **Title:** `"Conciencia Fonológica en Niños | Fonoaudióloga en Chillán"` → `"Conciencia Fonológica Niños Chillán | Base para Leer y Escribir"`
- **Description:** Reforzada "Evaluación y estimulación de conciencia fonológica en Chillán: habilidad clave para lectoescritura exitosa. Rimas, sílabas, fonemas. Fonoaudióloga infantil presencial."
- **Keywords:** Añadido "conciencia fonológica Chillán", "estimulación conciencia fonológica", "base lectoescritura", "rimas niños Chillán", "fonoaudióloga lectura"

**Decisión:** **Se mantiene independiente** — intent único (pre-lectoescritura, habilidad fonológica específica).

---

##### `/tratamientos/retraso-del-habla-chillan`
**Métricas GSC previas:** < 7 imp

**Cambios:**
- **Title:** `"Terapia Retraso del Habla en Niños | Chillán"` → `"Retraso del Habla Chillán | Niño no se le entiende al hablar"`
- **Description:** Wording padres "Tratamiento retraso del habla en niños en Chillán: cuando habla poco, se le entiende mal o articula con dificultad. Evaluación y terapia presencial. Mejoramos claridad."
- **Keywords:** Añadido "niño no se le entiende al hablar", "claridad del habla niños"

**Decisión:** **Se mantiene independiente** — intent distinto vs `/tratamientos/retraso-del-lenguaje-chillan` (frozen). **Habla vs lenguaje son áreas diferentes:** habla = producción/articulación/claridad; lenguaje = vocabulario/frases/comprensión. No es canibalización.

---

##### `/sintomas/mi-hijo-no-comprende-chillan`
**Métricas GSC previas:** < 7 imp

**Cambios:**
- **Title:** `"¿Mi hijo no comprende? | Señales Chillán"` → `"Mi hijo no comprende bien | Lenguaje comprensivo Chillán"`
- **Description:** Diferenciada de instrucciones simples: "Si tu hijo no comprende preguntas, relatos o conversaciones para su edad (más allá de instrucciones simples), conoce señales de alerta. Consulta fonoaudióloga Chillán."
- **Keywords:** Añadido "niño no entiende preguntas", "lenguaje comprensivo"
- **Objetivo:** Intento leve de diferenciación vs `/sintomas/nino-no-entiende-instrucciones-chillan` (frozen) — esta página es comprensión general (preguntas, relatos); la congelada es instrucciones específicas

**Decisión:** **Candidato a consolidación** — overlap significativo con `/sintomas/nino-no-entiende-instrucciones-chillan`. Gonzalo debe evaluar si vale la pena mantener ambas o consolidar en una sola página "comprensión/instrucciones". Diferenciac leve aplicada en copy para medir si captura query distinta ("no comprende" general vs "no entiende instrucciones" específica).

---

#### 4. `/glosario/logopeda` — Nuevo término (captura queries España)
**Métricas GSC previas:** Queries existentes en home: "logopeda" (35 imp), "logopedia" (27), "logopeda infantil" (5), 0 clicks

**Cambios:**
- **Nueva página creada:** `/glosario/logopeda`
- **Title:** `"¿Qué es Logopeda? | Logopedia vs Fonoaudiología"`
- **Description:** `"Logopeda y logopedia son términos usados en España para lo que en Chile llamamos fonoaudiólogo y fonoaudiología. Misma profesión, nombres diferentes."`
- **Keywords:** `"logopeda"`, `"logopedia"`, `"logopeda infantil"`, `"diferencia logopeda fonoaudiólogo"`, `"logopeda España Chile"`
- **Contenido:** Definición breve explicando que logopeda = término España, fonoaudiólogo = término Chile/Latinoamérica. Misma formación, distinto nombre. Si estás en Chile buscas "fonoaudiólogo infantil Chillán".
- **Links internos:** A `/fonoaudiologa-ninos-chillan` (pilar) y `/agendar-hora-fonoaudiologo-infantil-chillan` (CTA). Añadir links **desde** esta página hacia frozen está OK; no editamos las frozen para linkear a esta.
- **Sitemap:** Ya incluido automáticamente vía `getGlosarioTermUrls()` en `app/sitemap.ts`

**Objetivo CTR:** > 2% en 21 días (capturar queries "logopeda" que buscan información desde España/otros países y explicar nomenclatura Chile)

---

### Candidatos a consolidación (para Gonzalo)

1. **`/sintomas/mi-hijo-no-comprende-chillan`** vs **`/sintomas/nino-no-entiende-instrucciones-chillan`** (frozen):
   - Overlap significativo en intent: ambas sobre comprensión infantil.
   - Diferenciación leve aplicada: "no comprende" = general (preguntas, relatos); "no entiende instrucciones" = específico (seguir órdenes).
   - Evaluar post-Lote 5 si vale la pena dos páginas o consolidar en una sola.

### Otras mejoras transversales

1. **Schema CollectionPage en hub:** `/recursos` ahora tiene schema que lista las 4 guías como hasPart (mejor señal para Google sobre estructura de contenido).
2. **FAQs específicas TEA:** Añadidas al schema existing de `/chillan/tea-comunicacion` (3 preguntas únicas sobre pragmática, intervención temprana, perfiles verbales/no verbales).
3. **Diferenciación habla vs lenguaje reforzada:** En titles/descriptions de evaluacion-del-lenguaje, terapia-del-habla, retraso-del-habla clarificamos que lenguaje ≠ habla (vocabulario/frases vs articulación/sonidos).
4. **Cross-links desde páginas nuevas:** logopeda glosario linkea a pilar y agendar; servicios Chillán ya tienen links a evaluacion general/terapias principales (no editamos frozen para linkear desde ellas).

### Métricas a monitorear (GSC)

**Periodo de medición:** 14-21 días post-indexación (desde 2026-10-09)

**KPIs Lote 5:**
1. **CTR general del sitio:** objetivo > 1,8% (baseline 1,6%)
2. **CTR `/recursos`:** objetivo > 3% (baseline 1 click/43 imp ≈ 2,3% — mejorar con schema y descripción)
3. **CTR `/chillan/tea-comunicacion`:** objetivo > 3% (baseline 0%, pos 9 — FAQs + diferenciación local deben activar)
4. **CTR `/glosario/logopeda`:** objetivo > 2% (nueva, capturar 35+27+5 = 67 imp totales de queries "logopeda")
5. **Impresiones páginas de baja visibilidad:** objetivo +50% sobre baseline < 7 imp (optimización de titles debe subir visibilidad)

**URLs a seguir de cerca:**
- `/recursos` (43 imp → esperado 1-2 clics con CTR 3%)
- `/chillan/tea-comunicacion` (18 imp → esperado 1 clic con CTR 3%)
- `/glosario/logopeda` (nueva, esperado capturar queries "logopeda*" con ~1-2 clics iniciales)
- `/servicios/test-de-lenguaje-infantil-chillan` (< 7 imp → medir si sube con titles específicos de test TECAL/TEPROSIF)
- `/tratamientos/retraso-del-habla-chillan` (< 7 imp → medir si captura queries "niño no se le entiende" diferenciado de retraso lenguaje)

**Consolidación candidato a revisar:**
- `/sintomas/mi-hijo-no-comprende-chillan` vs `/sintomas/nino-no-entiende-instrucciones-chillan`: revisar en 21 días si hay diferenciación de queries o si consolidan en una sola página.

### Siguientes pasos

1. **Post-deploy:**
   - Solicitar indexación manual en GSC para 9 URLs optimizadas + 1 nueva (logopeda)
   - Validar que los cambios de metadata se reflejan en SERPs (inspeccionar URL)
   - Verificar schema CollectionPage de recursos en validador Google

2. **Monitoreo:**
   - Revisar GSC en 7 días (tendencia temprana de impresiones en páginas de baja visibilidad)
   - Revisar GSC en 14-21 días (medición completa CTR + queries capturadas por logopeda)
   - Evaluar candidato consolidación mi-hijo-no-comprende vs nino-no-entiende-instrucciones

3. **Ideas Lote 6 (futuras, post-21d):**
   - Si páginas baja visibilidad no suben: considerar noindex o redirect a página principal similar (si confirma canibalización post-data).
   - Si `/glosario/logopeda` captura bien queries "logopeda*": considerar otros términos internacionales (ej. "speech therapist" redirigido a pilar con anchor en idioma).
   - Revisar otras páginas `/servicios/*-chillan` no tocadas en Lotes 1-5 con > 10 imp sin clics.

---

## 2026-10-08: SEO Lote 4 — Dislalia, tartamudez, lectoescritura, apraxia, síntomas e informe PIE

### Contexto

**Datos GSC (90 días 2026-07-10 al 2026-10-07):**
- **81 clics totales**
- **4.923 impresiones**
- **CTR promedio: 1,65%**
- Posición promedio: 8,0

**Datos últimos 7 días completos (30 sep–6 oct):** 5 clics / 577 imp vs 7d previos (23–29 sep): 10 / 579 imp

**Problemas detectados:**
1. **Canibalización dislalia:** 3 páginas (`/tratamientos/dislalia-infantil-chillan` 35 imp/0 clicks pos 22.6, `/chillan/dislalia` 13 imp pos 20.5, `/glosario/dislalia` 12 imp pos 8.3) compitiendo sin intents diferenciados.
2. **Tartamudez:** `/sintomas/nino-tartamudea-chillan` (41 imp/2 clicks pos 9.6) necesita match con queries de padres ("tartamudez en niños de 2 a 3 años"); `/chillan/disfemia` (38 imp/6 clicks pos 5) va bien, solo light touch.
3. **Lectoescritura/dislexia cluster sin diferenciación:** `/servicios/dificultades-lectoescritura` (48 imp/1 click pos 6.5 — snippet opportunity), `/chillan/dislexia` (52 imp pos 15.7), `/chillan/lectoescritura` (10 imp pos 12.7), `/glosario/dislexia` (11 imp).
4. **Apraxia:** `/tratamientos/apraxia-del-habla-infantil-chillan` (20 imp pos 8.8) y `/chillan/apraxia-del-habla` (16 imp/2 clicks pos 4.5 — light touch en esta).
5. **Informe PIE:** `/servicios/informe-fonoaudiologico-pie-chillan` (88 imp/3 clicks pos 6.7) — query principal "informe fonoaudiológico" pos 11.
6. **Síntomas snippets:** `/sintomas/hijo-habla-poco-edad-chillan` (36 imp pos 4.1/1 click) y `/sintomas/nino-pronuncia-mal-chillan` (19 imp pos 12.7) necesitan titles como búsquedas de padres.
7. **Servicios therapy:** `/servicios/terapia-lenguaje-infantil` (33 imp pos 14.8, query "especialista en terapia de lenguaje para niños") y `/servicios/trastornos-del-habla` (12 imp pos 48.6) necesitan sharpen.
8. **Primera evaluación:** `/recursos/primera-evaluacion-fonoaudiologica-infantil` (27 imp, 13 en últimos 7d, pos 8.5) — query "qué esperar en la primera evaluación fonoaudiológica de tu hijo".

**Objetivo:** Diferenciar intents en clusters (dislalia, lectoescritura), mejorar titles/descriptions con wording de padres, añadir FAQ donde falte, cross-links estratégicos y evitar canibalización.

### Páginas optimizadas

#### 1. `/tratamientos/dislalia-infantil-chillan` — Página principal de tratamiento dislalia
**Métricas GSC previas:** 35 imp, 0 clics, pos 22.6

**Cambios:**
- **Title:** `"Tratamiento Dislalia Infantil | Chillán"` → `"Tratamiento Dislalia Infantil Chillán | Terapia Pronunciación"`
- **Description:** Añadido "postítulo en trastornos fonológicos", más específica con rotacismo/sigmatismo
- **Keywords:** Añadido "tratamiento dislalia Chillán", "problemas articulación"
- **Cross-link section:** Añadido texto explicativo clarificando que **esta es la página principal de tratamiento**, con links diferenciados a `/glosario/dislalia` (definición corta) y `/chillan/dislalia` (señales locales)

**Objetivo CTR:** > 2% en 21 días (subir desde pos 22.6)

---

#### 2. `/glosario/dislalia` — Definición breve que canaliza a tratamiento
**Métricas GSC previas:** 12 imp, pos 8.3

**Cambios:**
- **Title:** `"¿Qué es la Dislalia? | Causas, Síntomas y Tratamiento"` → `"Definición Dislalia | ¿Qué es y cómo se trata?"`
- **Description:** Reforzado como "definición breve", añadido "diferencia dislalia y trastorno fonológico"
- **Keywords:** Añadido "definición dislalia", "qué significa dislalia", "diferencia dislalia y trastorno fonológico"
- **CTA box prominente:** Añadido box rose-50 destacado al inicio con "→ Si buscas **tratamiento de dislalia en Chillán**, ve a:" con links prominentes a `/tratamientos/dislalia-infantil-chillan` (principal, negrita), `/chillan/dislalia` (señales), `/agendar-*`
- **Objetivo:** Página de glosario (definición) que funnela a las páginas de tratamiento, no compite

**Objetivo CTR:** > 3% en 21 días

**Decisión canibalización:** **Se mantienen las 3 páginas independientes** con intents diferenciados: `/glosario/dislalia` = definición breve → `/tratamientos/dislalia-infantil-chillan` = tratamiento especializado principal → `/chillan/dislalia` = señales locales específicas de cuándo llevar. Cross-links claros entre ellas.

---

#### 3. `/chillan/dislalia` — Señales locales (patologias.ts)
**Métricas GSC previas:** 13 imp, pos 20.5

**Cambios:**
- **Title override:** Añadido `"Dislalia en Chillán | Señales y cuándo consultar"`
- **Description override:** `"¿Tu hijo omite sonidos o dice 'tasa' por casa? Señales de dislalia por edad en Chillán. Evaluación presencial con fonoaudióloga especialista. Agenda por WhatsApp."`
- **Objetivo:** Diferenciarse como página de señales locales, complementa tratamiento

**Objetivo CTR:** > 2,5% en 21 días

---

#### 4. `/sintomas/nino-tartamudea-chillan` — Wording padres + FAQ edad
**Métricas GSC previas:** 41 imp, 2 clicks, pos 9.6

**Cambios:**
- **Title:** `"Mi hijo tartamudea | Evaluación Chillán"` → `"Mi hijo tartamudea | ¿Es normal o preocupante? Chillán"`
- **Description:** Añadido edad específica "2-3 años", "cuándo es disfluencia normal y cuándo consultar"
- **Keywords:** Añadido "tartamudez en niños de 2 a 3 años", "disfluencia normal"
- **FAQ ampliado:** +2 preguntas: "¿Qué tipo de disfluencias son normales en niños pequeños?" (repetir palabras enteras sin tensión vs repeticiones de sonidos con esfuerzo), "¿A qué edad debería preocuparme?" (guidance general sin números específicos)
- **Cross-link:** Añadido link a `/chillan/disfemia`

**Objetivo CTR:** > 4% en 21 días (capturar queries padres con hijos 2-3 años)

---

#### 5. `/servicios/dificultades-lectoescritura` — Snippet opportunity
**Métricas GSC previas:** 48 imp, 1 click, pos 6.5

**Cambios:**
- **Title:** `"Dificultades de Lectura y Escritura en Chillán | Fonoaudióloga"` → `"Dificultades de Lectura y Escritura Chillán | Fonoaudiología"`
- **Description:** Más específica "conciencia fonológica, decodificación, fluidez y comprensión lectora. Base del lenguaje oral para leer y escribir"
- **Keywords:** Añadido "comprensión lectora niños", cambiado "dislexia tratamiento Chillán" por "conciencia fonológica Chillán" (diferenciación)
- **FAQ ampliado:** +1 pregunta "¿Qué relación tiene la lectura con el lenguaje oral?" (explicación bases lingüísticas)

**Objetivo CTR:** > 5% en 21 días (posición top 6 debe convertir más, snippet opportunity)

---

#### 6. `/chillan/dislexia` — Evaluación dislexia Chillán (patologias.ts)
**Métricas GSC previas:** 52 imp, pos 15.7

**Cambios:**
- **Title override:** Añadido `"Dislexia y Fonoaudiología Chillán | Evaluación Lectura"`
- **Description override:** `"La dislexia tiene base en lenguaje oral (conciencia fonológica). Evaluación fonoaudiológica en Chillán para dificultades de lectura y bases del lenguaje. Agenda por WhatsApp."`
- **Objetivo:** Diferenciarse como página de evaluación/tratamiento local de dislexia vs servicio general de lectoescritura

**Objetivo CTR:** > 2% en 21 días, subir ranking con query "fonoaudiologia dislexia"

---

#### 7. `/chillan/lectoescritura` — Base lenguaje (patologias.ts)
**Métricas GSC previas:** 10 imp, pos 12.7

**Cambios:**
- **Title override:** Añadido `"Dificultades de Lectoescritura Chillán | Base Lenguaje"`
- **Description override:** `"Problemas de lectura o escritura suelen tener base en lenguaje oral. Evaluación y tratamiento fonoaudiológico en Chillán para conciencia fonológica y lectoescritura. WhatsApp."`
- **Objetivo:** Enfoque en bases del lenguaje oral, complementa servicio general

**Objetivo CTR:** > 2,5% en 21 días

---

#### 8. `/glosario/dislexia` — Definición dislexia (terminos.ts)
**Métricas GSC previas:** 11 imp

**Cambios:**
- **metaTitle:** `"¿Qué es la Dislexia? | Lectura, Lenguaje y Fonoaudiología"` → `"Definición Dislexia | ¿Qué es y cómo ayuda la fonoaudiología?"`
- **metaDescription:** Reforzado "definición de dislexia", "señales, diferencias"
- **keywords:** Añadido "dislexia definición", "fonoaudiología dislexia"
- **subtitle:** Añadido "Definición breve:"
- **Objetivo:** Claramente definición que explica rol de fonoaudiología

**Objetivo CTR:** > 3% en 21 días

**Decisión canibalización lectoescritura:** **Se mantienen las 4 páginas independientes** con intents diferenciados: `/glosario/dislexia` = definición → `/chillan/dislexia` = evaluación/tratamiento dislexia local → `/servicios/dificultades-lectoescritura` = servicio general de lectoescritura → `/chillan/lectoescritura` = base lenguaje oral. Cross-links entre ellas.

---

#### 9. `/tratamientos/apraxia-del-habla-infantil-chillan` — Tratamiento apraxia
**Métricas GSC previas:** 20 imp, pos 8.8

**Cambios:**
- **Title:** `"Apraxia del Habla Infantil | Tratamiento Chillán"` → `"Tratamiento Apraxia del Habla Infantil Chillán | CAS"`
- **Description:** Más específica "errores inconsistentes, esfuerzo visible al hablar. Evaluación diferencial y terapia de aprendizaje motor presencial"
- **Keywords:** Añadido "tratamiento apraxia habla Chillán", "errores inconsistentes habla"

**Objetivo CTR:** > 3% en 21 días

**Nota:** `/chillan/apraxia-del-habla` (16 imp, 2 clicks, pos 4.5) ya funciona bien — NO se editó (light touch, mantener performer).

---

#### 10. `/servicios/informe-fonoaudiologico-pie-chillan` — Informe PIE colegio
**Métricas GSC previas:** 88 imp, 3 clicks, pos 6.7 (query "informe fonoaudiológico" pos 11)

**Cambios:**
- **Title:** `"Informe Fonoaudiológico PIE y Escuelas de Lenguaje — Chillán | Katia Domínguez"` → `"Informe Fonoaudiológico para PIE Chillán | Colegio Decreto 170"`
- **Description:** Match query exacta "informe fonoaudiológico para PIE", añadido "informe para colegio"
- **Keywords:** Añadido "informe fonoaudiológico para PIE", "informe para colegio"
- **FAQ ampliado:** +1 pregunta "¿El informe es válido para cualquier colegio en Chillán?" (sí, Decreto 170 válido toda región)

**Objetivo CTR:** > 5% en 21 días (posición 6.7 top, query específica "informe fonoaudiológico para PIE")

---

#### 11. `/sintomas/hijo-habla-poco-edad-chillan` — Snippet wording padres
**Métricas GSC previas:** 36 imp, pos 4.1, 1 click

**Cambios:**
- **Title:** `"Mi hijo de 2 años habla poco | Chillán"` → `"Mi hijo de 2 años habla poco: ¿es normal? | Chillán"`
- **Description:** Más específica con pregunta directa "¿Tu hijo de 2 años habla poco o dice pocas palabras?", añadido "qué hacer mientras tanto"
- **Keywords:** Añadido "mi hijo de 2 años habla poco", "hijo habla poco para su edad"

**Objetivo CTR:** > 6% en 21 días (posición top 4 debe convertir muy bien)

**Cross-links:** Ya enlaza bien a `/tratamientos/retraso-del-lenguaje-chillan` (frozen), no se alteró ese link.

---

#### 12. `/sintomas/nino-pronuncia-mal-chillan` — Wording "no se le entiende"
**Métricas GSC previas:** 19 imp, pos 12.7

**Cambios:**
- **Title:** `"Mi hijo no pronuncia bien | Fonoaudiología Chillán"` → `"Mi hijo no se le entiende al hablar | Pronuncia mal Chillán"`
- **Description:** Wording coloquial padres "habla como bebé o no se le entiende a los 3-4 años"
- **Keywords:** Añadido "mi hijo no se le entiende al hablar", "habla como bebé"

**Objetivo CTR:** > 4% en 21 días (capturar wording específico padres)

**Cross-links:** Ya enlaza bien a `/tratamientos/dislalia-infantil-chillan` y `/tratamientos/trastorno-fonologico-chillan` (ambos frozen), no se alteraron esos links.

---

#### 13. `/servicios/terapia-lenguaje-infantil` — Especialista niños
**Métricas GSC previas:** 33 imp, pos 14.8 (query "especialista en terapia de lenguaje para niños")

**Cambios:**
- **Title:** `"Terapia de Lenguaje en Chillán | Fonoaudióloga Infantil"` → `"Terapia de Lenguaje Infantil Chillán | Especialista Niños"`
- **Description:** Captura query exacta "Especialista en terapia de lenguaje para niños en Chillán"
- **Keywords:** Añadido "especialista en terapia de lenguaje para niños"

**Objetivo CTR:** > 3% en 21 días (subir desde pos 14.8 con query match)

---

#### 14. `/servicios/trastornos-del-habla` — Sharpen title
**Métricas GSC previas:** 12 imp, pos 48.6

**Cambios:**
- **Title:** `"Tratamiento de Trastornos del Habla en Chillán | Dislalia, Pronunciación"` → `"Trastornos del Habla Chillán | Dislalia, Articulación"`
- **Description:** Añadido "postítulo en trastornos fonológicos", más específica con apraxia y disartria
- **Keywords:** Añadido "trastornos fonológicos Chillán", "articulación del habla infantil"

**Objetivo CTR:** > 2% en 21 días (muy bajo ranking, optimización de base)

---

#### 15. `/recursos/primera-evaluacion-fonoaudiologica-infantil` — Match query
**Métricas GSC previas:** 27 imp (13 en últimos 7d), pos 8.5

**Cambios:**
- **Title:** `"Primera Evaluación Fonoaudiológica Infantil | Qué Esperar"` → `"Qué esperar en la primera evaluación fonoaudiológica de tu hijo"`
- **Description:** Match query exacta "qué esperar en la primera evaluación fonoaudiológica de tu hijo", más detallada "(60-90 min), qué llevar, cómo es la sesión, qué incluye el informe y qué pasa después"
- **Keywords:** Añadido "qué esperar en la primera evaluación fonoaudiológica", "qué esperar evaluación fonoaudiológica de tu hijo"

**Objetivo CTR:** > 4% en 21 días (rising, posición 8.5, capturar query long-tail)

**Cross-links:** Ya enlaza bien a servicios de evaluación, no se alteraron.

---

### Otras mejoras transversales

1. **Diferenciación de intents:** Cada cluster (dislalia, lectoescritura) tiene roles claros: glosario = definición → tratamiento = página principal → chillan = señales locales.
2. **Cross-links estratégicos:** Links claros entre páginas del mismo cluster con texto explicativo.
3. **Titles con wording de padres:** "mi hijo de 2 años habla poco", "no se le entiende al hablar", "¿es normal o preocupante?"
4. **Descriptions específicas:** Edad, señales concretas, capturan queries long-tail.
5. **FAQ con guidance general:** Sin inventar números, respuestas no-numéricas sobre cuándo preocuparse.

### Métricas a monitorear (GSC)

**Periodo de medición:** 14-21 días post-indexación

**KPIs Lote 4:**
1. **CTR general del sitio:** objetivo > 2% (baseline 1,65%)
2. **CTR `/sintomas/hijo-habla-poco-edad-chillan`:** objetivo > 6% (baseline pos 4.1, debe convertir muy bien)
3. **CTR `/servicios/dificultades-lectoescritura`:** objetivo > 5% (baseline pos 6.5, snippet opportunity)
4. **CTR `/servicios/informe-fonoaudiologico-pie-chillan`:** objetivo > 5% (baseline pos 6.7, query específica)
5. **CTR `/glosario/dislalia`:** objetivo > 3% (baseline pos 8.3, definición que funnela)
6. **Clics totales:** objetivo +15% sobre baseline de 81 clics/90d

**URLs a seguir de cerca:**
- `/tratamientos/dislalia-infantil-chillan` (35 imp/pos 22.6 → subir ranking con diferenciación)
- `/sintomas/hijo-habla-poco-edad-chillan` (36 imp/pos 4.1 → ~2 clics esperados con CTR 6%)
- `/servicios/dificultades-lectoescritura` (48 imp/pos 6.5 → ~2-3 clics con CTR 5%)
- `/servicios/informe-fonoaudiologico-pie-chillan` (88 imp → ~4-5 clics con CTR 5%)
- `/sintomas/nino-tartamudea-chillan` (41 imp → ~2 clics con CTR 4%)

### Siguientes pasos

1. **Post-deploy:**
   - Solicitar indexación manual en GSC para las 15 URLs optimizadas
   - Validar que los cambios de metadata se reflejan en SERPs (inspeccionar URL)
   - Verificar cross-links funcionan correctamente

2. **Monitoreo:**
   - Revisar GSC en 7 días (tendencia temprana)
   - Revisar GSC en 14-21 días (medición completa)
   - Comparar queries con 0 clics vs nuevas queries con clics
   - Monitorear si la diferenciación dislalia/lectoescritura reduce canibalización

3. **Ideas Lote 5 (basadas en datos, esperar post-21d):**
   - **Síntomas adicionales:** Revisar otros `/sintomas/*-chillan` con impresiones > 15 que no se tocaron en Lotes 1-4.
   - **Recursos bajo CTR:** Revisar `/recursos/*` con volumen que no se optimizaron aún.
   - **Queries emergentes:** Analizar GSC post-Lote 4 para identificar nuevas queries con impresiones pero sin clics.
   - **Glosario adicional:** Otros términos en `/glosario/[slug]` (terminos.ts) con > 10 imp que necesiten diferenciación o FAQ más robustas.

---

## 2026-10-07: SEO Lote 3 — TEL cannibalization, voz-online CTR y TEA

### Contexto

**Datos GSC (90 días al 2026-10-06):**
- **82 clics totales**
- **4.930 impresiones**
- **CTR promedio: 1,66%**
- Posición promedio: 8,0

**Datos últimos 7d (30 sep–6 oct):** 5 clics / 510 imp vs 7d previos 10 / 579 imp

**Problemas detectados:**
1. **Canibalización TEL:** 4 páginas compiten (`/tratamientos/tel-*-chillan` 161 imp/frozen, `/servicios/tel-*` 74 imp/frozen, `/glosario/tel` 52 imp/0 clicks pos 8.6, `/chillan/tel` 6 imp). Las dos primeras están congeladas (Lotes 1-2).
2. **Voz-online bajo CTR o 0 clics:** `/paralisis-cordal` (140 imp/6 clicks/4.29% CTR/pos 8.5 — mejor performer), `/higiene-vocal` (54 imp/2 clicks), `/rehabilitacion-vocal-profesionales` (26 imp/0 clicks/pos 11.9 — query "rehabilitacion de la voz en profesionales" pos 27.7), `/fatiga-vocal` (25 imp/0), `/nodulos-vocales` (22 imp/1), `/evaluacion-vocal` (19 imp/0/pos 5.6 — problema snippet), `/voz-ronca` (13 imp/0), `/terapia-vocal-docentes` (16 imp/2 clicks, light touch).
3. **TEA bajo CTR:** `/servicios/tea-*` (72 imp/0 clicks/pos 9.1) + `/chillan/tea-comunicacion` (17 imp/0/pos 8.8).
4. **URL encoding:** `/servicios/informe-fonoaudiol%C3%B3gico-pie-chillan` obtuvo 1 impresión — verificar redirect.

**Objetivo:** Diferenciar páginas TEL, mejorar CTR/FAQ en voz-online capturando queries específicas ("¿se cura?", "por qué se me cansa la voz", "rehabilitacion de la voz"), y optimizar TEA title/description para búsqueda padres Chillán.

### Páginas optimizadas

#### 1. `/glosario/tel` — Diferenciación TEL: definición breve
**Métricas GSC previas:** 52 imp, 0 clics, pos 8.6

**Cambios:**
- **Title:** `"¿Qué es el TEL? | Trastorno Específico del Lenguaje Explicado"` → `"Definición TEL (TDL) | Qué es el Trastorno del Desarrollo del Lenguaje"`
- **Description:** Reforzado como definición breve: "TEL o TDL: trastorno del neurodesarrollo que afecta lenguaje sin causa aparente. Diferencias con retraso simple. Definición breve, tipos y cuándo sospechar."
- **Keywords:** Añadido "definición TEL", "qué significa TEL", "diferencia TEL y retraso lenguaje"
- **Estructura:** Header con "Definición breve:" + CTA box rose-50 destacado "→ Si buscas **tratamiento TEL en Chillán**, ve a:" con links prominentes a `/tratamientos/tel-*-chillan` (principal), `/servicios/tel-*` (¿se cura?), `/agendar-*`
- **Objetivo:** Claramente una página de glosario (definición) que canaliza a las páginas de tratamiento, no compite con ellas

**Objetivo CTR:** > 2% en 21 días

**Decisión canibalización `/chillan/tel`:** **Se mantiene como página independiente** (no canonical). `/chillan/tel` tiene solo 6 imp/pos 6.2 (muy bajo volumen) y es una landing local con contenido único (señales específicas, CTA local, template patologias.ts con datos propios). No es un duplicado thin. El flujo queda: glosario (definición) → tratamiento Chillán (frozen, local) / servicio (frozen, ¿se cura?).

---

#### 2. `/voz-online/paralisis-cordal-rehabilitacion-online`
**Métricas GSC previas:** 140 imp, 6 clicks, CTR 4,29%, pos 8,5

**Cambios:**
- **Title:** `"Parálisis de Cuerda Vocal: Rehabilitación Online | Chile"` → `"Parálisis Cordal: Rehabilitación Vocal Online | ¿Se recupera?"`
- **Description:** Añadido stat "6-12 meses con terapia mejoran cierre glótico post-cirugía o viral. Fonoaudióloga especialista voz."
- **Keywords:** Añadido "parálisis cuerda vocal", "parálisis cordal", "fonoaudióloga especialista en voz"
- **FAQ ampliado:** +2 preguntas: "¿Qué ejercicios se hacen para parálisis cordal?" (empujes laríngeos, LSVT, VFE), "¿La parálisis de cuerda vocal se cura?" (6-12 meses)
- **Schema:** +FAQPage schema (antes solo MedicalWebPage)
- **Intro párrafo:** Reforzado "rehabilitación online altamente efectiva en 6-12 meses"
- **Cross-link:** Añadido link a hub `/voz-online/fonoaudiologa-de-voz-online`

**Objetivo CTR:** > 5% en 21 días (mantener performer top)

---

#### 3. `/voz-online/higiene-vocal-cuidado-voz`
**Métricas GSC previas:** 54 imp, 2 clicks, CTR 3,7%, pos 7,5

**Cambios:**
- **Title:** `"Higiene Vocal: Cómo Cuidar tu Voz | Fonoaudióloga Online Chile"` → `"Higiene Vocal: Cómo Cuidar tu Voz Todos los Días"`
- **Description:** "10 reglas de oro para cuidar tu voz: hidratación, evitar carraspear, descansos vocales. Asesoría fonoaudióloga especialista online para Chile."
- **Keywords:** Añadido "cómo cuidar la voz", "cuidado de la voz", "consejos voz profesionales"
- **FAQ ampliado:** +2 preguntas: "¿Qué alimentos son malos para la voz?", "¿Cómo descansar la voz correctamente?" (respuesta genérica)

**Objetivo CTR:** > 4% en 21 días

---

#### 4. `/voz-online/rehabilitacion-vocal-profesionales-voz`
**Métricas GSC previas:** 26 imp, 0 clicks, pos 11,9 (query "rehabilitacion de la voz en profesionales" pos 27,7)

**Cambios:**
- **Title:** `"Rehabilitación Vocal para Profesionales de la Voz | Online Chile"` → `"Rehabilitación de la Voz en Profesionales | Online Chile"`
- **Description:** Captura query exacta "rehabilitacion de la voz en profesionales": "¿Eres locutor, cantante o profesor y tu voz falla? Rehabilitación vocal online para recuperar resistencia y proyección."
- **Keywords:** Añadido "rehabilitacion de la voz en profesionales" (query exacta)
- **FAQ ampliado:** +2 preguntas: "¿Qué incluye la rehabilitación de la voz en profesionales?", "¿Puedo seguir trabajando durante la rehabilitación vocal?"

**Objetivo CTR:** > 3% en 21 días (capturar query pos 27.7)

---

#### 5. `/voz-online/fatiga-vocal-tratamiento-online`
**Métricas GSC previas:** 25 imp, 0 clicks, pos 8,9

**Cambios:**
- **Title:** `"Fatiga Vocal: Causas y Tratamiento Online | Chile"` → `"Fatiga Vocal: ¿Por qué se me cansa la voz? Tratamiento Online"`
- **Description:** Responde query directa "se me cansa la voz": "¿Llegas al viernes sin voz o te duele la garganta al hablar? Tratamiento online para fatiga vocal: respiración, técnica y proyección sin tensión."
- **Keywords:** Añadido "se me cansa la voz", "voz cansada tratamiento online"
- **FAQ ampliado:** +2 preguntas: "¿Por qué se me cansa la voz al final del día?", "¿Cuánto dura el tratamiento para fatiga vocal?" (respuesta genérica)

**Objetivo CTR:** > 4% en 21 días

---

#### 6. `/voz-online/nodulos-vocales-tratamiento-online`
**Métricas GSC previas:** 22 imp, 1 click, CTR 4,5%, pos 8,7

**Cambios:**
- **Title:** `"Nódulos Vocales: Tratamiento Online sin Cirugía | Chile"` → `"Nódulos Vocales: Tratamiento Online | ¿Se pueden curar sin cirugía?"`
- **Description:** "Tratamiento fonoaudiológico online para nódulos vocales. Terapia conservadora como primera línea antes de cirugía. Reduce tamaño y mejora calidad vocal."
- **Keywords:** Añadido "nodulos cuerdas vocales", "tratamiento nódulos sin cirugía"
- **FAQ ampliado:** +2 preguntas: "¿Cuánto tiempo tarda en mejorar un nódulo vocal con terapia?" (respuesta genérica), "¿Qué es mejor: operar o hacer terapia vocal?"

**Objetivo CTR:** > 5% en 21 días

---

#### 7. `/voz-online/evaluacion-vocal-online`
**Métricas GSC previas:** 19 imp, 0 clicks, pos 5,6 — **problema snippet crítico** (posición top 6 sin clics)

**Cambios:**
- **Title:** `"Evaluación Vocal Online | Diagnóstico de Voz Chile"` → `"Evaluación Vocal Online | ¿Qué incluye el diagnóstico de voz?"`
- **Description:** Más específica: "Evaluación fonoaudiológica de voz online: análisis acústico, perceptual (GRBAS), tiempos fonación e informe con plan de tratamiento. Todo Chile por videollamada."
- **Keywords:** Añadido "diagnóstico de voz", "análisis vocal Chile"
- **FAQ ampliado:** +2 preguntas: "¿Cuánto dura una evaluación vocal?" (respuesta genérica), "¿Necesito tener diagnóstico otorrino antes de la evaluación?"

**Objetivo CTR:** > 6% en 21 días (posición top debe convertir)

---

#### 8. `/voz-online/voz-ronca-causas-tratamiento`
**Métricas GSC previas:** 13 imp, 0 clicks, pos 10,0

**Cambios:**
- **Title:** `"Voz Ronca: Causas y Tratamiento Online | Fonoaudióloga Chile"` → `"Voz Ronca: ¿Por qué y qué hacer? Tratamiento Online Chile"`
- **Description:** "Ronquera persistente (>2 semanas) sin resfriado requiere evaluación. Causas: mal uso vocal, laringitis, reflujo, nódulos. Tratamiento fonoaudiológico online."
- **Keywords:** Añadido "por qué tengo la voz ronca", "disfonía tratamiento online"
- **FAQ ampliado:** +2 preguntas: "¿Qué hacer si tengo voz ronca todo el tiempo?", "¿La voz ronca crónica es grave?"

**Objetivo CTR:** > 3% en 21 días

---

#### 9. `/voz-online/terapia-vocal-docentes-profesores`
**Métricas GSC previas:** 16 imp, 2 clicks, CTR 12,5%, pos 7,5 — **light touch** (ya convierte bien)

**Cambios:**
- **Title:** `"Terapia Vocal para Docentes y Profesores | Online Chile"` → `"Terapia Vocal para Docentes Online | Salva tu voz de profesor"`
- **Description:** Stat ASHA "58% de docentes desarrollará trastorno de voz. Terapia fonoaudiológica online para profesores: técnica vocal, proyección sin gritar, prevención disfonía."
- **Keywords:** Añadido "voz profesores", "disfonía docente", "terapia voz profesores online"
- **FAQ ampliado:** +2 preguntas: "¿Cuánto dura la terapia vocal para profesores?" (respuesta genérica), "¿Qué pasa si no trato la disfonía docente?"

**Objetivo CTR:** > 13% en 21 días (mantener alta conversión)

---

#### 10. `/servicios/tea-trastorno-espectro-autista`
**Métricas GSC previas:** 72 imp, 0 clicks, pos 9,1

**Cambios:**
- **Title:** `"Terapia TEA Chillán | Comunicación y lenguaje autismo"` → `"Fonoaudiología TEA Chillán | Comunicación y lenguaje en autismo"`
- **Description:** Añadido stat 40%: "Apoyo fonoaudiológico para niños con autismo/TEA en Chillán: comunicación funcional, lenguaje expresivo y comprensión. 40% con retraso lenguaje. Evaluación presencial."
- **Keywords:** Añadido "autismo fonoaudiología Chillán", "lenguaje en TEA"
- **Cross-link:** Página ya linkeada con `/chillan/tea-comunicacion` (17 imp/0/pos 8.8) — ambas se mantienen separadas (local vs servicio general) con contenido diferenciado

**Objetivo CTR:** > 2,5% en 21 días

---

#### 11. Redirect URL encoding: `/servicios/informe-fonoaudiol%C3%B3gico-pie-chillan`
**GSC:** 1 impresión en variante con tilde

**Cambios:**
- Añadido redirect 301 en `next.config.ts` de `/servicios/informe-fonoaudiológico-pie-chillan` (con ó) → `/servicios/informe-fonoaudiologico-pie-chillan` (sin tilde, canónica)

**Objetivo:** Consolidar señales en URL canónica

---

### Otras mejoras transversales

1. **FAQPage schema:** Añadido en `/voz-online/paralisis-cordal-rehabilitacion-online` (antes solo tenía MedicalWebPage). Resto de páginas voz-online ya tenían FAQPage.
2. **Cross-links voz-online:** Todas las páginas voz-online ahora linkean al hub `/voz-online/fonoaudiologa-de-voz-online` en breadcrumbs.
3. **Keywords sin tilde:** Añadido "fonoaudióloga especialista en voz" (con tilde) + variantes sin tilde en keywords de voz-online.
4. **Titles con preguntas directas:** "¿Se recupera?", "¿Por qué se me cansa la voz?", "¿Por qué y qué hacer?", "¿Qué incluye el diagnóstico?" capturan intent informacional de búsquedas long-tail.
5. **Descriptions con stats concretos:** "6-12 meses", "58% de docentes", "40% con retraso lenguaje" agregan credibilidad y especificidad.

### Métricas a monitorear (GSC)

**Periodo de medición:** 14-21 días post-indexación

**KPIs Lote 3:**
1. **CTR general del sitio:** objetivo > 2,2% (baseline 1,66%)
2. **CTR `/glosario/tel`:** objetivo > 2% (baseline 0%, pos 8.6)
3. **CTR `/voz-online/evaluacion-vocal-online`:** objetivo > 6% (baseline 0%, pos 5.6 crítico)
4. **CTR `/voz-online/paralisis-cordal`:** objetivo > 5% (baseline 4.29%, mantener top performer)
5. **CTR `/servicios/tea-*`:** objetivo > 2,5% (baseline 0%, pos 9.1)
6. **Clics totales:** objetivo +20% sobre baseline de 82 clics/90d

**URLs a seguir de cerca:**
- `/voz-online/evaluacion-vocal-online` (19 imp/pos 5.6 → esperado 1 clic con CTR 6%)
- `/voz-online/rehabilitacion-vocal-profesionales-voz` (26 imp/pos 11.9 → esperado 1 clic si sube ranking con query match)
- `/servicios/tea-trastorno-espectro-autista` (72 imp → esperado 2 clics con CTR 2.5%)
- `/glosario/tel` (52 imp → esperado 1 clic con CTR 2%)

### Siguientes pasos

1. **Post-deploy:**
   - Solicitar indexación manual en GSC para las 11 URLs optimizadas
   - Validar que los cambios de metadata se reflejan en SERPs (inspeccionar URL)
   - Verificar redirect `informe-fonoaudiológico` → `informe-fonoaudiologico`

2. **Monitoreo:**
   - Revisar GSC en 7 días (tendencia temprana)
   - Revisar GSC en 14-21 días (medición completa)
   - Comparar queries con 0 clics vs nuevas queries con clics en voz-online

3. **Ideas Lote 4 (futuras, basadas en datos):**
   - **Tratamientos locales Chillán con volumen medio:** `/tratamientos/trastorno-fonologico-chillan` (frozen Lote 1, revisar post-21d)
   - **Recursos bajo CTR:** `/recursos/estimular-lenguaje-en-casa` (frozen Lote 2, revisar post-21d)
   - **Síntomas Chillán bajo CTR:** `/sintomas/nino-no-entiende-instrucciones-chillan` (frozen Lote 2), `/sintomas/mi-hijo-no-habla-bien-chillan` (frozen Lote 2), `/sintomas/hijo-no-arma-frases-chillan` (frozen Lote 2) — revisar post-21d.
   - **Glosario / definiciones adicionales:** Páginas glosario con > 10 imp que necesiten diferenciación o FAQ más robustas.

---

## 2026-10-06: SEO Lote 2 — CTR en voz online, recursos y síntomas

### Contexto

**Datos GSC (90 días al 2026-10-05):**
- **86 clics totales**
- **6.118 impresiones**
- **CTR promedio: 1,4%**
- Posición promedio: ~7,6

**Problema detectado:** URLs de voz online, recursos y síntomas con impresiones pero CTR bajo o cero clics. Queries específicas sin captura (ej. "el tel se cura", "mi hijo de 2 años no forma frases").

**Objetivo:** Mejorar CTR optimizando titles para responder queries directas, descriptions con pasos concretos y keywords con variantes sin tilde.

### Páginas optimizadas

#### 1. `/voz-online/fonoaudiologa-voz-antofagasta`
**Métricas GSC previas:** 453 imp, CTR 0,88%

**Cambios:**
- **Title:** `"Fonoaudióloga de Voz Online desde Antofagasta | Terapia Vocal"` — aclara "desde Antofagasta" + "terapia de voz online"
- **Keywords:** Añadido "fonoaudiólogo Antofagasta" y variantes locales
- **Description:** Explicita "100% por videollamada sin traslados"

**Objetivo CTR:** > 2% en 21 días

---

#### 2. `/recursos/estimular-lenguaje-en-casa`
**Métricas GSC previas:** 283 imp, pos 15

**Cambios:**
- **Title:** `"¿Cómo Empezar a Estimular el Lenguaje en Casa? Guía Práctica"` — responde query "cómo empezar"
- **Description:** Paso a paso + errores que evitar (no interrogar, no corregir todo)
- **Keywords:** Añadido "cómo empezar a estimular el lenguaje"

**Objetivo CTR:** > 2,5% en 21 días

---

#### 3. `/voz-online/fonoaudiologa-de-voz-online`
**Métricas GSC previas:** 219 imp

**Cambios:**
- **Title:** `"Fonoaudióloga de Voz Online — Todo Chile, 100% por Videollamada"` — refuerza cobertura + modalidad
- **Description:** Añadido "100% online por videollamada para todo Chile" + "sin traslados, agenda flexible"
- **Keywords:** Añadido "terapia de voz online todo Chile" y "videollamada fonoaudióloga"

**Objetivo CTR:** > 2% en 21 días

---

#### 4. `/sobre-katia-dominguez-fonoaudiologa-chillan`
**Métricas GSC previas:** 218 imp, pos 5,6

**Cambios:**
- **Keywords:** Añadido "fonoaudiólogo Chillán" (variante masculina)
- **Nota:** Credenciales "+20 años" ya existentes en description, no se inventaron datos

**Objetivo CTR:** > 3% en 21 días (posición top)

---

#### 5. `/servicios/evaluacion-fonoaudiologica`

**Cambios:**
- **Keywords:** Añadido "evaluacion fonoaudiologica" (sin tilde) + "informe para el colegio"
- **Description:** Reforzado "informe escrito para el colegio" (dato que ya existía en contenido)

**Objetivo CTR:** > 2% en 21 días

---

#### 6. `/servicios/tel-trastorno-especifico-lenguaje`
**Métricas GSC previas:** 73 imp, 0 clics  
**Query real:** "el tel se cura" (pos 9)

**Cambios:**
- **Title:** `"TEL: ¿Se Cura? Tratamiento del Trastorno Específico del Lenguaje"` — responde query directa
- **Description:** Explicita "no se cura pero mejora mucho con terapia intensiva"

**Objetivo CTR:** > 3% en 21 días (capturar query específica)

---

#### 7. `/sintomas/nino-no-entiende-instrucciones-chillan`
**Métricas GSC previas:** pos 5, 0 clics

**Cambios:**
- **Title:** `"Niño no entiende instrucciones: ¿Comprensión o atención?"` — plantea distinción clave
- **Description:** "Puede ser déficit de comprensión o atención" + cuándo evaluar

**Objetivo CTR:** > 4% en 21 días (posición top 5)

---

#### 8. `/sintomas/mi-hijo-no-habla-bien-chillan`
**Métricas GSC previas:** pos 6, 0 clics

**Cambios:**
- **Title:** `"Mi hijo no habla bien: ¿Cuándo consultar?"` — responde preocupación principal
- **Description:** "no se le entiende, habla como bebé" + señales por edad
- **Keywords:** Añadido "no se le entiende al hablar" y "habla como bebé"

**Objetivo CTR:** > 4% en 21 días (posición top 6)

---

#### 9. `/sintomas/hijo-no-arma-frases-chillan`
**Métricas GSC previas:** pos 5,6, 0 clics

**Cambios:**
- **Title:** `"Mi hijo de 2 años no forma frases: solo «mamá ven», «más pan»"` — edad específica + ejemplos concretos
- **Description:** "palabras sueltas como «mamá ven» o «más pan»" (ejemplos reales que usan padres)

**Objetivo CTR:** > 5% en 21 días (posición top, intent muy específico)

---

### Otras mejoras transversales

1. **Keywords con variantes sin tilde:** "evaluacion fonoaudiologica", "fonoaudiólogo" (masculino) en páginas clave
2. **Titles con preguntas directas:** "¿Cuándo consultar?", "¿Se cura?", "¿Comprensión o atención?" capturan queries informacionales
3. **Descriptions con ejemplos concretos:** Frases específicas que padres usan ("mamá ven", "más pan", "habla como bebé")

### Métricas a monitorear (GSC)

**Periodo de medición:** 14-21 días post-indexación

**KPIs Lote 2:**
1. **CTR general del sitio:** objetivo > 2% (baseline 1,4%)
2. **CTR `/servicios/tel-trastorno-especifico-lenguaje`:** objetivo > 3% (capturar "el tel se cura")
3. **CTR `/sintomas/hijo-no-arma-frases-chillan`:** objetivo > 5% (posición top + intent específico)
4. **Clics totales:** objetivo +25% sobre baseline de 86 clics/90d

**URLs a seguir de cerca:**
- `/servicios/tel-trastorno-especifico-lenguaje` (73 imp, query "el tel se cura" pos 9 → esperado 2-3 clics)
- `/sintomas/hijo-no-arma-frases-chillan` (pos 5,6 → esperado 3-4 clics con CTR 5%)
- `/voz-online/fonoaudiologa-voz-antofagasta` (453 imp → esperado 9 clics con CTR 2%)

### Siguientes pasos

1. **Post-deploy:**
   - Solicitar indexación manual en GSC para las 9 URLs optimizadas
   - Validar que los cambios de metadata se reflejan en SERPs (inspeccionar URL)

2. **Monitoreo:**
   - Revisar GSC en 7 días (tendencia temprana)
   - Revisar GSC en 14-21 días (medición completa)
   - Comparar queries con 0 clics vs nuevas queries con clics

3. **Lote 3 (futuro):**
   - Páginas tratamientos locales con impresiones (ej. TEL, retraso del lenguaje)
   - Optimización de URLs con > 15 impresiones y CTR < 1%

---

## 2026-10-05: SEO Lote 1 — CTR y query-match en URLs prioritarias

### Contexto

**Datos GSC (90 días al 2026-10-05):**
- 59 páginas indexadas
- 88 clics totales
- 6.230 impresiones
- CTR promedio: 1,41%
- Posición promedio: 7,6

**Problema detectado:** Alto volumen de impresiones en páginas clave pero CTR muy bajo o cero clics.

**Objetivo:** Mejorar CTR en páginas prioritarias optimizando title, description, contenido inicial y enlaces internos.

### Páginas optimizadas

#### 1. `/` (Home)
**Métricas GSC previas:** 1.794 imp, 23 clics, CTR 1,28%, pos 5,35  
**Queries principales sin clics:** "fonoaudiologa" (277/0), "fonoaudiólogo" (194/0)

**Cambios:**
- **Title:** `"Fonoaudióloga Infantil en Chillán | Terapia de Lenguaje"` → `"Fonoaudióloga en Chillán | Evaluación y Terapia de Lenguaje Infantil"`
  - Incluye tanto "fonoaudióloga" como "fonoaudiólogo" (query alternativa)
  - Añade "evaluación" (intento transaccional)
  - Más directo y específico
- **Description:** Expandida con CTA clara: "Agenda tu hora por WhatsApp y te respondo en menos de 24 horas"
  - Añade urgencia y reduce fricción
- **FAQ mejoradas:**
  - "¿Qué problemas trata una fonoaudióloga infantil?" (más específico)
  - "¿Cómo es la primera consulta con el fonoaudiólogo?" (captura variante masculina)
  - Respuesta más completa sobre edad de evaluación con ASHA como autoridad
- **Enlaces internos:** Añadidos links a `/recursos/hitos-del-lenguaje-por-edad` y `/agendar-hora-fonoaudiologo-infantil-chillan`

**Objetivo CTR:** > 2,5% en 21 días

---

#### 2. `/fonoaudiologa-ninos-chillan`
**Métricas GSC previas:** 538 imp, 4 clics, CTR 0,74%, pos 7,57

**Cambios:**
- **Title:** `"Fonoaudióloga para Niños en Chillán | Lenguaje y Habla"` → `"Fonoaudióloga Infantil en Chillán | Especialista en Niños"`
  - Refuerza "infantil" (búsqueda padre-madre)
  - "Especialista" aumenta autoridad percibida
- **Description:** Añadido "+20 años de experiencia" para credibilidad y expansión con "evaluación fonoaudiológica infantil con informe"

**Objetivo CTR:** > 1,5% en 21 días

---

#### 3. `/recursos/hitos-del-lenguaje-por-edad`
**Métricas GSC previas:** 250 imp, 0 clics, pos 8,55  
**Queries principales:** "hitos del lenguaje por edad" (2 imp), "a qué edad hablan los niños" (91 imp)

**Cambios:**
- **Title:** Más específico y keyword-rich: `"¿A qué edad hablan los niños? Hitos del lenguaje 0-5 años | Fonoaudióloga"`
  - Responde directamente la pregunta principal (a qué edad hablan)
  - Añade rango de edad "0-5 años" para especificidad
  - "Fonoaudióloga" refuerza E-E-A-T
- **Description:** Hook emocional + keywords: "A los 12 meses primeras palabras, a los 2 años unas 50 palabras y frases de 2 palabras. Guía con hitos del lenguaje por edad, señales de alerta y cuándo consultar. Por Katia Domínguez, fonoaudióloga con +20 años en Chillán."
  - Respuesta directa en snippet
  - Autoridad (nombre + experiencia + ciudad)
- **Keywords:** Añadido "a qué edad hablan los bebés" (búsqueda alternativa)
- **Contenido:**
  - Añadido link a `/agendar-hora-fonoaudiologo-infantil-chillan` en intro
  - Enlaces a `/servicios` y `/tratamientos/retraso-del-lenguaje-chillan` en sección "Qué hacer"

**Objetivo CTR:** > 3% en 21 días (posición buena, snippet débil)

---

#### 4. `/agendar-hora-fonoaudiologo-infantil-chillan`
**Métricas GSC previas:** 188 imp, 0 clics, pos 5,49  
**Alerta:** Posición excelente (5,49) con 0 clics = snippet pobre

**Cambios:**
- **Title:** `"Agendar Fonoaudióloga Infantil en Chillán | WhatsApp"` → `"Agendar Hora Fonoaudiólogo Infantil en Chillán | Respuesta en 24h"`
  - "Respuesta en 24h" reduce fricción y da certeza
  - Captura variante "fonoaudiólogo" (masculino)
- **Description:** Añadido "Te respondemos el mismo día, horario flexible para familias"
  - CTA urgente
  - Beneficio familiar (horario escolar compatible)
- **Contenido:** Añadido link a `/recursos/hitos-del-lenguaje-por-edad` en cuerpo

**Objetivo CTR:** > 5% en 21 días (posición top, debe convertir mejor)

---

#### 5. `/servicios`
**Métricas GSC previas:** 185 imp, 0 clics, pos 8,43

**Cambios:**
- **Title:** `"Terapia de Lenguaje y Fonoaudiología Infantil | Chillán"` → `"Servicios de Fonoaudiología Infantil en Chillán | Terapia de Lenguaje"`
  - "Servicios" captura búsquedas informacionales
  - Estructura más clara (qué → dónde)
- **Description:** Expandida con servicios específicos: "terapia de lenguaje y habla, evaluación fonoaudiológica con informe, TEL, dificultades de pronunciación y lectoescritura. +20 años de experiencia. Agenda por WhatsApp."
  - Keywords densas
  - CTA final
- **Enlaces internos:** Añadidos links a `/recursos/hitos-del-lenguaje-por-edad` y `/agendar-hora-fonoaudiologo-infantil-chillan`

**Objetivo CTR:** > 2% en 21 días

---

#### 6. `/tratamientos/tel-trastorno-especifico-lenguaje-chillan`
**Métricas GSC previas:** 173 imp, 0 clics, pos 7,51

**Cambios:**
- **Title:** `"Tratamiento TEL (Trastorno del Lenguaje) | Chillán"` → `"Tratamiento TEL en Chillán | Trastorno Específico del Lenguaje Infantil"`
  - "Trastorno Específico del Lenguaje" completo para búsquedas long-tail
  - "Infantil" especifica público
- **Description:** Añadido "El TEL afecta al 7% de los niños. Agenda tu evaluación." (dato estadístico + urgencia)
- **Keywords:** Añadido "TEL Chillán", "tratamiento TEL"

**Objetivo CTR:** > 2% en 21 días

---

#### 7. `/tratamientos/trastorno-fonologico-chillan`
**Métricas GSC previas:** 140 imp, 0 clics, pos 5,14  
**Alerta:** Ranking excelente (5,14) sin clics

**Cambios:**
- **Title:** `"Mi hijo no pronuncia bien | Trastorno fonológico Chillán"` → `"Trastorno Fonológico en Chillán | Mi hijo no se le entiende al hablar"`
  - "No se le entiende" = lenguaje coloquial de padres (dolor específico)
  - Title tipo problema-solución
- **Description:** "¿Tu hijo de 3-4 años no se le entiende o habla como bebé?" (pregunta directa, edad específica)
  - "Terapia presencial con conciencia fonológica" (técnica + local)
- **Keywords:** Añadido "niño no se le entiende", "pronunciación infantil"

**Objetivo CTR:** > 4% en 21 días (posición top 5)

---

#### 8. `/tratamientos/retraso-del-lenguaje-chillan`
**Métricas GSC previas:** 106 imp, 0 clics, pos 2,80  
**Alerta crítica:** Posición 2,8 promedio (top 3) con 0 clics = snippet no optimizado para intención

**Cambios:**
- **Title:** `"Mi hijo habla poco: retraso del lenguaje | Chillán"` → `"Retraso del Lenguaje en Chillán | Mi hijo de 2 años no habla o habla poco"`
  - Edad específica "2 años" (query frecuente)
  - Dos variantes: "no habla" + "habla poco"
- **Description:** "¿Tu hijo de 2 años no habla, habla poco o no arma frases? Tratamiento de retraso del lenguaje infantil en Chillán: evaluación fonoaudiológica, terapia de lenguaje presencial y plan personalizado. La intervención temprana mejora resultados."
  - Pregunta directa (intent match)
  - Proceso completo (evaluación → tratamiento → plan)
  - Beneficio emocional (intervención temprana)
- **Keywords:** Añadido "mi hijo de 2 años no habla", "niño habla poco"

**Objetivo CTR:** > 8% en 21 días (posición excepcional, debe capturar tráfico)

---

### Otras mejoras transversales

1. **Enlaces internos estratégicos:**
   - Home → hitos-del-lenguaje + agendar-hora
   - hitos-del-lenguaje ↔ agendar-hora, servicios, retraso-del-lenguaje
   - servicios ↔ hitos-del-lenguaje, agendar-hora
   - agendar-hora → hitos-del-lenguaje

2. **Consistencia de FAQs:**
   - Expandidas con datos ASHA (7% prevalencia TEL)
   - Variaciones lingüísticas (fonoaudióloga/fonoaudiólogo)
   - Respuestas más completas y orientadas a padres

3. **Schema mantenido:**
   - No se modificó schema existente (ya optimizado)
   - FAQPage, Service, Article schemas activos

### Métricas a monitorear (GSC)

**Periodo de medición:** 14-21 días post-indexación (solicitar indexación manual en GSC)

**KPIs Lote 1:**
1. **CTR general del sitio:** objetivo > 2,5% (baseline 1,41%)
2. **CTR Home:** objetivo > 2,5% (baseline 1,28%)
3. **CTR /retraso-del-lenguaje-chillan:** objetivo > 8% (posición top 3)
4. **CTR /trastorno-fonologico-chillan:** objetivo > 4% (posición top 5)
5. **Clics totales:** objetivo +50% sobre baseline de 88 clics/90d

**URLs a seguir de cerca:**
- `/recursos/hitos-del-lenguaje-por-edad` (250 imp → esperado 7-8 clics con CTR 3%)
- `/agendar-hora-fonoaudiologo-infantil-chillan` (188 imp → esperado 9-10 clics con CTR 5%)
- `/tratamientos/retraso-del-lenguaje-chillan` (106 imp → esperado 8 clics con CTR 8%)

### Siguientes pasos

1. **Post-deploy:**
   - Solicitar indexación manual en GSC para las 8 URLs optimizadas
   - Validar que los cambios de metadata se reflejan en SERPs (inspeccionar URL)

2. **Monitoreo:**
   - Revisar GSC en 7 días (tendencia temprana)
   - Revisar GSC en 14-21 días (medición completa)
   - Comparar queries con 0 clics vs nuevas queries con clics

3. **Lote 2 (futuro):**
   - Páginas voz-online con volumen (Antofagasta, voz online, parálisis cordal)
   - `/recursos/estimular-lenguaje-en-casa` (284 imp, CTR 1,4%, pos 15)
   - Optimización de URLs con > 20 impresiones y CTR < 1%

---

## Template para futuros lotes

```markdown
## YYYY-MM-DD: Título del lote

### Contexto
- Baseline GSC: X clics, Y imp, Z% CTR, pos W
- Problema: ...
- Objetivo: ...

### Páginas optimizadas
#### URL
**Métricas previas:** ...  
**Cambios:** ...  
**Objetivo:** ...

### Métricas a monitorear
- KPI 1: ...
- KPI 2: ...

### Siguientes pasos
1. ...
2. ...
```
