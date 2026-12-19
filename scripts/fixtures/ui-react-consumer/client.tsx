import { useEffect } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./main.js";

function HydratedApp() {
  useEffect(() => {
    performance.measure("rittick-hydration", "rittick-hydration-start");
  }, []);
  return <App />;
}

const root = document.getElementById("root");
if (!root) throw new Error("Missing consumer root");
if (root.hasChildNodes()) {
  performance.mark("rittick-hydration-start");
  hydrateRoot(root, <HydratedApp />, {
    onRecoverableError(error) {
      globalThis.reportError(error);
    },
  });
} else {
  createRoot(root).render(<App />);
}
