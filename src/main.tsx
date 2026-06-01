// =============================================
// main.tsx — Application Entry Point
// =============================================

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./App.css";
import App from "./App.tsx";
import { registerServiceWorker } from "./utils/registerSW";

// Mount the React application
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Register the service worker for PWA offline support
registerServiceWorker();
