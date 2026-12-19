import "./global.css";
import "./styles/portfolio.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// BASE_URL is "/Kardos-Portfolio/" on GitHub Pages and "/" on a custom domain (see .env).
const base = import.meta.env.BASE_URL;
const path = window.location.pathname;
const isHome = path === base || path === base.replace(/\/$/, "") || path === `${base}index.html`;

createRoot(document.getElementById("root")!).render(
  <StrictMode>{isHome ? <Index /> : <NotFound />}</StrictMode>,
);
