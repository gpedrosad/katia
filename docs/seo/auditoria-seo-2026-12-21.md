# Auditoría SEO completa: katialafono.cl

- **Fecha del informe:** 2026-12-21. Las comprobaciones en producción se hicieron el 2026-12-22.
- **Sitio:** https://www.katialafono.cl
- **Versión auditada:** commit `445d1ca` de `main`, recién desplegado
- **Alcance:** solo lectura y análisis. No se cambió código, contenido ni configuración.

---

## 1. Metodología y ejecución

**Ejecución:** auditoría generada con Claude Code, modelo `claude-opus-5-6`, esfuerzo `high`, cuenta de suscripción.

**Qué se revisó**

| Fuente | Detalle |
| --- | --- |
| Producción | Las 168 URLs del sitemap (estado, canonical, robots, title, description, JSON-LD, enlaces, imágenes), `robots.txt`, `sitemap.xml`, `llms.txt`, cabeceras, redirecciones, 404, páginas noindex y el PDF descargable |
| Código | `app/`, `lib/`, `next.config.ts`, `public/` |
| Historial | `SEO-CHANGELOG.md`, `REPORTE-PERF-A11Y.md`, `docs/` (informes GSC, auditoría 2026-05-20, GBP 2026-07-24, SERP 2026-08-26, `docs/seo/ctr-tracking.md`) y `git log` |
| Fuentes citadas por el sitio | Estado y título de las páginas de ASHA, OMS y Minsal enlazadas |

**Herramientas:** `curl`, `grep`, `git log`/`git show` y lectura de archivos.

**Convenciones**

- **Deducción:** inferencia del auditor, no un dato medido.
- **Abierto (previo):** problema ya documentado que sigue sin resolver.
- Las rutas de archivo son relativas a la raíz del repo. `voz-online/…`, `tratamientos/…` y `sintomas/…` están en `app/(site)/`.

**Datos que no hubo:** acceso directo a Search Console, Core Web Vitals de campo (CrUX) ni volumen de keywords. Las cifras de GSC citadas salen de los documentos del repo, con su fecha.

---

## 2. Resumen ejecutivo

**La base técnica es sólida.** Las 168 URLs del sitemap responden 200, son indexables y tienen canonical propio. No hay páginas huérfanas ni enlaces internos rotos o que redirijan. El HTML llega prerenderizado y los resultados de laboratorio documentados son buenos.

**El problema principal es la confianza del contenido, que en un sitio de salud pesa mucho:**

1. **Las fuentes citadas están rotas.** 17 URLs distintas de ASHA muestran «Sorry! That Page Cannot Be Found», aunque responden 200, y la ficha de la OMS da 404. Las cifras del 7 %, 58 % y 6–10 % quedan sin respaldo comprobable.
2. **Quedan promesas y frases alarmistas en las páginas de voz**, sobre todo en las cinco de ciudad y en el hub. La limpieza del 22-12 fue parcial. Ejemplos en producción: «evitándose cuchillos», «daños permanentes en la voz», «El mejor tratamiento fonoaudiológico».
3. **Hay 42 páginas de voz y ninguna credencial de voz publicada.** `/sobre-katia…` tampoco tiene foto ni número de registro profesional.
4. **No hay política de privacidad**, aunque el sitio carga Google Ads y Analytics y recibe consultas de salud por WhatsApp.

**Además, hay dos frenos al crecimiento:**

5. **Varias páginas compiten por el mismo tema** (dislalia, TEL, evaluación, lectoescritura). Parte del copy lo compensa explicando el sitio («El tratamiento está en su página», «Hub local») en vez de responder a la familia.
6. **Las impresiones crecen más que los clics.** Según el changelog, en 90 días al 2026-12-09 hubo 191 clics con 29.159 impresiones (CTR 0,66 %). Al 2026-08-23 eran 88 clics con 4.074 impresiones (2,16 %). Gran parte es tráfico informativo, no local (deducción).

**Recomendación:** pausar la creación de páginas y los retoques de titles. Primero corregir fuentes, promesas y credenciales; después consolidar con datos de GSC.

---

## 3. Hallazgos por área

### 3.1 SEO técnico

#### Lo que está bien

- **Sitemap:** 168 URLs, todas 200, `index, follow` y canonical autorreferente a `www`. Sin noindex ni redirecciones.
- **Titles y descriptions:** no se vieron duplicados exactos entre las 168.
- **Renderizado:** contenido, metadatos, JSON-LD y enlaces están en el HTML inicial.
- **Hreflang:** no hay y no hace falta. Las páginas por país no son versiones equivalentes de una misma página.
- **`/ads/*` y `/meta/*`:** `noindex, nofollow`, fuera del sitemap y sin bloqueo en robots, que es lo correcto.
- **`/interno/gsc`:** ya muestra «Acceso restringido». El cierre del 22-12 funciona.
- **HSTS** activo (`max-age=63072000`).

#### Redirecciones: cadenas desde el apex. Abierto (previo)

| URL de entrada | Saltos |
| --- | --- |
| `https://www.katialafono.cl/servicios` | 0 |
| `https://www…/servicios/` (barra final) | 1 |
| `https://katialafono.cl/…` | 1 |
| `https://katialafono.cl/…/` | 2 |
| `http://katialafono.cl/` | 2 |
| `https://katialafono.cl/agendar` | 2 |
| `http://katialafono.cl/servicios/` | 3 |

- Todas usan 308 y terminan en la URL correcta.
- Las nueve reglas `apexToCanonical` de `next.config.ts` **no surten efecto**: la redirección de dominio de Vercel actúa antes.
- Ya constaba en `REPORTE-PERF-A11Y.md`. El impacto es bajo, porque los enlaces internos usan `www`.

#### Página 404

- El código de estado es correcto (404).
- No existe `app/not-found.tsx`, así que se ve la página por defecto en inglés: «This page could not be found.»
- El HTML trae dos `<title>` y dos metas robots contradictorias (`noindex` e `index, follow`).

#### Sitemap: `lastmod` parcial

- Solo 46 de 168 URLs tienen `lastmod`, y 27 de ellas llevan la fecha 2026-12-22.
- Omitir la fecha cuando no se conoce es una decisión deliberada y razonable (`app/sitemap.ts:138-207`). Antes, 157 de 167 compartían la misma fecha.
- **Limitación:** la fecha sale solo del `page.tsx`. Las 10 `/chillan/*` figuran como cambiadas porque cambió su plantilla, mientras que `/glosario/tea` y `/glosario/disartria`, modificadas en `terminos.ts`, no tienen fecha.

#### Robots, páginas internas y PDF

- `/interno` y `/seo-links` están bloqueadas en robots **y** tienen noindex. Al no poder rastrearlas, Google no lee el noindex. Riesgo bajo: no se vieron enlaces públicos hacia ellas.
- `/interno/gsc` responde 200 en vez de 401 o 403. No expone datos.
- `/seo-links` sigue siendo un índice público del sitio.
- `robots.txt` repite nueve grupos idénticos; bastaría con `*`.
- `/downloads/guia-primeros-30-dias-tea.pdf` no lleva `X-Robots-Tag`. Es indexable aunque su landing sea noindex.

#### `llms.txt` desactualizado

- Dice «Voz online (15 páginas)» y hay 42. Dice «Glosario (12 términos)» y hay 15.
- No menciona `/preguntas`, `/guias-padres`, `/dislalia`, `/tartamudez`, `/lectoescritura` ni `/sobre-katia…`.
- Su efecto en buscadores no está demostrado: prioridad baja.

#### Otros detalles menores

- No se vieron `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` ni CSP. Es higiene de seguridad más que SEO.
- `app/(site)/evaluacion-fonoaudiologica-infantil-chillan/page.tsx` es código muerto: su ruta redirige.

### 3.2 Rendimiento y Core Web Vitals

**No hay medición de campo.** En esta auditoría tampoco se ejecutó Lighthouse.

**Observado con `curl`:**

| Página | HTML sin comprimir | Comprimido |
| --- | --- | --- |
| Pilar `/fonoaudiologa-ninos-chillan` | 153 KB | 19,7 KB |
| Home | 149 KB | 17,2 KB |
| Hub de voz | 127 KB | 17,8 KB |
| Hitos del lenguaje | 115 KB | 17,1 KB |

- TTFB de 0,04 a 0,11 s desde la máquina del auditor, con caché de Vercel (`HIT`/`PRERENDER`). No representa a usuarios reales.
- La imagen principal de la home usa `srcset` y prioridad alta. AVIF y WebP están habilitados.

**Previo, de laboratorio** (`REPORTE-PERF-A11Y.md`, Lighthouse móvil, 4–5 dic):

- Producción, home y pilar: Performance 98, LCP 1,9 s, CLS 0.
- Después de las mejoras, en build local: Performance 100, LCP 0,9 s.
- JavaScript sin usar: unos 89–90 KiB, de los cuales unos 61 corresponden al tag de Ads.

**Conclusión:** el rendimiento no parece ser el cuello de botella (deducción). Falta confirmarlo con el informe de Core Web Vitals de GSC.

### 3.3 Datos estructurados

**Inventario en las 168 páginas:** 167 BreadcrumbList (todas menos la home), 159 FAQPage, 117 WebPage, 83 Article, 76 Service, 60 MedicalBusiness y 56 Person. No hay FAQPage repetido dentro de una página.

**Bien resuelto**

- La home define WebSite, MedicalBusiness y Person con `@id` estables.
- No hay `AggregateRating` ni `Review` propios. Es correcto: Google no muestra estrellas por reseñas que un negocio publica sobre sí mismo.

**Por corregir**

| Problema | Evidencia |
| --- | --- |
| El hub declara un `ProfessionalService` sin `@id` ni dirección, con `provider` (no corresponde a ese tipo), además de un `Service` duplicado | `voz-online/fonoaudiologa-de-voz-online/page.tsx:61-77` |
| `isPartOf` apunta a un WebSite sin `@id` y con otro nombre | `app/fonoaudiologa-ninos-chillan/page.tsx:157` |
| `availableLanguage` en MedicalBusiness, donde no corresponde | `app/fonoaudiologa-ninos-chillan/page.tsx:48` |
| `dateModified` dentro de `Service` | `app/chillan/[slug]/page.tsx:246`, `informe-fonoaudiologico-pie-chillan/page.tsx:56` |
| La FAQ «¿Qué es X?» responde con texto sobre la página («Esta página reúne las señales…») | `app/chillan/[slug]/page.tsx` con `patologias.ts` |
| Las 20 `/preguntas/*` no declaran autor ni fecha | Solo FAQPage y BreadcrumbList |
| `jobTitle` es «Fonoaudióloga infantil», pese a las 42 páginas de voz adulta | `lib/local-business-schema.ts` |
| Los servicios locales mezclan MedicalWebPage, TherapeuticProcedure, MedicalTest y Service | `app/(site)/servicios/*-chillan` |

**Expectativa realista:** Google restringió en 2023 los resultados enriquecidos de FAQ a sitios gubernamentales y de salud con mucha autoridad. No conviene agregar FAQs buscando ese beneficio.

### 3.4 On-page y contenido

#### Copy que habla del sitio y no a la familia

Aparece en metas y en texto visible:

| Texto | Ubicación |
| --- | --- |
| «Hub local: señales, evaluación…» | `/chillan/tel`: `app/chillan/[slug]/page.tsx:19,393`, `patologias.ts:75` |
| «El tratamiento está en su página» y variantes | `/chillan/{dislalia, lectoescritura, retraso-del-habla, trastorno-fonologico}`: `page.tsx:25-33` |
| «Es la terapia, no la página de señales ni las guías» | `tratamientos/dislalia-infantil-chillan/page.tsx:16` |
| «Es el servicio, no la guía de señales» | `app/servicios/tea-trastorno-espectro-autista/page.tsx:19` |
| FAQ «¿Esta página explica el tratamiento…?» | `app/chillan/[slug]/page.tsx:116-153, 317-330` |

Ocupa el espacio del snippet con información que a nadie le sirve al buscar. Probablemente resta clics (deducción).

#### Canibalización

| Tema | Páginas que compiten |
| --- | --- |
| Dislalia | `/dislalia`, `/glosario/dislalia`, `/chillan/dislalia`, `/tratamientos/dislalia-infantil-chillan`, `/sintomas/nino-pronuncia-mal-chillan`, `/servicios/trastornos-del-habla` |
| TEL/TDL | `/glosario/{tel, tdl, disfasia}`, `/chillan/tel`, un servicio, un tratamiento, dos preguntas y una comparación |
| Evaluación | `/servicios/evaluacion-fonoaudiologica`, evaluación del lenguaje, del habla, test de lenguaje, informe PIE, `/recursos/primera-evaluacion…` y dos preguntas |
| Lectoescritura y dislexia | Cinco o más, entre glosario, `/chillan`, servicio y guías |
| No comprende | `/sintomas/mi-hijo-no-comprende-chillan` y `/sintomas/nino-no-entiende-instrucciones-chillan` |
| No habla en el jardín | `/tartamudez/no-quiere-hablar-en-el-jardin` y `/preguntas/habla-en-casa-y-calla-en-el-jardin` |
| «Fonoaudióloga infantil en Chillán» | Home, pilar, `/servicios` y `/sobre-katia…` |

- El changelog decidió varias veces mantener estas páginas separadas por intención. Desde entonces se sumaron más, así que conviene revisarlo.
- El solapamiento temático se ve en el contenido. **Que se perjudiquen entre sí es una deducción** hasta cruzar consulta y página en GSC.

#### Páginas por ciudad: Santiago, Concepción, Viña del Mar, Temuco y Antofagasta

- Comparten casi la misma plantilla y no aportan información local real.
- Concentran las frases más riesgosas del sitio (ver 3.6).
- Reciben enlaces desde el footer de **todo** el sitio (`app/_components/Footer.tsx:108-129`): unas 169 menciones cada una, más que muchas páginas infantiles importantes.
- Pueden interpretarse como páginas puerta o contenido a escala (deducción).
- En el informe GSC del 2026-08-23 (90 días), Santiago tenía 2 clics con 88 impresiones y Temuco 0 con 34. La consulta «fonoaudióloga antofagasta» sumó 86 impresiones sin clics.

#### Páginas por país (12)

- Usan `VoiceClusterPage`, con textos muy parecidos entre sí.
- Tienen frases extrañas, como «Esta página no publica un desfase en horas» (México, Colombia, Perú).
- Errata «atenderne» en las FAQ de Suiza (:36) y Alemania (:31).

#### Titles, encabezados y erratas

- Casi todos los titles tienen hasta 60 caracteres y hay un H1 por página en lo revisado.
- Quedan titles en mayúsculas de título, por ejemplo «Apraxia del Habla Infantil Chillán | Eval. Especializada».
- En Temuco aparece un H3 antes del primer H2. El footer agrega H3 y H4 en todas las páginas.
- `/lenguaje-infantil` anuncia «Cuatro dudas» y lista seis artículos.
- El hub de voz dice «Sin limites de ciudad», sin tilde.

#### Imágenes

- Hay 73 `<img>` en 72 páginas y **todas son la misma foto**. Todas tienen `alt`, aunque algunos en `/preguntas` suenan forzados.
- 96 páginas no tienen imágenes, entre ellas `/sobre-katia…`, contacto, agendar y las 42 de voz.
- `/glosario/praxias-orofaciales`: el changelog ya indicó que la búsqueda pide ejercicios e imágenes que la página no ofrece.

#### Rendimiento en búsqueda (solo datos documentados)

| Página o corte | Dato | Próxima medición |
| --- | --- | --- |
| Sitio, 7 días (02–08 dic) | 15 clics, 4.671 impr., CTR 0,32 %, pos. 10,5 | — |
| Home, tras la meta del 01-12 | De 0/411 a 6/295 (CTR 2,03 %) | Se mantiene |
| `/comparaciones/dislexia-vs-dislalia`, 28 días | 4 clics, 3.806 impr., pos. 7,3 | 2027-01-02 |
| `/comparaciones/dislalia-vs-disartria`, 28 días | 0 clics, 1.962 impr., pos. 7,4 | 2027-01-02 |
| `/recursos/hitos-del-lenguaje-por-edad`, 28 días | 3 clics, 1.318 impr., pos. 8,0 | 2026-12-23 |
| `/preguntas/el-tel-se-cura`, 28 días | 6 clics, 607 impr., pos. 4,8 | 2027-01-04 |
| Informe PIE | 4 clics, 147 impr. (CTR 2,72 %) | — |

Las comparaciones ya llevan varios intentos de snippet con poco resultado. Seguir cambiando titles ahí probablemente rinda menos que mejorar páginas con intención local (deducción).

### 3.5 Enlazado interno y arquitectura

**Bien:** cero huérfanas, cero enlaces internos a 404 o redirecciones, y breadcrumbs en 167 páginas. Las páginas hijas parecen estar a dos o tres clics (deducción: no se calculó la profundidad exacta).

**Por mejorar**

- **Páginas con muy pocos enlaces entrantes** (menciones en las 168 páginas):

| Menciones | Páginas |
| --- | --- |
| 1 | `/dislalia/no-pronuncia-la-s` |
| 2 | `/chillan/retraso-del-habla`, `/preguntas/como-se-diagnostica-el-tel`, `/preguntas/que-es-la-anamnesis-del-pie`, `/tartamudez/hay-tartamudez-en-la-familia`, `/tartamudez/se-traba-al-leer-en-el-colegio` y las guías de chupete y otitis |
| 3 | `/glosario/tea`, `/glosario/disfasia` |
| 4–5 | `/chillan/apraxia-del-habla`, test de lenguaje |

- **Enlace desactualizado:** en `/chillan/tel`, «¿El TEL se cura?» lleva al servicio de TEL y no a `/preguntas/el-tel-se-cura` (`app/chillan/[slug]/page.tsx:328, 412-416`).
- **`/tratamientos` no tiene hub propio:** redirige a `/chillan`. Abierto (previo).
- **Hubs solapados:** `/recursos`, `/guias-padres` y `/preguntas` cumplen funciones parecidas.
- **Footer:** unos 45 enlaces por página. Prioriza ciudades de voz y omite servicios locales como la evaluación del habla y el informe PIE.

### 3.6 E-E-A-T y confianza

Es el área más urgente: el sitio trata temas de salud, incluida salud infantil.

#### Fuentes rotas

- **ASHA:** 17 URLs citadas responden 200 pero muestran «Sorry! That Page Cannot Be Found». Una URL inventada da el mismo resultado. Un verificador que solo mire el código de estado no lo detecta.
  - Bajo `public/speech/disorders/`: `language-disorders`, `articulation-and-phonology`, `phonological-disorders`, `Developmental-Language-Disorders`, `stutter`, `Voice-Disorders`, `Vocal-Nodules`, `Vocal-Cord-Paralysis`, `Hoarseness`, `articulation`, `Autism`, `Literacy-and-Communication-Disorders`, `apraxia-of-speech`, `Voice/Teachers-Use-Their-Voices` y `Voice/Performers-Use-Their-Voices`.
  - Otras: `practice/telepractice` y `development/taking-care-of-your-voice`.
- **OMS:** `developmental-disabilities-in-children` da **404**. Se cita en `/servicios`, el pilar, terapia de lenguaje, `/sintomas/hijo-no-arma-frases-chillan` y `/tratamientos/retraso-del-habla-chillan`.
- **Minsal:** se cita la portada, no un documento (`sintomas/nino-pronuncia-mal-chillan:124`, `tratamientos/dislalia-infantil-chillan:84`). Respondió 403 a `curl`, por lo que no se pudo comprobar.
- **Alcance:** 41 archivos de `app/` citan ASHA, OMS o Minsal (75 líneas). No todas las citas están rotas: funcionan las de tartamudez, sonidos del habla, disartria y apraxia (Practice Portal).

**Cifras sin respaldo comprobable en su enlace**

| Cifra | Dónde |
| --- | --- |
| «~7 %» de niños con trastornos del lenguaje | Informe PIE (:22), test de lenguaje (:22), glosario y otras |
| «58 %» de docentes | `fonoaudiologa-voz-temuco:64`, `terapia-vocal-docentes-profesores:130` |
| «6 %–10 %» de adultos | `fonoaudiologa-de-voz-online:138` |
| «20–30 % de los casos» | `paralisis-cordal-rehabilitacion-online:173`, sin fuente |

Esto no prueba que las cifras sean falsas, sino que hoy no se pueden verificar desde el sitio. Varias también están en el JSON-LD.

#### Promesas y frases de riesgo que siguen publicadas

El 22-12 se retiraron 22 testimonios y varias promesas. Quedan estas:

| Página | Texto |
| --- | --- |
| Temuco | «detonan daños permanentes en la voz»; «Abordaje Quirúrgico Evitable… evitándose cuchillos»; «El frío de Temuco puede esconder daños serios como pólipos o nódulos» |
| Viña del Mar | «El mejor tratamiento fonoaudiológico» (meta); «irremediablemente a nódulos o la temida afonía permanente»; «Turismo Vasco» |
| Antofagasta | «Mi servicio diagnosticará tu desgaste»; no sacrificar tiempo «viajando al médico» |
| Concepción | «La misma efectividad de la terapia clínica»; «dolorosos nódulos» |
| Santiago | «La tele-rehabilitación es la nueva norma en salud vocal» |
| Hub de voz | «La evidencia científica actual ha demostrado… la misma efectividad clínica» sin cita (:386); «antes de que sea irreversible» (:135); «Constancia asegurada» (:406) |
| Profesionales de la voz | «te devolveremos el rango… y la resistencia de atleta vocal» (:132) |
| Nódulos | «volverán a aparecer»; «La evidencia médica mundial aconseja…» sin cita (:124) |
| Disfonía online | «recuperar tu calidad vocal» (:110) |

**La más delicada es la de Antofagasta**, porque desincentiva la consulta médica. Una ronquera persistente requiere que un médico examine la laringe, algo que otras páginas del propio sitio sí indican.

#### Plazos que se contradicen

| Afirmación | Ubicación |
| --- | --- |
| Mejoras «en 3-6 meses (12-24 sesiones)» | Pilar (:114) |
| Casos leves «en 3-4 meses» | `app/servicios/terapia-lenguaje-infantil/page.tsx:111` |
| 1–2 sonidos «en 2-3 meses» | `app/servicios/trastornos-del-habla/page.tsx:121` |
| «3-6 meses» en lectoescritura | `app/servicios/dificultades-lectoescritura/page.tsx:127` |
| TEL: «de 1 a 3 años» | `tratamientos/tel-trastorno-especifico-lenguaje-chillan:50` |
| «No hay un plazo igual para todos los niños» | `app/preguntas/cuanto-dura-una-terapia-de-lenguaje/page.tsx:9` |

Ninguno de estos plazos cita fuente.

#### Otras afirmaciones por confirmar

- **Informe PIE:** «Sí… son aceptados por colegios con PIE en… toda la región de Ñuble» (:27, :149). Es una garantía sobre decisiones de terceros.
- **Tiempo de respuesta:** conviven «menos de 24 horas», «el mismo día» y «el siguiente día hábil».
- **Home (:311):** dice «Más de 42 familias», pero el dato disponible son exactamente 42 reseñas.

#### Autoría y credenciales

- `/sobre-katia…` menciona la Universidad de Chile, un postítulo en trastorno fonológico y más de 20 años de experiencia. **No menciona formación en voz**, aunque varias páginas dicen «experta» o «especialista en voz».
- No publica número de registro en la Superintendencia de Salud. Ya figuraba como pendiente en `lib/local-business-schema.ts:48`. Abierto (previo).
- En `/comparaciones/dislexia-vs-dislalia` el autor y las fechas están en el JSON-LD, pero no a la vista. Es probable que ocurra igual en otras guías (deducción).

#### Privacidad

- No se encontró política de privacidad, cookies ni términos en `app/`.
- El sitio carga Google Ads (`AW-18364805586`) y Vercel Analytics, e invita a contar por WhatsApp la edad y el motivo de consulta de menores.
- **A verificar con asesoría legal:** las obligaciones de la Ley 21.719 de datos personales y su fecha de vigencia. No se verificó en esta auditoría.

### 3.7 SEO local

**Bien**

- Nombre, teléfono, ciudad y horario (lunes a viernes, 10:00–18:00) son coherentes entre el sitio y lo documentado de la ficha.
- El schema enlaza la ficha canónica (`cid=8785110851903218280`).
- No publicar la calle es una decisión deliberada. Puede limitar las señales locales (deducción).

**Pendiente**

- **Ficha de Google. Abierto (previo, 2026-07-24):** no consta que se hayan resuelto la verificación de propiedad ni el posible duplicado «katia Dominguez» en Maps.
- **Reseñas:** el sitio muestra 42 con 5,0, sincronizadas el 2026-07-24. Pueden estar desactualizadas.
- **Teléfono del footer:** es texto sin enlace `tel:`. En contacto y agendar sí lo tiene.
- **Número escrito a mano** en home, header, glosario, recursos y `app/chillan/[slug]/page.tsx:235`, contra la regla de `AGENTS.md`.
- **Cobertura:** el copy menciona San Carlos, Bulnes y Coihueco, pero `areaServed` solo declara Chillán. No conviene crear una página por comuna.
- **Voz:** la home habla de «todo Chile» y el hub de cualquier país hispanohablante.

### 3.8 Brechas y oportunidades

Sin datos de volumen. El orden responde a intención y evidencia documentada.

| Oportunidad | Base | Enfoque |
| --- | --- | --- |
| «terapia de lenguaje chillán» | SERP 2026-08-26: dificultad LOW, 6 directorios | Reforzar `/servicios/terapia-de-lenguaje-infantil-chillan` y el pilar |
| «mi hijo de 2 años no forma frases / no habla» | Mismo informe: score 93, LOW. Mide debilidad de la SERP, no demanda | Mejorar los `/sintomas` existentes |
| «mi hijo de 3/4 años no se le entiende» | Mismo informe: score 74, LOW | Reforzar `/sintomas/nino-pronuncia-mal-chillan` |
| Informe PIE y anamnesis | CTR 2,72 % en la página del informe; «anamnesis pie» con 23 impr., pos. 10,4 | Más enlaces internos y ejemplo anonimizado o ficticio del informe |
| Praxias orofaciales | 0 clics, 209 impr., pos. 8,5 | Ejercicios e imágenes propias, validados por Katia |
| Precio y Fonasa | Aparecen en el informe SERP | Solo si Katia entrega datos. Hoy no hay ninguno confirmado |
| Material original | El sitio tiene una sola foto | Fotos de la consulta y videos cortos de Katia |

---

## 4. Estado de los problemas previos

| Problema | Origen | Estado |
| --- | --- | --- |
| Meta cortada en `/chillan/tel` | Auditoría 2026-05-20 | Resuelto, pero la meta actual dice «Hub local» |
| Marca «Katia Lafono» en la home | Auditoría 2026-05-20 | Resuelto |
| Enlaces internos a URLs que redirigen | Auditoría 2026-05-20 | Resuelto |
| `lastmod` falso, breadcrumbs y FAQ duplicados | Informe 2026-12-09 | Resuelto; `lastmod` parcial a propósito |
| Testimonios de voz sin origen | Informe 2026-12-09 | Retirados; falta confirmar con Katia |
| Promesas sin respaldo | Informe 2026-12-09 | **Parcial**, ver 3.6 |
| «40 %» de TEA sin fuente | Informe 2026-12-09 | Resuelto; quedan otras cifras |
| `/interno/gsc` abierto | Informe 2026-12-09 | Resuelto |
| Hub propio para `/tratamientos` | Informe 2026-12-09 | **Abierto** |
| Cadenas de redirección en el apex | `REPORTE-PERF-A11Y.md` | **Abierto** |
| Verificación y duplicado de la ficha | GBP 2026-07-24 | **Abierto**, sin constancia de cierre |
| Registro profesional sin publicar | Comentario en el código | **Abierto** |
| CTR bajo en páginas con posición útil | GSC, desde mayo | **Abierto**; mejoró la home |

El archivo `REPORTE-SEO-2026-12-09.md` no está en el repo. Su contenido se reconstruyó a partir de `SEO-CHANGELOG.md`.

---

## 5. Plan de acción priorizado

El impacto es una estimación del auditor (deducción).

| # | Acción | Impacto | Esfuerzo | Evidencia | Páginas afectadas |
| --- | --- | --- | --- | --- | --- |
| 1 | Quitar frases alarmistas, promesas y la que desincentiva ir al médico | Alto | Bajo | 3.6, promesas | 5 ciudades, hub, nódulos, disfonía, profesionales de la voz |
| 2 | Reemplazar las fuentes rotas; retirar toda cifra que no se pueda verificar, también del JSON-LD | Alto | Medio | 17 URLs de ASHA y 1 de la OMS | Hasta 41 archivos, incluidos `terminos.ts`, home y pilar |
| 3 | Completar `/sobre-katia…`: foto, registro y formación en voz. Si no hay formación específica, retirar «experta/especialista en voz» | Alto | Bajo | 3.6, credenciales | `/sobre-katia…`, 42 de voz, footer |
| 4 | Publicar política de privacidad y enlazarla en el footer, con revisión legal | Alto | Medio | Sin página en `app/` | Todo el sitio |
| 5 | Verificar la ficha de Google, resolver el duplicado y actualizar las reseñas | Alto | Bajo | `docs/gbp-vinculacion-web-2026-07-24.md` | Ficha, home, footer |
| 6 | Reescribir metas y textos que explican el sitio | Medio | Bajo | 3.4, tabla de copy | 5 `/chillan/*`, tratamientos, servicios, glosario |
| 7 | Exportar consulta × página de GSC y decidir qué fusionar | Alto | Medio | 3.4, canibalización | Dislalia, TEL, evaluación, lectoescritura, «no comprende» |
| 8 | Sacar las ciudades del footer; reescribirlas con valor real o consolidarlas en el hub según GSC | Medio | Medio | `Footer.tsx:108-129` | 5 ciudades y todo el footer |
| 9 | Unificar plazos de tratamiento, tiempo de respuesta y la garantía del informe PIE | Medio | Bajo | 3.6, plazos | Pilar, 3 servicios, TEL, informe PIE |
| 10 | Reforzar enlaces a páginas con 1–5 menciones y corregir «¿El TEL se cura?» | Medio | Bajo | 3.5 | Unas 12 páginas y `/chillan/tel` |
| 11 | Mostrar firma, fecha y revisión en guías, comparaciones y preguntas; alinear el schema | Medio | Medio | 3.3 y 3.6 | Comparaciones, guías, 20 preguntas |
| 12 | Mejorar síntomas y terapia de lenguaje con respuestas por edad y material propio | Medio | Medio | SERP 2026-08-26 | `/sintomas/*`, `/servicios/terapia-de-lenguaje-infantil-chillan` |
| 13 | Revisar las 12 páginas por país con GSC; consolidar las que no tengan demanda | Medio | Medio | 3.4 | 12 países |
| 14 | Crear un hub real de tratamientos y aclarar la función de recursos, guías y preguntas | Medio | Medio | 3.5 | `/tratamientos`, 3 hubs |
| 15 | Corregir el schema señalado | Bajo | Bajo | 3.3 | Hub de voz, pilar, `/chillan/*`, informe PIE |
| 16 | Crear una página 404 en español con enlaces útiles | Bajo | Bajo | Sin `app/not-found.tsx` | Todas las 404 |
| 17 | Reducir los saltos del apex en Vercel y borrar las reglas sin efecto | Bajo | Bajo | 3.1 | URLs sin `www` |
| 18 | Poner `noindex` al PDF, si no se quiere indexar, y actualizar `llms.txt` | Bajo | Bajo | 3.1 | PDF, `llms.txt` |
| 19 | Corregir erratas y agregar enlace `tel:` en el footer | Bajo | Bajo | 3.4 y 3.7 | Suiza, Alemania, hub de voz, `/lenguaje-infantil`, footer |
| 20 | Calcular `lastmod` también desde los archivos de datos | Bajo | Medio | `app/sitemap.ts:138-207` | Glosario, `/chillan/*` |

**Orden sugerido**

1. **Primero, 1 a 5:** confianza y presencia local.
2. **Después, 6 a 11:** claridad, consolidación y enlaces. La 7 debe ir antes de cualquier fusión.
3. **Luego, 12 a 20:** contenido y limpieza técnica.

**Precaución:** hay mediciones de CTR programadas entre el 2026-12-23 y el 2027-01-04. Conviene anotar todo cambio en esas páginas para no confundir resultados. Las correcciones de seguridad del contenido (1 y 2) no deberían esperar.

---

## 6. Preguntas abiertas

**Para confirmar con Katia**

1. ¿La evaluación dura realmente unos 60 minutos? El sitio lo repite unas 30 veces.
2. ¿Alguno de los testimonios de voz online retirados el 22-12 era real y contaba con autorización para publicarse?
3. ¿Qué formación o experiencia específica tiene en voz adulta?
4. ¿Autoriza publicar su número de registro en la Superintendencia de Salud?
5. ¿Los plazos de tratamiento publicados reflejan su práctica?
6. ¿Puede sostener que sus informes son aceptados en toda la región de Ñuble?
7. ¿Cuál es el tiempo de respuesta que quiere comprometer?
8. ¿Atiende Fonasa o entrega boleta para reembolso? ¿Quiere publicar precios?
9. ¿Atiende voz solo en Chile o también en el extranjero?

**Para confirmar en las cuentas**

10. ¿La ficha de Google está verificada y el duplicado resuelto? ¿Cuántas reseñas hay hoy?
11. ¿Cuántas de las 168 URLs están indexadas?
12. ¿Las páginas por ciudad y por país han generado contactos?

---

## 7. Limitaciones

- **Search Console:** sin acceso directo. Los datos provienen de documentos del repo, con cortes y periodos distintos que no siempre son comparables.
- **Core Web Vitals:** sin datos de campo ni mediciones nuevas de laboratorio.
- **Keywords:** sin volumen, CPC ni dificultad de herramientas externas. El informe SERP de agosto cubrió 63 de 207 consultas.
- **Backlinks y competencia:** no se analizaron.
- **Ficha de Google:** no se revisó en vivo; se usó la documentación del 2026-07-24.
- **Schema:** revisión manual, sin pasar por la Prueba de resultados enriquecidos.
- **Contenido clínico:** se señalan afirmaciones sin respaldo visible, pero no se juzga su validez. Eso corresponde a Katia o a otro profesional de la salud.
- **Aspectos legales:** las menciones a privacidad son alertas, no asesoría.
- **Conteos de enlaces:** son menciones totales en el HTML e incluyen menú y footer.
