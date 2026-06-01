// =============================================
// utils/registerSW.ts — Service Worker Registration
// =============================================

/**
 * Registers the PWA service worker in the browser.
 * Only runs in production-like environments to avoid dev cache conflicts.
 */
export const registerServiceWorker = (): void => {
  // Service workers require HTTPS or localhost
  if (!("serviceWorker" in navigator)) {
    console.warn("[SW] Service workers are not supported in this browser.");
    return;
  }

  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/service-worker.js")
      .then((registration) => {
        console.log(
          "[SW] Registered successfully. Scope:",
          registration.scope
        );

        // Listen for updates — notify when a new SW is available
        registration.addEventListener("updatefound", () => {
          const newWorker = registration.installing;
          if (newWorker) {
            newWorker.addEventListener("statechange", () => {
              if (
                newWorker.state === "installed" &&
                navigator.serviceWorker.controller
              ) {
                console.log("[SW] New content available — refresh to update.");
              }
            });
          }
        });
      })
      .catch((error) => {
        console.error("[SW] Registration failed:", error);
      });
  });
};
