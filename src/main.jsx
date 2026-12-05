
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles.css";

// Convert old HashRouter URLs to the new URLs.
if (window.location.hash.startsWith("#/")) {
  window.history.replaceState(
    null,
    "",
    window.location.hash.slice(1)
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);