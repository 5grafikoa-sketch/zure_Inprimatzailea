import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { localImage } from "../assets";
import { DISCIPLINES, ProjectCard, projects, type Project } from "../components/ProjectCard";
import { chip } from "../components/QuoteSimulator";
import { btn, CloseIcon, PageIntro } from "../components/ui";

export default function Realisations() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const list = projects.filter((p) => filter === "all" || p.discipline === filter);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <>
      <PageIntro arrow="rustDR" title="Réalisations & Fiches de fabrication" eu="Gure lanak" sub="Portfolio">
        <div className="card p-5 text-center text-[17px]">
          <p className="mx-auto max-w-3xl">
            Logos, éditions, packaging, signalétique et sites éco-conçus : chaque projet est documenté avec ses choix papier, ses
            techniques d’impression et son impact.
          </p>
          <a href="#/devis" className={btn("brand", "mt-4")}>
            → Lancer mon projet
          </a>
        </div>
      </PageIntro>

      <section className="container-site mt-8">
        <div className="flex flex-wrap justify-center gap-2">
          {[["all", "Toutes les disciplines"], ...Object.entries(DISCIPLINES)].map(([id, label]) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className={chip(filter === id)}>
              {label}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <ProjectCard key={p.slug} project={p}>
              <p className="mb-3 border-t border-brand-beige pt-3 text-[13px]">
                <strong className="text-brand">Papier : </strong>
                {p.paperSpec}
              </p>
              <button type="button" onClick={() => setSelected(p)} className={btn("ghost")}>
                → Voir la fiche
              </button>
            </ProjectCard>
          ))}
        </div>
      </section>

      {selected && createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4" onClick={() => setSelected(null)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="fiche-titre"
            className="card max-h-[90vh] w-full max-w-3xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img src={localImage(selected.imageUrl)} alt={selected.title} className="aspect-[16/7] w-full object-cover" />
              <button type="button" onClick={() => setSelected(null)} aria-label="Fermer" className="absolute right-3 top-3 rounded-full bg-white p-2 text-brand" autoFocus>
                <CloseIcon />
              </button>
            </div>
            <div className="p-6">
              <p className="text-[13px] font-medium text-brand-olive">
                {DISCIPLINES[selected.discipline]} · {selected.year} · {selected.clientType}
              </p>
              <h2 id="fiche-titre" className="mt-1 text-2xl font-medium">
                {selected.title}
              </h2>
              <dl className="mt-4 grid gap-4 md:grid-cols-2">
                {[
                  ["Le défi", selected.challenge],
                  ["La solution", selected.solution],
                  ["Papier", selected.paperSpec],
                  ["Impression", selected.printSpec],
                ].map(([term, value]) => (
                  <div key={term} className="rounded-[12px] bg-brand-bg p-4">
                    <dt className="font-display font-semibold text-brand">{term}</dt>
                    <dd className="text-[15px]">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 rounded-[12px] bg-brand-pale/35 p-4">
                🌱 <strong>Impact :</strong> {selected.ecoImpactNote}
              </p>
              <a href="#/devis" className={btn("brand", "mt-5")}>
                → Lancer un projet similaire
              </a>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
