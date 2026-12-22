export const network = $state({ offline: false, waiting: false });
export function monitor() {
  const update = () => (network.offline = !navigator.onLine);
  update();
  window.addEventListener("online", update);
  window.addEventListener("offline", update);
  if (import.meta.env.PROD && "serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("/sw.js", { updateViaCache: "none" })
      .then((reg) => {
        const check = () =>
          (network.waiting =
            !!reg.waiting && !!navigator.serviceWorker.controller);
        reg.installing?.addEventListener("statechange", check);
        check();
        reg.addEventListener("updatefound", () =>
          reg.installing?.addEventListener("statechange", check),
        );
      })
      .catch(() => {});
  }
  return () => {
    window.removeEventListener("online", update);
    window.removeEventListener("offline", update);
  };
}
