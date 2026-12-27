import { useEffect, useState } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import Atelier from "./pages/Atelier";
import Cap2027 from "./pages/Cap2027";
import Creation from "./pages/Creation";
import Devis from "./pages/Devis";
import Home from "./pages/Home";
import Impression from "./pages/Impression";
import Realisations from "./pages/Realisations";
import { scrollToSection, useRoute } from "./router";

const TITLES: Record<string, string> = {
  "/": "5grafikoa · Atelier d’éco-conception graphique & d’impression au Pays Basque",
  "/impression": "Atelier d’impression & Catalogue · 5grafikoa",
  "/creation": "Création graphique, Web & Formations · 5grafikoa",
  "/cap-2027": "Cap Janvier 2027 · Atelier d’impression · 5grafikoa",
  "/realisations": "Réalisations & Fiches de fabrication · 5grafikoa",
  "/atelier": "L’Atelier & Jérôme May · 5grafikoa",
  "/devis": "Double devis & Contact · 5grafikoa",
};

export default function App() {
  const { path, params, hash } = useRoute();
  const [visit, setVisit] = useState(0);

  useEffect(() => {
    document.title = TITLES[path] ?? TITLES["/"];
    scrollToSection(params.get("section"));
  }, [hash]);

  // Recliquer sur le lien de la page déjà affichée doit aussi défiler et réinitialiser l'onglet.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest('a[href^="#/"]');
      if (link && link.getAttribute("href") === window.location.hash) {
        setVisit((v) => v + 1);
        scrollToSection(params.get("section"));
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [params]);

  const page = {
    "/impression": <Impression />,
    "/creation": <Creation />,
    "/cap-2027": <Cap2027 />,
    "/realisations": <Realisations />,
    "/atelier": <Atelier />,
    "/devis": <Devis key={`${hash}-${visit}`} params={params} />,
  }[path] ?? <Home />;

  return (
    <div className="min-h-screen overflow-x-clip">
      <Header path={path} />
      <main key={path} className="page-enter">
        {page}
      </main>
      <Footer />
    </div>
  );
}
