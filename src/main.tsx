import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { applyPortfolioContent } from "./data";
import "./index.css";
import App from "./App";

declare const __PORTFOLIO_ONLINE__: boolean;

const root = createRoot(document.getElementById("root")!);
function render(key = "original") {
  root.render(
    <StrictMode>
      <App key={key} />
    </StrictMode>
  );
}

render();
if (__PORTFOLIO_ONLINE__ || new URLSearchParams(window.location.search).has("cloud-preview")) {
  const preview = new URLSearchParams(window.location.search).has("cloud-preview");
  void fetch(`/api/portfolio/${preview ? "state" : "published"}`, { signal: AbortSignal.timeout(3500) })
    .then((response) => response.ok ? response.json() : null)
    .then((snapshot) => {
      if (!snapshot?.content) return;
      applyPortfolioContent(snapshot.content);
      render("cloud");
    })
    .catch(() => {});
}
