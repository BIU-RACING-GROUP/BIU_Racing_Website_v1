// Runs after "vite build": writes one ready-made HTML file per page, so search
// engines and link previews see the real content, title and description.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "node_modules", ".prerender");

await build({
  root,
  logLevel: "warn",
  build: { ssr: "src/entry-server.jsx", outDir: ssrDir, emptyOutDir: true, copyPublicDir: false },
});
const { PAGES, pageHref, headTags, meta, sitemap, render } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

const template = await readFile(path.join(dist, "index.html"), "utf8");
const seoBlock = /<!--seo-->[\s\S]*<!--\/seo-->/;
const rootDiv = '<div id="root"></div>';
if (!seoBlock.test(template) || !template.includes(rootDiv)) {
  throw new Error("index.html is missing the <!--seo--> block or the root div");
}
const html = (page, head) =>
  template
    .replace('<html lang="en">', `<html lang="${meta[page].lang || "en"}">`)
    .replace(seoBlock, () => head)
    .replace(rootDiv, () => `<div id="root">${render(page)}</div>`);

for (const page of PAGES) {
  const dir = path.join(dist, pageHref(page));
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), html(page, headTags(page)));
}
// GitHub Pages serves this for unknown addresses; it shows the home page
await writeFile(
  path.join(dist, "404.html"),
  html("home", '<title>Page not found | BIU Racing</title>\n    <meta name="robots" content="noindex" />')
);
await writeFile(path.join(dist, "sitemap.xml"), sitemap());
console.log(`prerendered ${PAGES.length} pages, 404.html and sitemap.xml`);
