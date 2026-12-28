import { useState } from "react";
import { icons, localImage } from "../assets";
import { chip } from "../components/QuoteSimulator";
import { Arrow, btn, ChevronIcon, ClockIcon, PageIntro, Pill, SectionTitle, SparkIcon, toneText, type Tone } from "../components/ui";
import { PAPERS, PREPRESS } from "../data/content";
import { categoryLabels, euro, products, startingPrice, type Product } from "../data/pricing";
import { cn } from "../utils/cn";

const FILTERS = [{ id: "tous", label: "Tous les supports" }, ...Object.entries(categoryLabels).map(([id, label]) => ({ id, label }))];
const TONES: Tone[] = ["brand", "yellow", "olive", "teal", "blue", "rust"];

const INFOS = [
  { label: "Papiers", title: "Certifiés PEFC™/FSC® & 100 % recyclés", text: "Fibres issues de forêts gérées durablement (PEFC™/FSC®) ou de gisements recyclés, sélectionnées avec notre fournisseur papetier Antalis.", color: "text-brand-yellow" },
  { label: "Label environnemental", title: "Demande de labellisation Imprim’Vert® en cours", text: "Nous déposons notre dossier Imprim’Vert® pour l’atelier de Donazaharre : gestion des déchets dangereux, stockage des encres, sensibilisation des clients. En attendant, nous travaillons déjà avec des partenaires locaux labellisés.", color: "text-brand-green" },
  { label: "Encres & circuit court", title: "Encres végétales, zéro surstock", text: "Encres à base d’huiles végétales, tirages à la demande dès 10 exemplaires et production à Donazaharre pour limiter les transports.", color: "text-brand-olive" },
  { label: "Zone d’intervention", title: "Tout le département des Pyrénées-Atlantiques", text: "Retrait à l’atelier de Saint-Jean-le-Vieux (Donazaharre) ou livraison sur Bayonne, Saint-Jean-Pied-de-Port, Saint-Palais, Hasparren, Mauléon, Pau et le Béarn, jusqu’au sud des Landes. Au-delà, expédition suivie.", color: "text-brand-rust" },
];

export default function Impression() {
  const [filter, setFilter] = useState("tous");
  const [inHouseOnly, setInHouseOnly] = useState(false);
  const [openId, setOpenId] = useState<number | null>(null);
  const [paperId, setPaperId] = useState(PAPERS[0].id);
  const paper = PAPERS.find((p) => p.id === paperId) ?? PAPERS[0];
  const list = products.filter((p) => (filter === "tous" || p.category === filter) && (!inHouseOnly || p.inHouse2027));

  return (
    <>
      <PageIntro
        arrow="yellowDL"
        title="Atelier d’impression & supports en circuit court"
        eu="Inprimaketa lantegia · Irarkola"
        sub="Catalogue complet · Atelier d’impression"
      >
        <div className="card p-5 text-center text-[17px] md:p-6">
          <p className="mx-auto max-w-4xl">
            Toutes nos gammes sont disponibles dès aujourd’hui avec nos partenaires imprimeurs locaux Imprim’Vert®, et passent en
            production interne sur notre presse numérique dès janvier 2027. Notre demande de labellisation Imprim’Vert® est en cours
            pour notre atelier de Donazaharre.
          </p>
          <a href="#/devis" className={btn("brand", "mt-4")}>
            → Ouvrir le configurateur
          </a>
        </div>
      </PageIntro>

      <section className="container-site mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)} className={chip(filter === f.id)}>
                {f.label}
              </button>
            ))}
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-[14px] font-medium">
            <input type="checkbox" checked={inHouseOnly} onChange={(e) => setInHouseOnly(e.target.checked)} className="h-4 w-4 accent-brand" />
            <SparkIcon /> Imprimés en interne dès janv. 2027 uniquement
          </label>
        </div>

        <div className="mt-6 grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <ProductSheet key={p.id} product={p} tone={TONES[i % TONES.length]} open={openId === p.id} onToggle={() => setOpenId(openId === p.id ? null : p.id)} />
          ))}
          {list.length === 0 && <p className="card col-span-full p-6 text-center">Aucun support dans cette catégorie avec ce filtre.</p>}
        </div>
      </section>

      <section className="container-site mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {INFOS.map((info) => (
          <article key={info.label} className="card p-5 text-center">
            <p className={cn("font-display text-[14px] font-semibold", info.color)}>{info.label}</p>
            <h3 className="mt-1 text-lg font-semibold">{info.title}</h3>
            <p className="mt-2 text-left text-[14.5px]">{info.text}</p>
          </article>
        ))}
      </section>

      <section className="container-site mt-14" id="papiers">
        <Arrow name="sageDL" className="mx-auto mb-3" />
        <SectionTitle title="Nos papiers sélectionnés avec exigence" sub="Le Stock · Papiers PEFC™/FSC® ou Recyclés, sélectionnés avec notre fournisseur" />
        <div className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {PAPERS.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={p.id === paperId}
                onClick={() => setPaperId(p.id)}
                className={cn("card border-2 p-3 text-left transition-colors", p.id === paperId ? "border-brand" : "border-transparent hover:border-brand-pale")}
              >
                <span className="relative block h-24 rounded-[10px] border border-brand-line" style={{ backgroundColor: p.tone }}>
                  <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2 text-[11px]">{p.grammages.split("·")[0].trim()}</span>
                  {p.eco && (
                    <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-[11px] text-white" title="Papier éco-responsable">
                      ✓
                    </span>
                  )}
                </span>
                <span className="mt-2 block font-display text-[15px] font-semibold leading-tight">{p.name}</span>
                <span className="block text-[12.5px] text-title/80">{p.badge}</span>
              </button>
            ))}
          </div>
          <article className="card p-6" aria-live="polite">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-2xl font-medium text-brand">{paper.name}</h3>
                <p className="text-[13px]">{paper.origin}</p>
              </div>
              <Pill>{paper.badge}</Pill>
            </div>
            <p className="mt-4">{paper.description}</p>
            <dl className="mt-4 grid gap-4 border-t border-brand-beige pt-4 sm:grid-cols-2">
              <div>
                <dt className="label">Grammages suivis</dt>
                <dd>{paper.grammages}</dd>
              </div>
              <div>
                <dt className="label">Toucher & rendu</dt>
                <dd>{paper.finish}</dd>
              </div>
            </dl>
            <p className="label mt-4">Usages recommandés</p>
            <ul className="flex flex-wrap gap-2">
              {paper.uses.map((u) => (
                <li key={u} className="rounded-full bg-brand-bg px-3 py-1 text-[13px]">
                  ✓ {u}
                </li>
              ))}
            </ul>
            <a href="#/cap-2027?section=inscription" className={btn("pale", "mt-5")}>
              → Réserver Votre Nuancier Gratuit
            </a>
          </article>
        </div>
      </section>

      <section className="container-site mt-14" id="prepresse">
        <img src={icons.impression} alt="" className="mx-auto h-[90px]" />
        <SectionTitle title="Bien préparer votre fichier avant impression" sub="Guide prépresse" />
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PREPRESS.map((g, i) => (
            <article key={g.title} className="card p-5">
              <Pill>{g.badge}</Pill>
              <h3 className={cn("mt-2 text-xl font-medium", toneText[TONES[i % TONES.length]])}>{g.title}</h3>
              <p className="mt-2 text-[15px]">{g.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function ProductSheet({ product: p, tone, open, onToggle }: { product: Product; tone: Tone; open: boolean; onToggle: () => void }) {
  return (
    <article className="card flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3]">
        <img src={localImage(p.imageUrl)} alt={p.name} className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5 text-[12px] font-medium">
          <span className="rounded-full bg-white/95 px-3 py-0.5">{categoryLabels[p.category]}</span>
          <span className={cn("rounded-full px-3 py-0.5 text-white", p.inHouse2027 ? "bg-brand" : "bg-ink/85")}>
            {p.inHouse2027 ? "Presse 2027" : "Partenaire local"}
          </span>
        </div>
      </div>
      <div className="flex flex-col p-5 text-center">
        <h3 className={cn("text-[23px] font-medium", toneText[tone])}>{p.name}</h3>
        <p className="font-display font-semibold">
          dès {p.quantityTiers[0]} ex. · {euro(startingPrice(p))} HT
        </p>
        <p className="mt-2 font-display text-[15px] font-semibold text-title">{p.tagline}</p>
        <p className="mt-2 text-left text-[15px]">{p.description}</p>
        <ul className="mt-3 space-y-1 border-t border-brand-beige pt-3 text-left text-[13.5px]">
          <li className="flex items-center gap-1.5">
            <ClockIcon /> Janv. 2027 : <strong>{p.leadTime2027}</strong>
          </li>
          <li>🌱 {p.papersEco.length} Papiers éco-responsables au choix</li>
        </ul>
        <button type="button" onClick={onToggle} aria-expanded={open} className="mt-3 flex items-center justify-center gap-1 text-[14px] font-medium text-brand-olive">
          {open ? "Masquer les formats & papiers" : "Voir formats, papiers & finitions"}
          <ChevronIcon className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
        </button>
        {open && (
          <dl className="mt-3 space-y-2 rounded-[12px] bg-brand-bg p-3 text-left text-[13.5px]">
            {[
              ["Formats", p.formats.join(" · ")],
              ["Papiers classiques", p.papersClassic.map((x) => x.label).join(" · ")],
              ["Papiers éco-responsables", p.papersEco.map((x) => `${x.label} (${x.badge})`).join(" · ")],
              ["Finitions", p.finishes.map((x) => x.label).join(" · ")],
            ].map(([term, value]) => (
              <div key={term}>
                <dt className="font-display font-semibold text-brand">{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
        <a href={`#/devis?produit=${p.slug}`} className={btn(tone, "mt-4")}>
          → Calculer mon double devis
        </a>
      </div>
    </article>
  );
}
