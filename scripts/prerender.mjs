// Pre-render every route to static HTML after `vite build`.
//
// Why: the site is a client-rendered React app, so without this the server
// sends an empty <div id="root"> and search engines, link previews and AI
// crawlers see no headings or text. This writes real HTML for each route, with
// that route's own title, description and canonical, plus a 404.html that
// Netlify serves with a 404 status for any URL that matches no file.
//
// Add a route in src/App.tsx? Add it to ROUTES here too.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROUTES = ["/", "/band", "/bio", "/live", "/music", "/gallery", "/video", "/merch", "/contact", "/privacy", "/terms", "/accessibility"];

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const { render } = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Swap one tag's attribute value; fail loudly if the tag is gone from index.html. */
function setAttr(html, tagPattern, attr, value) {
  const re = new RegExp(`(<${tagPattern}[^>]*?\\s${attr}=")[^"]*(")`, "s");
  if (!re.test(html)) throw new Error(`prerender: no match for <${tagPattern}> in index.html`);
  return html.replace(re, (_, a, b) => a + esc(value) + b);
}

function page(route, { notFound = false } = {}) {
  const { html: body, head } = render(route);
  if (!body.includes("<h1")) throw new Error(`prerender: ${route} rendered without an <h1>`);
  let html = template.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  if (html === template) throw new Error("prerender: <div id=\"root\"></div> not found in dist/index.html");

  if (notFound) {
    html = html.replace(/<title>.*?<\/title>/s, "<title>Page not found | Paul Cody and The Erie Riders</title>");
    html = setAttr(html, 'meta\\s+name="robots"', "content", "noindex");
    html = html.replace(/\s*<link rel="canonical"[^>]*>/, "");
    return html;
  }
  if (!head) throw new Error(`prerender: ${route} has no <Seo>`);
  html = html.replace(/<title>.*?<\/title>/s, `<title>${esc(head.title)}</title>`);
  html = setAttr(html, 'meta\\s+name="description"', "content", head.description);
  html = setAttr(html, 'link rel="canonical"', "href", head.url);
  html = setAttr(html, 'meta property="og:title"', "content", head.title);
  html = setAttr(html, 'meta\\s+property="og:description"', "content", head.description);
  html = setAttr(html, 'meta property="og:url"', "content", head.url);
  return html;
}

for (const route of ROUTES) {
  // "/band" -> dist/band.html, which Netlify serves at /band with no trailing slash.
  const file = route === "/" ? "index.html" : `${route.slice(1)}.html`;
  fs.writeFileSync(path.join(dist, file), page(route));
}
fs.writeFileSync(path.join(dist, "404.html"), page("/page-not-found", { notFound: true }));
fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`pre-rendered ${ROUTES.length} routes + 404.html`);
