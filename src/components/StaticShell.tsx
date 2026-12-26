import { useState, type ReactNode } from "react";

// Every page ships as ready-to-read HTML (scripts/generate-static-pages.mjs).
// We keep that version on screen until the real page is ready, so visitors on a
// slow phone read the page right away instead of watching a loading screen.
const trim = (p: string) => p.replace(/\/+$/, "") || "/";

const readShell = () => {
  if (typeof document === "undefined") return null;
  const el = document.querySelector<HTMLElement>("#root > .static-shell");
  return el ? { path: trim(el.dataset.path || ""), html: el.innerHTML } : null;
};
// Read once, before React replaces what is inside #root.
const shell = readShell();

const StaticShell = ({ fallback }: { fallback: ReactNode }) => {
  const [html] = useState(() =>
    shell && shell.path === trim(window.location.pathname) ? shell.html : ""
  );
  return html ? (
    <div className="static-shell" dangerouslySetInnerHTML={{ __html: html }} />
  ) : (
    <>{fallback}</>
  );
};

export default StaticShell;
