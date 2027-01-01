# CTR tracking — Katia (katialafono.cl)


## 2027-01-01 — CTR escribe letras al revés y R a los 4 (medir 2027-01-15)

Modelo: claude-opus-5-6 vía Orca. Baseline GSC 28d 2026-12-03..30.

| URL | Query | Impr | Clics | CTR | Pos | Cambio |
|---|---|---|---|---|---|---|
| /lectoescritura/escribe-letras-al-reves | escribe letras al revés (intención) | 231 | 0 | 0 % | 11,5 | title + meta |
| /preguntas/es-normal-no-pronunciar-la-r-a-los-4 | a que edad se pronuncia la r (0/4 p13,2) | 103 | 0 | 0 % | 8,3 | title + meta |

## 2026-12-25 — Corrida SEO combinada: CTR preguntas (medir 2027-01-08)

Search Console (28 d: 2026-11-26..2026-12-23). Modelo: claude-opus-5-5 (effort high, API Anthropic directa). Revisado y aplicado por Grok Bot. Medir 2027-01-08 (14 d).

### `/preguntas/necesito-orden-medica-para-fonoaudiologo`
- **Antes (28 d):** 1 clic / 103 impr / CTR 0,97 % / pos 4,6 (consultas individuales anonimizadas en GSC).
- **Title:** `¿Necesito orden médica para el fonoaudiólogo? No` → `¿Necesito orden médica para el fonoaudiólogo? Qué llevar`
- **Meta:** `No. En consulta particular en Chillán agendas sin orden médica ni derivación del colegio. Si piden informe, se elabora después de la evaluación.` → `Agenda en Chillán sin derivación previa. Qué llevar, qué hacer si el pediatra te dio una orden y cómo se pide el informe para el colegio o PIE.`
- **H1:** `No necesitas orden médica para el fonoaudiólogo` (sin cambio)
- **Hipótesis:** eliminar el «No» zero-click y adelantar qué llevar, qué hacer con una orden del pediatra y cómo funciona el informe colegio/PIE.

### `/preguntas/cuanto-dura-una-terapia-de-lenguaje`
- **Antes (28 d):** 2 clics / 155 impr / CTR 1,29 % / pos 7,2 (consultas individuales anonimizadas en GSC).
- **Title:** `Terapia de lenguaje infantil: cuánto dura y de qué depende` → `¿Cuánto dura una terapia de lenguaje? 5 factores clave`
- **Meta:** `No hay un plazo igual para todos los niños. Conoce qué factores influyen y por qué el estimado se conversa después de la evaluación.` → `Depende de las áreas a trabajar, el objetivo, cómo participa tu hijo, la práctica en casa y el colegio. Así se estima el plazo tras la evaluación.`
- **H1:** `¿Cuánto dura una terapia de lenguaje infantil?` (sin cambio)
- **Hipótesis:** abrir con la pregunta literal de búsqueda y concretar los 5 factores ya listados en la página sin inventar plazos ni número de sesiones.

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

## 2026-11-10 · Lote 33 — APLICADO

Baselines del brief 2026-11-10 (último día completo GSC: 2026-11-09). Sin consultas con volumen nombrado en las dos primeras salvo la erre. Medir el 2026-11-24.

### `/preguntas/necesito-orden-medica-para-fonoaudiologo`

- URL: https://www.katialafono.cl/preguntas/necesito-orden-medica-para-fonoaudiologo
- Consulta objetivo: necesito orden médica para el fonoaudiólogo (consultas de la página anonimizadas en GSC)
- Antes: 1 clic / 91 impr / CTR 1,10 % / pos 4,8. 7d: 1/25 vs prev7 0/27
- Title: «¿Necesito orden médica para ir al fonoaudiólogo?» → «¿Necesito orden médica para el fonoaudiólogo? No»
- Description: «No hace falta orden médica para ir al fonoaudiólogo en consulta particular en Chillán. Si el colegio pide informe, se elabora tras la evaluación.» → «No. En consulta particular en Chillán agendas sin orden médica ni derivación del colegio. Si piden informe, se elabora después de la evaluación.»
- H1: «¿Necesito orden médica para ir al fonoaudiólogo?» → «No necesitas orden médica para el fonoaudiólogo»
- Snippet: «No. Para agendar una consulta particular… no es obligatoria…» → «No. Para agendar en consulta particular en Chillán no necesitas orden médica ni derivación del colegio…»
- Fecha: 2026-11-10 · Medir el: 2026-11-24
- Resultado: (pendiente)

### `/preguntas/es-normal-no-pronunciar-la-r-a-los-4`

- URL: https://www.katialafono.cl/preguntas/es-normal-no-pronunciar-la-r-a-los-4
- Consulta objetivo: es normal no pronunciar la r a los 4. Consulta nombrada en el brief: «mi hija no puede pronunciar la r» 0/1 pos 22
- Antes: 0 clics / 75 impr / CTR 0 % / pos 6,3. 7d: 0/25 vs 0/25
- Title: «¿Mi hija no puede pronunciar la R a los 4 años?» → «¿Es normal no pronunciar la R a los 4? Puede ser»
- Description: «¿Es normal a los 4 años? La erre fuerte puede ser el único sonido pendiente y consolidarse hacia los 5 o 6. Si fallan varios sonidos, evalúa en Chillán.» → «Puede ser normal si a los 4 la erre es el único sonido que falta. Puede consolidarse hacia los 5 o 6. Si fallan varios, evalúa en Chillán.»
- H1: «¿Mi hija no puede pronunciar la R a los 4 años?» → «No pronunciar la R a los 4 puede ser normal»
- Snippet: «Puede ser, si a los 4 años la erre fuerte es el único sonido…» → «Puede ser normal si a los 4 años la erre fuerte es el único sonido que falta y el resto del habla se entiende…»
- Fecha: 2026-11-10 · Medir el: 2026-11-24
- Resultado: (pendiente)

### `/recursos/senales-de-alerta-del-lenguaje-y-habla`

- URL: https://www.katialafono.cl/recursos/senales-de-alerta-del-lenguaje-y-habla
- Consulta objetivo: señales de alerta del lenguaje (consultas de la página anonimizadas en GSC)
- Antes: 0 clics / 58 impr / CTR 0 % / pos 5,9. 7d: 0/24 vs prev7 0/22
- Title: «Señales de alerta del lenguaje y habla | Niños» → «Señales de alerta del lenguaje: cuándo consultar»
- Description: «Señales de alerta del lenguaje y habla de 0 a 5 años: no responde al nombre, no arma frases o pronuncia mal. Cuándo evaluar en Chillán.» → «No responde al nombre, habla muy poco, casi no se le entiende o se frustra al comunicarse. Señales de 0 a 5 años y cuándo consultar en Chillán.»
- H1: «Señales de alerta del lenguaje y el habla en niños» → «Señales de alerta del lenguaje y el habla: cuándo consultar»
- Snippet: «Saber distinguir cuándo esperar, cuándo observar y cuándo pedir evaluación…» → «Conviene consultar si no responde al nombre, no sigue instrucciones simples, habla muy poco para su edad, casi no se le entiende o se frustra mucho al comunicarse…»
- Fecha: 2026-11-10 · Medir el: 2026-11-24
- Resultado: (pendiente)

## 2026-11-09 · Lote 32 — APLICADO

### `/`
- URL: https://www.katialafono.cl/
- Consulta objetivo: fonoaudiologa; fonoaudiologia; fonoaudiólogo
- Antes (28d 10-12..11-08): 7 clics / 521 impr / CTR 1,34 % / pos 4,7; «fonoaudiologa» 0/81 pos 3,5; «fonoaudiologia» 1/59 pos 3,5
- Title: «Fonoaudióloga en Chillán y voz online | Katia» → «Fonoaudióloga en Chillán | Fonoaudiología infantil»
- Description / H1: sin cambio
- Fecha: 2026-11-09 · Medir el: 2026-11-23
- Resultado: (pendiente)

### `/fonoaudiologa-ninos-chillan`
- URL: https://www.katialafono.cl/fonoaudiologa-ninos-chillan
- Consulta objetivo: fonoaudiólogo; fonoaudiología infantil; fonoaudiólogo infantil
- Antes (28d): 0 clics / 97 impr / CTR 0 % / pos 8,6; «fonoaudiólogo» 0/29 pos 9,0
- Title: «Fonoaudiólogo infantil en Chillán | Katia Domínguez» → «Fonoaudiología infantil en Chillán | Evaluación y terapia»
- Description / H1: sin cambio
- Fecha: 2026-11-09 · Medir el: 2026-11-23
- Resultado: (pendiente)

## 2026-11-08 · CTR test Opus 5.5 — batch 2 — APLICADO

Solo title y meta description. El H1 no cambia. Métricas de página del baseline. Medir el 2026-11-22.

### `/servicios/informe-fonoaudiologico-pie-chillan`

- URL: https://www.katialafono.cl/servicios/informe-fonoaudiologico-pie-chillan
- Consulta objetivo: la fono del pie; informe fonoaudiologico
- Antes: 0 clics / 70 impr / CTR 0 % / pos 6,17
- Title: «Informe Fonoaudiológico | Qué es y quién lo pide» → «Informe fonoaudiológico para PIE: qué es y quién lo pide»
- Description: «Documento de la evaluación (test y plan) que piden el colegio para el PIE, una escuela de lenguaje o el pediatra. Se elabora en Chillán. WhatsApp.» → «Qué incluye el informe fonoaudiológico que pide el colegio para el PIE, la escuela de lenguaje o el pediatra: entrevista, test y plan. En Chillán.»
- H1: se mantiene «Informe fonoaudiológico: qué es y quién lo pide»
- Variante: A
- Fecha: 2026-11-08 · Medir el: 2026-11-22
- Resultado: (pendiente)

### `/servicios/evaluacion-fonoaudiologica`

- URL: https://www.katialafono.cl/servicios/evaluacion-fonoaudiologica
- Consulta objetivo: evaluacion fonoaudiologica
- Antes: 0 clics / 50 impr / CTR 0 % / pos 9,14
- Title: «Evaluación fonoaudiológica en Chillán: qué incluye» → «Evaluación fonoaudiológica infantil en Chillán: qué incluye»
- Description: «Evaluación fonoaudiológica en Chillán: 60 minutos, entrevista, pruebas de lenguaje y habla, informe para el colegio y plan de tratamiento.» → «Qué incluye la evaluación fonoaudiológica de tu hijo: entrevista contigo, pruebas de lenguaje y habla, informe escrito y plan de tratamiento. En Chillán.»
- H1: se mantiene «Evaluación fonoaudiológica: qué es y cómo se hace en Chillán»
- Variante: A
- Fecha: 2026-11-08 · Medir el: 2026-11-22
- Resultado: (pendiente)

### `/voz-online/voz-ronca-causas-tratamiento`

- URL: https://www.katialafono.cl/voz-online/voz-ronca-causas-tratamiento
- Consulta objetivo: tema semántico no reportado por GSC: voz ronca o ronquera persistente, causas y tratamiento
- Antes: 0 clics / 33 impr / CTR 0 % / pos 9,21
- Title: «Voz ronca: causas y tratamiento online en Chile» → «Voz ronca que no se va: causas y terapia online en Chile»
- Description: «Voz ronca o ronquera que no se va: causas frecuentes y qué hacer si dura más de 2 semanas. Evaluación y terapia de voz online en Chile.» → «Causas frecuentes de la voz ronca, señales de alarma y cuándo consultar. Evaluación vocal online y derivación a otorrino si se sospecha una lesión.»
- H1: se mantiene «Ronquera persistente: ¿por qué tengo la voz ronca?»
- Variante: A
- Fecha: 2026-11-08 · Medir el: 2026-11-22
- Resultado: (pendiente)

### `/voz-online/nodulos-vocales-tratamiento-online`

- URL: https://www.katialafono.cl/voz-online/nodulos-vocales-tratamiento-online
- Consulta objetivo: tema semántico no reportado por GSC: tratamiento de nódulos vocales sin cirugía u online
- Antes: 0 clics / 27 impr / CTR 0 % / pos 7,19
- Title: «Nódulos en las cuerdas vocales: terapia online» → «Nódulos en las cuerdas vocales: terapia vocal online»
- Description: «Terapia online para nódulos en las cuerdas vocales, junto al plan del otorrino. Técnica e higiene vocal por videollamada, para adultos en Chile.» → «¿Te diagnosticaron nódulos? Respiración, técnica e higiene vocal por videollamada para adultos en Chile. La cirugía la indica el otorrino.»
- H1: se mantiene «¿Se pueden tratar los nódulos vocales sin cirugía?»
- Variante: B
- Fecha: 2026-11-08 · Medir el: 2026-11-22
- Resultado: (pendiente)

### `/servicios/terapia-lenguaje-infantil`

- URL: https://www.katialafono.cl/servicios/terapia-lenguaje-infantil
- Consulta objetivo: tema semántico no reportado por GSC: terapia de lenguaje infantil. «fonoaudiologo chillan» corresponde mejor a la página general de fonoaudiología infantil y no se persigue aquí.
- Antes: 0 clics / 13 impr / CTR 0 % / pos 13,31
- Title: «Especialista en terapia de lenguaje infantil» → «Terapia de lenguaje infantil presencial en Chillán»
- Description: «Terapia de lenguaje infantil en Chillán si dice pocas palabras o no arma frases. La especialista evalúa, te dice qué hacer y arma el plan con los padres.» → «Terapia para retraso del lenguaje, vocabulario limitado y dificultades de comprensión o expresión. Con ejercicios para casa. Presencial en Chillán.»
- H1: se mantiene «Especialista en terapia de lenguaje infantil»
- Variante: B
- Fecha: 2026-11-08 · Medir el: 2026-11-22
- Resultado: (pendiente)

## 2026-11-08 · CTR test Opus 5.5 — APLICADO

Solo title y meta description. El H1 no cambia. Variante A. Métricas de página del baseline.

### `/preguntas/el-tel-se-cura`

- URL: https://www.katialafono.cl/preguntas/el-tel-se-cura
- Consulta objetivo: el tel se cura
- Antes: 3 clics / 244 impr / CTR 1,23 % / pos 5,42
- Title: «¿El TEL se cura? No: qué esperar del TEL o TDL» → «¿El TEL o TDL se cura? Qué esperar con terapia y apoyo»
- Description: «No. El TEL o TDL (trastorno del desarrollo del lenguaje) no se cura: acompaña. Con terapia y apoyo puede mejorar mucho. No hay un plazo igual.» → «No se cura, pero tampoco se pasa solo. Con terapia y apoyo en casa y colegio puede mejorar mucho. No hay un plazo igual para todos.»
- H1: se mantiene «¿El TEL se cura?»
- Fecha: 2026-11-08 · Medir el: 2026-11-22
- Resultado: (pendiente)

### `/preguntas/cuanto-dura-una-terapia-de-lenguaje`

- URL: https://www.katialafono.cl/preguntas/cuanto-dura-una-terapia-de-lenguaje
- Consulta objetivo: cuánto dura una terapia de lenguaje
- Antes: 0 clics / 113 impr / CTR 0 % / pos 7,46
- Title: «¿Cuánto dura una terapia de lenguaje infantil?» → «Terapia de lenguaje infantil: cuánto dura y de qué depende»
- Description: «No hay un plazo igual para todos los niños. El tiempo se propone después de la evaluación, según lo que haya que apoyar y la práctica en casa.» → «No hay un plazo igual para todos los niños. Conoce qué factores influyen y por qué el estimado se conversa después de la evaluación.»
- H1: se mantiene «¿Cuánto dura una terapia de lenguaje infantil?»
- Fecha: 2026-11-08 · Medir el: 2026-11-22
- Resultado: (pendiente)

### `/comparaciones/tel-vs-retraso-del-lenguaje`

- URL: https://www.katialafono.cl/comparaciones/tel-vs-retraso-del-lenguaje
- Consulta objetivo: TEL o retraso del lenguaje
- Antes: 0 clics / 106 impr / CTR 0 % / pos 8,39
- Title: «TEL o retraso del lenguaje (TDL): la diferencia» → «Retraso del lenguaje o TEL/TDL: ¿cuál es la diferencia?»
- Description: «TEL o retraso del lenguaje no es lo mismo. El retraso puede ser transitorio; el TEL, también llamado TDL, es un perfil que persiste. Evaluación en Chillán.» → «El retraso es un desarrollo más lento que a veces avanza con estimulación; el TEL, hoy llamado TDL, persiste. Compara y mira cuándo consultar.»
- H1: se mantiene «TEL o retraso del lenguaje: ¿atraso o TDL?»
- Fecha: 2026-11-08 · Medir el: 2026-11-22
- Resultado: (pendiente)

## 2026-11-07 · Lote 31 — sin cambios de title (freeze)

- No se retitularon páginas. Lote 30 (11-06) y Lote 29 (11-04) siguen midiendo **2026-11-18** / **2026-11-20**.
- Enlaces internos: `/glosario` → dislexia-vs-dislalia + dislalia-vs-disartria; `/recursos` → `/comparaciones` + `/fonoaudiologa-ninos-chillan`.
- Cannib «fonoaudiologa»: preferencia home / Chillán services; sin boost a voz-online de otras ciudades.


Registro de cambios de snippet (title/description/H1) para subir el CTR. Fuente: Search Console, sc-domain:katialafono.cl. Medir cada entrada en la fecha indicada con el mismo rango de 7 días posterior.

## 2026-11-06 · `/comparaciones/dislexia-vs-dislalia` — APLICADO

- URL: https://www.katialafono.cl/comparaciones/dislexia-vs-dislalia
- Consulta objetivo: dislexia y dislalia
- Antes: 1143 impr, 0 clics, pos 5,6 (consulta)
- Title: «Dislexia y dislalia: diferencias y cómo saber cuál es» → «Dislexia y dislalia: hablar no es lo mismo que leer»
- Description: «La dislalia es pronunciar los sonidos al hablar. La dislexia es leer y escribir. No son lo mismo y pueden coincidir. Evaluación en Chillán.» → «No son lo mismo. La dislalia es pronunciar sonidos al hablar. La dislexia es leer y escribir. Pueden coincidir. Evaluación en Chillán.»
- H1: «Diferencia entre dislexia y dislalia» → «Dislexia y dislalia: hablar no es lo mismo que leer»
- Fecha: 2026-11-06 · Medir el: 2026-11-20
- Resultado: (pendiente)

## 2026-11-06 · `/comparaciones/dislalia-vs-disartria` — APLICADO

- URL: https://www.katialafono.cl/comparaciones/dislalia-vs-disartria
- Consulta objetivo: dislalia y disartria
- Title: «Dislalia y disartria: diferencias y cómo saber cuál es» → «Dislalia y disartria: un sonido o el habla entera»
- Description: «Dislalia y disartria no son lo mismo: sonidos sin causa neuromotora, o una alteración motora del habla de origen neurológico. Evaluación en Chillán.» → «No son lo mismo. La dislalia cambia sonidos sueltos. La disartria altera el habla por una base neuromuscular. Evaluación en Chillán.»
- H1: «Diferencia entre dislalia y disartria» → «Dislalia y disartria: un sonido o el habla entera»
- Fecha: 2026-11-06 · Medir el: 2026-11-20
- Resultado: (pendiente)

## 2026-11-06 · `/recursos/primera-evaluacion-fonoaudiologica-infantil` — APLICADO

- URL: https://www.katialafono.cl/recursos/primera-evaluacion-fonoaudiologica-infantil
- Consulta objetivo: primera evaluación fonoaudiológica
- Title: «Evaluación fonoaudiológica: qué pasa, qué llevar» → «Primera evaluación fonoaudiológica: qué esperar»
- Description: «Evaluación fonoaudiológica infantil: qué pasa en la primera visita, qué llevar, qué preguntar y el informe. Unos 60 minutos, presencial en Chillán.» → «Qué pasa en la primera evaluación fonoaudiológica, qué llevar y el informe. Unos 60 minutos, presencial en Chillán.»
- H1: «Primera evaluación fonoaudiológica: qué esperar y cómo preparar a tu hijo» → sin cambio (ya nombra la consulta)
- Fecha: 2026-11-06 · Medir el: 2026-11-20
- Resultado: (pendiente)

## 2026-11-06 · `/lenguaje-infantil/habla-como-bebe` — APLICADO

- URL: https://www.katialafono.cl/lenguaje-infantil/habla-como-bebe
- Consulta objetivo: habla como bebé / mi hijo habla como bebé
- Title: «¿Por qué un niño habla como bebé? Qué mirar» → «Mi hijo habla como bebé: qué mirar»
- Description: «Hablar como bebé no es un diagnóstico: palabras cortadas, pocas frases o un habla que solo entienden en casa. Qué anotar y cuándo evaluar en Chillán.» → «Hablar como bebé no es un diagnóstico: palabras cortadas, pocas frases o un habla que solo entienden en casa. Qué anotar y cuándo evaluar.»
- H1: «Mi hijo habla como bebé» → sin cambio (ya nombra la consulta)
- Fecha: 2026-11-06 · Medir el: 2026-11-20
- Resultado: (pendiente)

## 2026-11-06 · `/voz-online/voz-despues-de-un-resfrio` — APLICADO

- URL: https://www.katialafono.cl/voz-online/voz-despues-de-un-resfrio
- Consulta objetivo: se va la voz con la gripe o el resfrío
- Title: «¿Por qué se va la voz cuando da gripe o resfrío?» → «¿Se va la voz con la gripe o el resfrío? Qué hacer»
- Description: «Si la gripe, el resfrío o el COVID ya pasó y la voz sigue ronca o se corta, el otorrino mira las cuerdas. La terapia online trabaja cómo hablas después.» → «Si la gripe o el resfrío ya pasó y la voz sigue ronca o se corta, el otorrino mira las cuerdas. La terapia online, en español, trabaja cómo hablas.»
- H1: igual al title (antes y después)
- Fecha: 2026-11-06 · Medir el: 2026-11-20
- Resultado: (pendiente)

## 2026-11-06 · `/voz-online/paralisis-cordal-rehabilitacion-online` — APLICADO

- URL: https://www.katialafono.cl/voz-online/paralisis-cordal-rehabilitacion-online
- Consulta objetivo: parálisis cordal / rehabilitación online en español
- Title: «Parálisis de cuerda vocal | Rehabilitación online» → «Parálisis cordal: rehabilitación online en español»
- Description: «Parálisis o paresia de cuerda vocal: de un lado (derecha o izquierda) o de las dos. Qué hace la fonoaudióloga después del diagnóstico del otorrino. Online.» → «Parálisis o paresia de cuerda vocal, de un lado o de los dos. Rehabilitación online en español, después del diagnóstico del otorrino.»
- H1: «Parálisis de Cuerda Vocal: Rehabilitación Vocal Online» → «Parálisis cordal: rehabilitación online en español»
- Fecha: 2026-11-06 · Medir el: 2026-11-20
- Resultado: (pendiente)

## 2026-11-06 · `/voz-online/fonoaudiologa-de-voz-online` — APLICADO

- URL: https://www.katialafono.cl/voz-online/fonoaudiologa-de-voz-online
- Consulta objetivo: terapia de voz online en español (cualquier país de habla hispana)
- Title: «Terapia de voz online para adultos en Chile» → «Terapia de voz online en español para adultos»
- Description: «Fonoaudióloga de voz online para adultos en todo Chile. Terapia por videollamada: disfonía, ronquera, nódulos y voz cansada. +20 años. Agenda por WhatsApp.» → «Fonoaudióloga de voz online en español para adultos, en cualquier país de habla hispana. Videollamada: disfonía, ronquera, nódulos y voz cansada.»
- H1: «Terapia de voz online para adultos en todo Chile» → «Terapia de voz online en español para adultos»
- Fecha: 2026-11-06 · Medir el: 2026-11-20
- Resultado: (pendiente)

## 2026-11-06 · `/voz-online/espana` — APLICADO

- URL: https://www.katialafono.cl/voz-online/espana
- Consulta objetivo: logopeda de la voz online en España
- Title: «Logopedia de la voz online si estás en España» → «Logopeda de la voz online en España»
- Description: «Logopedia de la voz para adultos en España, por videollamada desde Chile con una fonoaudióloga. El horario se coordina a tu zona horaria.» → «Logopeda de la voz para adultos en España: logopedia por videollamada desde Chile, en español. El horario se coordina a tu zona horaria.»
- H1: igual al title (antes y después)
- Fecha: 2026-11-06 · Medir el: 2026-11-20
- Resultado: (pendiente)

## 2026-11-06 · `/voz-online/disfonia-por-estres` — APLICADO

- URL: https://www.katialafono.cl/voz-online/disfonia-por-estres
- Consulta objetivo: disfonía por estrés
- Title: «Disfonía por estrés: ¿se puede perder la voz?» → «Disfonía por estrés: terapia de voz online»
- Description: «El estrés puede apretarte la voz: se siente tensa y cuesta más hablar. No es quedarte sin voz de golpe. El otorrino descarta una lesión.» → «La disfonía por estrés aprieta la voz: suena tensa y cuesta hablar. La terapia de voz online trabaja respiración y hábitos. El otorrino mira las cuerdas.»
- H1: igual al title (antes y después)
- FAQPage: ya estaba (GeoFAQ). Enlace a la hub: ya estaba.
- Fecha: 2026-11-06 · Medir el: 2026-11-20
- Resultado: (pendiente)

## 2026-11-06 · `/voz-online/polipos-en-las-cuerdas-vocales` — APLICADO

- URL: https://www.katialafono.cl/voz-online/polipos-en-las-cuerdas-vocales
- Consulta objetivo: pólipos en las cuerdas vocales
- Title: «Pólipos en las cuerdas vocales: terapia online» → «Pólipos en las cuerdas vocales: qué hacer online»
- Description: «Pólipos en las cuerdas vocales y pólipo en la cuerda vocal: terapia de voz online que acompaña al otorrino. Adultos, videollamada en todo Chile.» → «Un pólipo en la cuerda vocal lo confirma el otorrino. La terapia de voz online acompaña ese plan, con higiene vocal y técnica, en español.»
- H1: «Pólipos en las cuerdas vocales: terapia de apoyo» → sin cambio
- FAQPage: ya estaba (GeoFAQ). Enlace a la hub: ya estaba.
- Fecha: 2026-11-06 · Medir el: 2026-11-20
- Resultado: (pendiente)

## 2026-11-06 · `/voz-online/mexico` — NUEVA

- URL: https://www.katialafono.cl/voz-online/mexico
- Title: (no existía) → «Terapeuta de lenguaje: voz online en México»
- Description: (no existía) → «Terapeuta de lenguaje para la voz de adultos en México, por videollamada en español desde Chile. Hay varias zonas horarias: la hora se coordina a la tuya.»
- H1: igual al title
- Fecha: 2026-11-06 · Medir el: 2026-11-20
- Resultado: (pendiente)

## 2026-11-06 · `/voz-online/colombia` — NUEVA

- URL: https://www.katialafono.cl/voz-online/colombia
- Title: (no existía) → «Fonoaudióloga online de la voz en Colombia»
- Description: (no existía) → «Fonoaudióloga online para adultos en Colombia: terapia de voz en español, por videollamada desde Chile. Una zona horaria; la hora se coordina a la tuya.»
- H1: igual al title
- Fecha: 2026-11-06 · Medir el: 2026-11-20
- Resultado: (pendiente)

## 2026-11-06 · `/voz-online/peru` — NUEVA

- URL: https://www.katialafono.cl/voz-online/peru
- Title: (no existía) → «Terapia de lenguaje y voz online en Perú»
- Description: (no existía) → «Fonoaudióloga y terapia de lenguaje para la voz de adultos en Perú, por videollamada en español desde Chile. La hora se coordina a la hora de Perú.»
- H1: igual al title
- Fecha: 2026-11-06 · Medir el: 2026-11-20
- Resultado: (pendiente)

## 2026-11-04 · `/recursos/hitos-del-lenguaje-por-edad` — APLICADO (Lote 29)

- URL: https://www.katialafono.cl/recursos/hitos-del-lenguaje-por-edad
- Consulta objetivo: a que edad hablan los niños
- Antes: página 7d (10-27..11-02) 0 clics / 173 impr / CTR 0 % / pos 8,4; 90d (08-05..11-02) 1/1.013 (0,1 %) pos 8,6; consulta 90d 0/340 pos 9,6, 7d 0/55 pos 9,1
- Title: «¿A qué edad hablan los niños? Hitos, 11-14 meses» → «¿A qué edad hablan los niños? Primeras palabras 11-14 meses»
- Description: «Hitos del lenguaje por edad: primeras palabras entre los 11 y 14 meses. Los bebés balbucean antes; hablar bien es más claro hacia los 3 y 4 años.» → «Primeras palabras con significado entre los 11 y 14 meses. A los 2 años unas 50 palabras y frases de dos. Hitos del lenguaje por edad y cuándo consultar.»
- H1: «¿A qué edad hablan los niños?» → «¿A qué edad hablan los niños?»
- Fecha: 2026-11-04 · Medir el: 2026-11-18
- Resultado: (pendiente)

## 2026-11-04 · `/preguntas/que-hace-un-fonoaudiologo-infantil` — APLICADO (Lote 29)

- URL: https://www.katialafono.cl/preguntas/que-hace-un-fonoaudiologo-infantil
- Consulta objetivo: que hace un fonoaudiólogo infantil / fonoaudiólogo infantil
- Antes: página 7d 0/44 (0 %) pos 8,6; 90d 0/83 pos 10,1; «fonoaudiólogo infantil» 90d 0/19 pos 9,8; «que hace un fonoaudiólogo infantil» 90d 0/8 pos 5,6
- Title: «¿Qué es y qué hace un fonoaudiólogo infantil?» → «¿Qué hace un fonoaudiólogo infantil? Evaluación y terapia»
- Description: «Fonoaudiólogo infantil: evalúa cómo tu hijo comprende, habla y pronuncia. Qué es una fonoaudióloga infantil en Chillán: primera hora, evaluación e informe.» → «Evalúa y trata cómo tu hijo comprende, arma frases y pronuncia. Fonoaudióloga infantil en Chillán, presencial: primera hora, evaluación e informe.»
- H1: «¿Qué es y qué hace un fonoaudiólogo infantil?» → «¿Qué hace un fonoaudiólogo infantil? Evaluación y terapia»
- Fecha: 2026-11-04 · Medir el: 2026-11-18
- Resultado: (pendiente)

## 2026-11-04 · `/comparaciones/dislexia-vs-dislalia` — SUPERADA

Aplicada el 2026-11-06 con title que abre en «Dislexia y dislalia». Ver la entrada de esa fecha. La propuesta de este día era «Dislexia es leer; dislalia es pronunciar: la diferencia».

- URL: https://www.katialafono.cl/comparaciones/dislexia-vs-dislalia
- Consulta objetivo: dislexia y dislalia / diferencia entre dislexia y dislalia
- Antes: página 7d 0/599 (0 %) pos 5,5; 90d 0/874 pos 5,6; «dislexia y dislalia» 7d 0/132 pos 5,6
- Title: «Dislexia y dislalia: diferencias y cómo saber cuál es» → «Dislexia es leer; dislalia es pronunciar: la diferencia»
- Description: «La dislalia es pronunciar los sonidos al hablar. La dislexia es leer y escribir. No son lo mismo y pueden coincidir. Evaluación en Chillán.» → «La dislexia es leer y escribir; la dislalia es pronunciar los sonidos al hablar. No son lo mismo y pueden coincidir. Evaluación en Chillán.»
- H1: «Diferencia entre dislexia y dislalia» → «Diferencia entre dislexia y dislalia»
- Aplicable desde: 2026-11-06 (editada 2026-10-30)
- Medir: 14 días después de aplicarla
- Resultado: (pendiente)

## 2026-11-04 · `/comparaciones/dislalia-vs-disartria` — SUPERADA

Aplicada el 2026-11-06 con title que abre en «Dislalia y disartria». Ver la entrada de esa fecha. La propuesta de este día era «Dislalia y disartria: qué es cada una y la diferencia».

- URL: https://www.katialafono.cl/comparaciones/dislalia-vs-disartria
- Consulta objetivo: dislalia y disartria
- Antes: página 7d 1/580 (0,17 %) pos 7,4; 90d 1/812 pos 7,4; «dislalia y disartria» 7d 0/262 pos 7,8
- Title: «Dislalia y disartria: diferencias y cómo saber cuál es» → «Dislalia y disartria: qué es cada una y la diferencia»
- Description: «Dislalia y disartria no son lo mismo: sonidos sin causa neuromotora, o una alteración motora del habla de origen neurológico. Evaluación en Chillán.» → «Dislalia: sonidos sin causa neuromotora. Disartria: alteración motora del habla de origen neurológico. Diferencia, con evaluación en Chillán.»
- H1: «Diferencia entre dislalia y disartria» → «Diferencia entre dislalia y disartria»
- Aplicable desde: 2026-11-07 (editada 2026-10-31)
- Medir: 14 días después de aplicarla
- Resultado: (pendiente)

## 2026-12-28 — Corrida combinada (Claude Opus 5.6 vía Orca, effort high)

### Bloque A — CTR (propuestas diferidas por congelamiento de 7 d hasta 2026-12-29)
- `/lectoescritura/escribe-letras-al-reves` y `/preguntas/es-normal-no-pronunciar-la-r-a-los-4` fueron tocadas el 2026-12-22 (`fe0c629`, consolidación 308). Propuestas de Opus 5.6 registradas para aplicar el 2026-12-30.

### Bloque B — Contenido
- **CREATE:** omitido (todas las queries candidatas ya tienen URL propia).
- **BOOST `/voz-online/disfonia-por-estres`** (`app/(site)/voz-online/disfonia-por-estres/page.tsx`): 28d 0/209 (0 %, p9,4; 7d 64 vs p7 35, +83 %). Queries: «se puede perder la voz por estres», «perdida de voz por estres». Se agregaron 2 secciones («¿Se puede perder la voz por estrés?» y «Qué anotar si tu voz falla en períodos de estrés») con enlaces a `/voz-online/reflujo-y-voz`, `/voz-online/voz-despues-de-un-resfrio` y `/voz-online/fonoaudiologa-de-voz-online`, más 2 FAQs nuevas. Sin cambios en title/meta/H1. `dateModified: 2026-12-28`. Congelada hasta 2027-01-04; medir 2027-01-11.

