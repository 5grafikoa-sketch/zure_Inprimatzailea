// Routage par ancre (#/page?section=x) : fonctionne sur n'importe quel hébergement statique.
import { useEffect, useMemo, useState } from "react";

function parse(hash: string) {
  const raw = hash.replace(/^#/, "") || "/";
  const [path, query = ""] = raw.split("?");
  return { path: path || "/", params: new URLSearchParams(query) };
}

export function useRoute() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return useMemo(() => ({ ...parse(hash), hash }), [hash]);
}

export function scrollToSection(section: string | null) {
  if (!section) {
    window.scrollTo(0, 0);
    return;
  }
  window.setTimeout(() => document.getElementById(section)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
}
