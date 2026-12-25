const { execFileSync } = require("node:child_process");
const { readFileSync, writeFileSync } = require("node:fs");

const base = ".perf-a11y";
const pages = [
  ["Inicio", "home", "/"],
  ["Pilar infantil", "pilar", "/fonoaudiologa-ninos-chillan"],
  ["Landing de voz", "voz", "/ads/voz-disfonia-online"],
];
const categories = ["performance", "accessibility", "best-practices", "seo"];
const metrics = [
  "first-contentful-paint",
  "largest-contentful-paint",
  "cumulative-layout-shift",
  "total-blocking-time",
  "interactive",
];
const load = (name, page) => JSON.parse(readFileSync(`${base}/${name}-mobile-${page}.json`, "utf8"));
const format = str => str.replaceAll("\u00a0", " ").replace(/(\d)\.(\d)/g, "$1,$2");
const auditDisplay = (report, id) => format(report.audits[id]?.displayValue ?? "—");
const compare = (before, after) => `${before} → ${after}`;
const score = (report, category) => Math.round(report.categories[category].score * 100);
const resources = report => report.audits["network-requests"].details.items;
const kib = bytes => format((bytes / 1024).toFixed(1));
const transfer = (report, filter) => resources(report).filter(filter).reduce((sum, req) => sum + req.transferSize, 0);
const appJavaScript = req => req.resourceType === "Script" && req.url.startsWith("http://127.0.0.1:4381/_next/");
const prefetched = req => new URL(req.url).searchParams.has("_rsc");
const css = req => req.resourceType === "Stylesheet";
const hero = req => req.url.includes("katia-ads-hero") || req.url.includes("/retrato-");
const getMillis = (report, id) => auditDisplay(report, id).match(/(\d+) ms/)?.[0] ?? "—";
const getKib = (report, id) => auditDisplay(report, id).match(/(\d+) KiB/)?.[0] ?? "—";

const title = `# Rendimiento y accesibilidad

Rama \`codex/perf-a11y-2026-12-04\` · mediciones del 4 y 5 de diciembre de 2026 (America/Buenos_Aires).

## Lighthouse móvil

Lighthouse 13.7.0, perfil móvil predeterminado, mismas tres rutas y cuatro categorías. **Antes** corresponde al baseline de producción desde \`https://katialafono.cl\` de las 23:40–23:42. **Después** corresponde a \`npm run build\` y \`npm run start\` en \`http://127.0.0.1:4381\`. Las diferencias entre entornos incluyen el salto a \`www\` y la latencia de red.

| Página | Perf | A11y | BP | SEO | FCP | LCP | CLS | TBT | TTI |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
`;
const baselineRows = pages.map(([label, page, route]) => {
  const before = load("prod-antes", page);
  const after = load("local-final", page);
  const scores = categories.map(id => compare(score(before, id), score(after, id)));
  const timing = metrics.map(id => compare(auditDisplay(before, id), auditDisplay(after, id)));
  return `| ${label} (\`${route}\`) | ${[...scores, ...timing].join(" | ")} |`;
}).join("\n");

const canonicalLcp = pages.map(([, p]) => auditDisplay(load("prod-canonico", p), "largest-contentful-paint"));
const comparison = `
El paso de BP 77 a 73 aparece también en el baseline local. En \`next start\`, \`/_vercel/insights/script.js\` devuelve 404 porque el endpoint de Vercel Analytics lo sirve el alojamiento. La auditoría de cookies de terceros también sigue presente.

En producción, la medición adicional por HTTPS directo a \`www\` dio LCP de ${canonicalLcp[0]} en inicio, ${canonicalLcp[1]} en pilar y ${canonicalLcp[2]} en voz, con cero redirecciones. El baseline desde el dominio raíz atribuyó cerca de 790 ms simulados al 308.

### Comparación local con el mismo servidor

Se repitió el build base (\`e1e1d9e\`) y se usaron el mismo Chrome, runner y puerto. Las cifras de transferencia corresponden a la navegación de Lighthouse. La columna de JS propio suma los scripts de Next descargados, incluidos los solicitados por el prefetch, y excluye los scripts de plataformas externas.

| Página | LCP | TTI | JS propio (KiB) | Peticiones prefetch de rutas | CSS bloqueante estimado | JS sin usar estimado |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
`;
const localRows = pages.map(([label, page]) => {
  const before = load("local-antes", page);
  const after = load("local-final", page);
  const row = [
    compare(auditDisplay(before, "largest-contentful-paint"), auditDisplay(after, "largest-contentful-paint")),
    compare(auditDisplay(before, "interactive"), auditDisplay(after, "interactive")),
    compare(kib(transfer(before, appJavaScript)), kib(transfer(after, appJavaScript))),
    compare(resources(before).filter(prefetched).length, resources(after).filter(prefetched).length),
    compare(getMillis(before, "render-blocking-insight"), getMillis(after, "render-blocking-insight")),
    compare(getKib(before, "unused-javascript"), getKib(after, "unused-javascript")),
  ];
  return `| ${label} | ${row.join(" | ")} |`;
}).join("\n");

const beforeVoice = load("local-antes", "voz");
const afterVoice = load("local-final", "voz");
const summary = `
En voz, la transferencia del retrato bajó de ${kib(transfer(beforeVoice, hero))} a ${kib(transfer(afterVoice, hero))} KiB. El LCP local bajó de ${auditDisplay(beforeVoice, "largest-contentful-paint")} a ${auditDisplay(afterVoice, "largest-contentful-paint")}. El CLS fue 0 en las tres páginas antes y después. El CSS externo pasó de ${kib(transfer(beforeVoice, css))} a ${kib(transfer(afterVoice, css))} KiB locales.

Evidencia en \`.perf-a11y/\` (reportes JSON del baseline, comparaciones, logs de build y matriz de redirects). Para reproducir la tanda local con el servidor levantado: \`zsh .perf-a11y/run-lighthouse.zsh http://127.0.0.1:4381 local-verificacion mobile\`.

`;
const body = readFileSync(`${base}/reporte-cuerpo.md`, "utf8").replace("HTTPS; suma", "HTTPS. Suma").replace("`www`; suma", "`www`. Suma");
const implementation = execFileSync("git", ["log", "-1", "--format=%h%x09%s"], { encoding: "utf8" }).trim().split("\t");
const commits = `\n## Commit de implementación\n\n- \`${implementation[0]}\` · ${implementation[1]}\n`;
writeFileSync("REPORTE-PERF-A11Y.md", title + baselineRows + "\n" + comparison + localRows + "\n" + summary + body + commits);
