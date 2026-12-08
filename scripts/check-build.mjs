import { readFile, readdir, stat } from "node:fs/promises";
import { resolve, join, extname } from "node:path";
const base = process.env.SITE_BASE || "/catalog_website/";
const designs = JSON.parse(
  await readFile("src/data/designs.json", "utf8"),
).filter((design) => design.isPublished);
const failures = [];
let totalBytes = 0,
  pages = 0;
async function walk(path) {
  for (const entry of await readdir(path, { withFileTypes: true })) {
    const file = join(path, entry.name);
    if (entry.isDirectory()) {
      await walk(file);
      continue;
    }
    totalBytes += (await stat(file)).size;
    if (extname(file) !== ".html") continue;
    pages++;
    const html = await readFile(file, "utf8");
    if (!html.includes("<main") || !html.includes("<h1"))
      failures.push(`${file}: missing static page content`);
    if (html.includes("__PAGE__") || html.includes("<!--app-html-->"))
      failures.push(`${file}: unrendered placeholder`);
    if ((html.match(/<h1\b/g) || []).length !== 1)
      failures.push(`${file}: expected one h1`);
    for (const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
      const url = match[1].split(/[?#]/)[0];
      if (/^(?:https?:|tel:|mailto:|data:)/.test(url)) continue;
      if (!url.startsWith(base)) {
        failures.push(`${file}: incorrect base path: ${url}`);
        continue;
      }
      const target = resolve(
        "dist",
        url.slice(base.length),
        url.endsWith("/") ? "index.html" : "",
      );
      if (!(await stat(target).catch(() => null)))
        failures.push(`${file}: missing ${url}`);
    }
    for (const property of ["og:title", "og:description", "og:image"])
      if (!html.includes(`property="${property}"`))
        failures.push(`${file}: missing ${property}`);
  }
}
await walk("dist");
for (const design of designs) {
  const page = `dist/designs/${design.slug}/index.html`;
  const html = await readFile(page, "utf8").catch(() => "");
  if (!html.includes(design.title))
    failures.push(`Missing static design ${design.slug}`);
  if (
    design.description &&
    !html.includes(
      `<meta name="description" content="${design.description.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")}"`,
    )
  )
    failures.push(`Missing design-specific description: ${design.slug}`);
  for (const variant of design.colorVariants)
    if (!/^https:\/\//.test(variant.url))
      failures.push(`Bad variant URL for ${design.slug}`);
}
if (totalBytes > 1024 ** 3)
  failures.push("Build exceeds GitHub Pages 1 GiB limit");
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(
  `PASS: ${pages} static HTML pages, local links/assets, metadata and ${designs.length} designs; ${(totalBytes / 1024 ** 2).toFixed(2)} MiB total.`,
);
