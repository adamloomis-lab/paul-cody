import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// The HTML already holds a pre-rendered copy of the page (scripts/prerender.mjs)
// for crawlers and link previews. We render fresh over it instead of hydrating:
// the Live page sorts shows against today's date, so HTML built on an earlier
// day would not match and hydration would fail.
createRoot(document.getElementById("root")!).render(<App />);
