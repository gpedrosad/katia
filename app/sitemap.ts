import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * Rutas que responden 308. No deben aparecer como URL indexables.
 * Mantener alineado con `redirects()` en next.config.ts.
 */
const REDIRECT_PATHS = new Set([
  "/agendar",
  "/chillan/lenguaje-infantil",
  "/fonoaudiologia-infantil-chillan",
  "/especialista-lenguaje-infantil-chillan",
  "/fonoaudiologo-pediatrico-chillan",
  "/evaluacion-fonoaudiologica-infantil-chillan",
  "/servicios/terapia-de-lenguaje-infantil-chillan",
  "/servicios/terapia-tea-comunicacion-chillan",
  "/servicios/problemas-lectoescritura-chillan",
  "/servicios/informe-fonoaudiológico-pie-chillan",
  "/servicios/informe-fonoaudiol%C3%B3gico-pie-chillan",
  "/voz-online",
  "/tratamientos",
  "/chillan/dislalia",
  "/glosario/tdl",
  "/chillan/tel",
  "/servicios/tel-trastorno-especifico-lenguaje",
  "/servicios/evaluacion-del-lenguaje-infantil-chillan",
  "/servicios/evaluacion-del-habla-infantil-chillan",
  "/servicios/test-de-lenguaje-infantil-chillan",
  "/chillan/lectoescritura",
  "/sintomas/mi-hijo-no-comprende-chillan",
  "/tartamudez/no-quiere-hablar-en-el-jardin",
]);

/** Prefijos que no se indexan aunque falte el noindex en el archivo. */
const NOINDEX_PREFIXES = ["/ads", "/interno", "/seo-links", "/meta", "/sitelink"];

function appDir(): string {
  const root = process.cwd();
  // Misma prioridad que Next: ./app gana sobre ./src/app.
  const atRoot = path.join(root, "app");
  if (fs.existsSync(atRoot)) return atRoot;
  return path.join(root, "src", "app");
}

function isRouteGroup(name: string): boolean {
  return name.startsWith("(") && name.endsWith(")");
}

function walkPages(
  dir: string,
  segments: string[],
  out: { urlPath: string; file: string }[],
) {
  if (!fs.existsSync(dir)) return;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name.startsWith("_") || ent.name.startsWith(".")) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (ent.name.startsWith("@") || ent.name.startsWith("(") && !ent.name.endsWith(")")) {
        continue;
      }
      const nextSegments = isRouteGroup(ent.name) ? segments : [...segments, ent.name];
      walkPages(full, nextSegments, out);
      continue;
    }
    if (!/^page\.(tsx|ts|jsx|js)$/.test(ent.name)) continue;
    const urlPath = segments.length === 0 ? "/" : `/${segments.join("/")}`;
    out.push({ urlPath, file: full });
  }
}

function collectSlugs(dir: string): string[] {
  const slugs = new Set<string>();
  const parents = [dir, path.dirname(dir)];
  for (const folder of parents) {
    if (!fs.existsSync(folder)) continue;
    for (const name of fs.readdirSync(folder)) {
      const full = path.join(folder, name);
      if (!fs.statSync(full).isFile()) continue;
      if (!/\.(ts|tsx)$/.test(name) || name.startsWith("page.")) continue;
      const text = fs.readFileSync(full, "utf8");
      for (const match of text.matchAll(/\bslug:\s*["']([a-z0-9-]+)["']/g)) {
        slugs.add(match[1]);
      }
    }
  }
  return [...slugs];
}

function expandPath(urlPath: string, file: string): string[] {
  if (!urlPath.includes("[")) return [urlPath];
  const slugs = collectSlugs(path.dirname(file));
  if (slugs.length === 0) return [];
  return slugs.map((slug) => urlPath.replace(/\[[^\]]+\]/g, slug));
}

function isNoIndex(urlPath: string, file: string): boolean {
  if (NOINDEX_PREFIXES.some((prefix) => urlPath === prefix || urlPath.startsWith(`${prefix}/`))) {
    return true;
  }
  const source = fs.readFileSync(file, "utf8");
  if (source.includes("buildNoIndexMetadata")) return true;
  if (/robots\s*:\s*\{[^}]*index\s*:\s*false/.test(source)) return true;
  return false;
}

/**
 * lastmod por archivo, no por mtime del checkout.
 * En Vercel el clone deja el mismo mtime en casi todas las páginas y el
 * sitemap publicaba «ahora» para cada URL. Preferimos la fecha del último
 * commit del page.tsx.
 *
 * Ojo con el clon superficial (Vercel clona ~10 commits): el commit límite
 * aparece como si hubiera tocado todos los archivos, y `git log` le asignaba
 * su fecha a casi todo el sitio (157/167 URLs con el mismo lastmod, auditoría
 * 2026-12-09). Los archivos cuyo último commit visible es un límite del clon
 * quedan sin fecha conocida y se publican sin lastmod: mejor ninguno que uno falso.
 */
let gitDates: Map<string, Date | null> | null = null;
let jsonDates: Map<string, string> | null = null;
let gitAvailable = false;

/** Hashes de los commits límite de un clon superficial (vacío si el clon es completo). */
function shallowBoundary(): Set<string> {
  try {
    const file = execFileSync("git", ["rev-parse", "--git-path", "shallow"], {
      cwd: process.cwd(),
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    const abs = path.isAbsolute(file) ? file : path.join(process.cwd(), file);
    if (!fs.existsSync(abs)) return new Set();
    return new Set(
      fs
        .readFileSync(abs, "utf8")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    );
  } catch {
    return new Set();
  }
}

/** `null` = el archivo existe en el historial pero su fecha no es confiable. */
function loadGitDates(): Map<string, Date | null> {
  if (gitDates) return gitDates;
  const dates = new Map<string, Date | null>();
  gitDates = dates;
  try {
    const out = execFileSync(
      "git",
      ["log", "--pretty=format:@@%H %cI", "--name-only"],
      {
        cwd: process.cwd(),
        encoding: "utf8",
        maxBuffer: 32 * 1024 * 1024,
        stdio: ["ignore", "pipe", "ignore"],
      },
    );
    gitAvailable = true;
    const boundary = shallowBoundary();
    let current: Date | null = null;
    for (const raw of out.split("\n")) {
      const line = raw.trim();
      if (!line) continue;
      const header = /^@@([0-9a-f]{7,64}) (\d{4}-\d{2}-\d{2}T\S+)$/.exec(line);
      if (header) {
        const parsed = new Date(header[2]);
        current =
          boundary.has(header[1]) || Number.isNaN(parsed.getTime())
            ? null
            : parsed;
        continue;
      }
      if (dates.has(line)) continue;
      dates.set(line, current);
    }
  } catch {
    // Build sin git: queda el JSON.
  }
  return dates;
}

function loadJsonDates(): Map<string, string> {
  if (jsonDates) return jsonDates;
  const dates = new Map<string, string>();
  jsonDates = dates;
  try {
    const file = path.join(process.cwd(), "lib/page-lastmod.json");
    const data = JSON.parse(fs.readFileSync(file, "utf8")) as Record<string, string>;
    for (const [key, value] of Object.entries(data)) dates.set(key, value);
  } catch {
    // Sin respaldo.
  }
  return dates;
}

/** Fecha del último cambio real, o `undefined` si no hay una confiable. */
function lastModifiedFor(file: string): Date | undefined {
  const rel = path.relative(process.cwd(), file).split(path.sep).join("/");
  const git = loadGitDates();
  if (git.has(rel)) return git.get(rel) ?? undefined;
  // El JSON es un respaldo viejo (mtimes del 2026-10-17): solo para builds sin git.
  if (!gitAvailable) {
    const fromJson = loadJsonDates().get(rel);
    if (fromJson) {
      const parsed = new Date(fromJson);
      if (!Number.isNaN(parsed.getTime())) return parsed;
    }
  }
  // Sin fecha confiable (p. ej. archivo nuevo sin commit): sin lastmod.
  return undefined;
}

function priorityFor(urlPath: string): number {
  if (urlPath === "/") return 1;
  const depth = urlPath.split("/").filter(Boolean).length;
  if (depth === 1) return 0.8;
  if (depth === 2) return 0.7;
  return 0.6;
}

function changeFrequencyFor(urlPath: string): MetadataRoute.Sitemap[0]["changeFrequency"] {
  if (
    urlPath.startsWith("/glosario") ||
    urlPath.startsWith("/recursos") ||
    urlPath.startsWith("/comparaciones") ||
    urlPath.startsWith("/preguntas") ||
    urlPath.startsWith("/guias-padres") ||
    urlPath.startsWith("/lenguaje-infantil") ||
    urlPath.startsWith("/dislalia") ||
    urlPath.startsWith("/tartamudez") ||
    urlPath.startsWith("/lectoescritura")
  ) {
    return "monthly";
  }
  return "weekly";
}

export default function sitemap(): MetadataRoute.Sitemap {
  const found: { urlPath: string; file: string }[] = [];
  walkPages(appDir(), [], found);

  const byPath = new Map<string, string>();
  for (const page of found) {
    if (isNoIndex(page.urlPath, page.file)) continue;
    for (const urlPath of expandPath(page.urlPath, page.file)) {
      if (urlPath.includes("[")) continue;
      if (REDIRECT_PATHS.has(urlPath)) continue;
      const prev = byPath.get(urlPath);
      if (!prev) {
        byPath.set(urlPath, page.file);
        continue;
      }
      // Una page.tsx concreta (p. ej. /glosario/logopeda) gana al template [slug].
      if (prev.includes("[") && !page.file.includes("[")) {
        byPath.set(urlPath, page.file);
      }
    }
  }

  return [...byPath.entries()]
    .sort(([a], [b]) => a.localeCompare(b, "es"))
    .map(([urlPath, file]) => {
      const lastModified = lastModifiedFor(file);
      return {
        url: urlPath === "/" ? SITE_URL : `${SITE_URL}${urlPath}`,
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: changeFrequencyFor(urlPath),
        priority: priorityFor(urlPath),
      };
    });
}
