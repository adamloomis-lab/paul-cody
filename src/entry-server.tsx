import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";
import { ssrHead } from "@/components/Seo";

// Build-time only: scripts/prerender.mjs calls this once per route and writes
// the result into dist/ as static HTML. The browser still boots from main.tsx.
export function render(path: string) {
  ssrHead.current = null;
  const html = renderToString(
    <Router ssrPath={path}>
      <App />
    </Router>,
  );
  return { html, head: ssrHead.current };
}
