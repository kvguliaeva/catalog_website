import { build } from "vite";
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
await build();
await build({
  build: {
    ssr: "src/prerender.tsx",
    outDir: ".build",
    rollupOptions: { output: { entryFileNames: "prerender.mjs" } },
  },
});
const { routes, render, pageMetadata } = await import(
  pathToFileURL(resolve(".build/prerender.mjs")).href
);
const template = await readFile("dist/index.html", "utf8");
const escape = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
for (const route of routes) {
  const meta = pageMetadata(route);
  const html = template
    .replace("<!--app-html-->", render(route))
    .replace("__PAGE__", route)
    .replace(/<title>.*?<\/title>/, `<title>${escape(meta.title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escape(meta.description)}" />`,
    )
    .replace(
      "<!--page-meta-->",
      `<link rel="canonical" href="${escape(meta.url)}" /><meta property="og:title" content="${escape(meta.title)}" /><meta property="og:description" content="${escape(meta.description)}" /><meta property="og:url" content="${escape(meta.url)}" /><meta property="og:image" content="${escape(meta.image)}" /><meta property="og:image:alt" content="Мокап сайта-приглашения WINX" /><meta name="twitter:card" content="summary_large_image" />${meta.noindex ? '<meta name="robots" content="noindex" />' : ""}`,
    );
  const file = route === "404/" ? "dist/404.html" : `dist/${route}index.html`;
  await mkdir(resolve(file, ".."), { recursive: true });
  await writeFile(file, html);
}
const urls = routes
  .filter((r) => r !== "404/")
  .map((r) => `<url><loc>${escape(pageMetadata(r).url)}</loc></url>`)
  .join("");
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
);
await writeFile(
  "dist/robots.txt",
  `User-agent: *\nAllow: /\nSitemap: ${new URL("sitemap.xml", pageMetadata("").url)}\n`,
);
await rm(".build", { recursive: true, force: true });
console.log(
  `Pre-rendered ${routes.length} pages, including every published design and 404.`,
);
