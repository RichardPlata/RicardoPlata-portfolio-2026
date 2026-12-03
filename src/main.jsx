import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";
import "@fontsource-variable/manrope";
import "./i18n/index.js";
import "./index.css";
import { applyTheme } from "./theme/theme.js";
// Portfolio V2 is light-only for now; dark tokens stay in styles/variables.css for later.
applyTheme("light");

createRoot(
  document.getElementById("root"),
).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
