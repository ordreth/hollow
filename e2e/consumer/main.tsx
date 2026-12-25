import "./app.css";
import { CSPProvider } from "@base-ui/react/csp-provider";
import type { ComponentType } from "react";
import { createRoot } from "react-dom/client";

// one part per component: e2e/<component>/consumer.tsx, copied here by build.mjs
const parts = Object.entries(import.meta.glob<{ default: ComponentType }>("./parts/*.tsx", { eager: true }));

const params = new URLSearchParams(location.search);
document.documentElement.dataset.app = params.get("app") ?? "";

const root = document.getElementById("root");
// Base UI adds a <style> element, which a strict policy refuses: ?csp=strict is the app that turns it off
if (root) {
  createRoot(root).render(
    <CSPProvider disableStyleElements={params.get("csp") === "strict"}>
      <main className="space-y-4 p-4 text-zinc-900">
        {parts.map(([path, { default: Part }]) => (
          <Part key={path} />
        ))}
      </main>
    </CSPProvider>,
  );
}
