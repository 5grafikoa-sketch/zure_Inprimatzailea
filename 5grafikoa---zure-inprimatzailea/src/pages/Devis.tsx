import { useState, type DragEvent, type FormEvent } from "react";
import { icons } from "../assets";
import { AppointmentForm } from "../components/AppointmentForm";
import { FormResult } from "../components/FormResult";
import { chip } from "../components/QuoteSimulator";
import { btn, PageIntro, Pill, UploadIcon } from "../components/ui";
import { CONTACT } from "../data/content";
import { computeQuote, euro, findProduct, products, type Sides, type Turnaround } from "../data/pricing";
import { mailto, send, track, upload, type SendResult } from "../lib/api";
import { cn } from "../utils/cn";

type Tab = "impression" | "creation" | "suivi" | "rdv";

const TABS: Array<[Tab, string]> = [
  ["impression", "Double devis impression"],
  ["creation", "Création, Web & Formation"],
  ["suivi", "Suivi de commande"],
  ["rdv", "Rendez-vous"],
];

export default function Devis({ params }: { params: URLSearchParams }) {
  const requested = params.get("onglet");
  const [tab, setTab] = useState<Tab>(requested === "creation" || requested === "suivi" || requested === "rdv" ? requested : "impression");

  return (
    <>
      <PageIntro arrow="oliveDR" title="Configurateur de double devis & contact" eu="Aurrekontu bikoitza" sub="Devis gratuit · Réponse sous 48 h · Sans engagement">
        <p className="mx-auto max-w-3xl text-center">
          Comparez instantanément notre tarif Classique et notre alternative Éco-responsable. Aucun paiement en ligne : chaque fichier
          est vérifié avant validation.
        </p>
      </PageIntro>

      <section className="container-site mt-6">
        <div role="tablist" className="card flex flex-wrap justify-center gap-2 p-2">
          {TABS.map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={chip(tab === id, "flex-1 whitespace-nowrap py-2")}>
              {label}
            </button>
          ))}
        </div>
        <div className="mt-5" role="tabpanel">
          {tab === "impression" && <PrintQuote params={params} />}
          {tab === "creation" && <CreationRequest initialType={params.get("type")} />}
          {tab === "suivi" && <Tracking />}
          {tab === "rdv" && (
            <div className="card mx-auto max-w-3xl p-5 md:p-7">
              <h2 className="text-2xl font-medium">Parlons-en de vive voix, autour d’un café ou d’un thé</h2>
              <p className="mb-5 mt-1">
      Échange de 15 à 30 minutes gratuit et sans engagement, à l’Atelier (Pépinière LUTXI Mintegia · Saint-Jean-le-Vieux/Donazaharre),
              par téléphone ou en visio.
              </p>
              <AppointmentForm />
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function Step({ n, title, aside, children }: { n: number; title: string; aside?: string; children: React.ReactNode }) {
  return (
    <fieldset className="card p-5 md:p-6">
      <legend className="sr-only">{title}</legend>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-medium">
          <span className="mr-2 text-brand-olive">{n}.</span>
          {title}
        </h2>
        {aside && <span className="text-[13px] text-title/70">{aside}</span>}
      </div>
      {children}
    </fieldset>
  );
}

function PrintQuote({ params }: { params: URLSearchParams }) {
  const initial = findProduct(params.get("produit"));
  const delayParam = params.get("delai");
  const [slug, setSlug] = useState(initial.slug);
  const product = findProduct(slug);

  const [format, setFormat] = useState(initial.formats[0]);
  const [sides, setSides] = useState<Sides>(params.get("faces") === "recto" || !initial.supportsDoubleSided ? "recto" : "recto-verso");
  const [quantity, setQuantity] = useState(Number(params.get("qte")) || initial.minQuantity);
  const [paperClassic, setPaperClassic] = useState(initial.papersClassic[0].label);
  const [paperEco, setPaperEco] = useState(initial.papersEco[0].label);
  const [finish, setFinish] = useState(initial.finishes[0].label);
  const [turnaround, setTurnaround] = useState<Turnaround>(delayParam === "express" || delayParam === "precommande-2027" ? delayParam : "standard");
  const [option, setOption] = useState("les_deux");
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [preflight, setPreflight] = useState(true);
  const [client, setClient] = useState({ name: "", company: "", email: "", phone: "", notes: "" });
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SendResult | null>(null);

  const effectiveSides: Sides = product.supportsDoubleSided ? sides : "recto";
  const quote = computeQuote(product, {
    quantity,
    format,
    sides: effectiveSides,
    turnaround,
    paperClassicLabel: paperClassic,
    paperEcoLabel: paperEco,
    finishLabel: finish,
  });

  function chooseProduct(next: string) {
    const p = findProduct(next);
    setSlug(next);
    setFormat(p.formats[0]);
    setSides(p.supportsDoubleSided ? "recto-verso" : "recto");
    setQuantity(p.minQuantity);
    setPaperClassic(p.papersClassic[0].label);
    setPaperEco(p.papersEco[0].label);
    setFinish(p.finishes[0].label);
  }

  function pickFile(f: File | undefined) {
    if (!f) return;
    if (f.size > 20 * 1024 * 1024) {
      setFileError("Fichier trop volumineux (20 Mo maximum).");
      return;
    }
    setFileError("");
    setFile(f);
  }

  function onDrop(e: DragEvent) {
    e.preventDefault();
    pickFile(e.dataTransfer.files[0]);
  }

  const setField = (key: keyof typeof client) => (e: { target: { value: string } }) => setClient((c) => ({ ...c, [key]: e.target.value }));
  const optionLabel = option === "les_deux" ? "Les deux devis" : option === "eco" ? "Éco-responsable" : "Classique";

  const mail = mailto(`Demande de double devis · ${product.name}`, [
    ["Support", product.name],
    ["Format", format],
    ["Quantité", `${quote.quantity} ex.`],
    ["Faces", effectiveSides === "recto-verso" ? "Recto / Verso" : "Recto seul"],
    ["Papier classique", paperClassic],
    ["Papier éco-responsable", paperEco],
    ["Finition", finish],
    ["Délai", quote.turnaroundLabel],
    ["Estimation classique", `${euro(quote.classicCents)} HT`],
    ["Estimation éco-responsable", `${euro(quote.ecoCents)} HT`],
    ["Devis souhaité", optionLabel],
    ["Contrôle PAO offert", preflight ? "Oui" : "Non"],
    ["Fichier", file ? `${file.name} (à joindre à cet e-mail)` : null],
    ["Nom", client.name],
    ["Structure", client.company],
    ["E-mail", client.email],
    ["Téléphone", client.phone],
    ["Précisions", client.notes],
  ]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    let artwork: Record<string, any> | null = null;
    if (file) {
      const uploaded = await upload(file);
      if (uploaded.status === "sent") artwork = uploaded.data;
    }
    setResult(
      await send("/api/quotes", {
        requestType: "impression",
        productId: product.id,
        productName: product.name,
        selectedOption: option,
        format,
        quantity: quote.quantity,
        sides: effectiveSides,
        paperClassic,
        paperEco,
        finish,
        turnaround,
        clientName: client.name,
        clientCompany: client.company || null,
        clientEmail: client.email,
        clientPhone: client.phone || null,
        notes: client.notes || null,
        artworkFileName: artwork?.originalName ?? null,
        artworkStoredName: artwork?.storedName ?? null,
        artworkSizeBytes: artwork?.sizeBytes ?? null,
        artworkMimeType: artwork?.mimeType ?? null,
        needsPreflightCheck: preflight,
      }),
    );
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="grid items-start gap-5 lg:grid-cols-[1.6fr_1fr]">
      <div className="space-y-5">
        <Step n={1} title="Support d’impression" aside={product.inHouse2027 ? "Presse interne 2027" : "Partenaire local"}>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {products.map((p) => (
              <button key={p.slug} type="button" aria-pressed={p.slug === slug} onClick={() => chooseProduct(p.slug)} className={chip(p.slug === slug, "py-2")}>
                {p.name}
              </button>
            ))}
          </div>
          <p className="mt-3 text-[14.5px]">{product.description}</p>
        </Step>

        <Step n={2} title="Format, quantité & impression">
          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <span className="label">Format / pagination</span>
              <select className="field" value={format} onChange={(e) => setFormat(e.target.value)}>
                {product.formats.map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
            </label>
            <div>
              <span className="label">Faces imprimées (CMJN)</span>
              <div className="flex gap-2">
                <button type="button" aria-pressed={effectiveSides === "recto"} onClick={() => setSides("recto")} className={chip(effectiveSides === "recto", "flex-1 py-2")}>
                  Recto seul
                </button>
                {product.supportsDoubleSided && (
                  <button type="button" aria-pressed={effectiveSides === "recto-verso"} onClick={() => setSides("recto-verso")} className={chip(effectiveSides === "recto-verso", "flex-1 py-2")}>
                    Recto / Verso
                  </button>
                )}
              </div>
            </div>
          </div>
          <span className="label mt-4">Quantité (exemplaires)</span>
          <div className="flex flex-wrap items-center gap-2">
            {product.quantityTiers.map((q) => (
              <button key={q} type="button" aria-pressed={q === quantity} onClick={() => setQuantity(q)} className={chip(q === quantity)}>
                {q}
              </button>
            ))}
            <label className="ml-auto flex items-center gap-2 text-[14px]">
              Autre :
              <input type="number" min={1} max={100000} className="field w-28 py-1.5" value={quantity || ""} onChange={(e) => setQuantity(Number(e.target.value))} />
            </label>
          </div>
        </Step>

        <Step n={3} title="Papiers comparés, finition & délai">
          <p className="-mt-2 mb-3 text-[14.5px]">Choisissez les deux papiers à mettre face à face dans votre double devis.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <span className="label">Papier option Classique</span>
              <select className="field" value={paperClassic} onChange={(e) => setPaperClassic(e.target.value)}>
                {product.papersClassic.map((p) => (
                  <option key={p.label}>{p.label}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="label !text-brand">Papier option Éco-responsable</span>
              <select className="field !border-brand-olive" value={paperEco} onChange={(e) => setPaperEco(e.target.value)}>
                {product.papersEco.map((p) => (
                  <option key={p.label} value={p.label}>
                    {p.label} ({p.badge})
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="label">Finition / façonnage</span>
              <select className="field" value={finish} onChange={(e) => setFinish(e.target.value)}>
                {product.finishes.map((f) => (
                  <option key={f.label} value={f.label}>
                    {f.label}
                    {f.ecoFriendly ? " · Éco" : ""}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="label">Délai souhaité</span>
              <select className="field" value={turnaround} onChange={(e) => setTurnaround(e.target.value as Turnaround)}>
                <option value="standard">Standard ({product.availableNow ? product.leadTimeNow : product.leadTime2027})</option>
                <option value="express">Express prioritaire 24/48 h (+22 %)</option>
                <option value="precommande-2027">Pré-réservation Janv. 2027 (-8 % lancement)</option>
              </select>
            </label>
          </div>
        </Step>

        <Step n={4} title="Votre fichier (facultatif)" aside="PDF, AI, EPS, SVG, PNG, JPG, ZIP · Max 20 Mo">
          <label
            onDragOver={(e) => e.preventDefault()}
            onDrop={onDrop}
            className="flex cursor-pointer flex-col items-center gap-1 rounded-[14px] border-2 border-dashed border-brand-pale bg-brand-pale/10 p-6 text-center text-brand transition-colors hover:border-brand-olive"
          >
            <UploadIcon />
            <span className="font-medium text-ink">{file ? file.name : "Glissez votre maquette ici ou cliquez pour parcourir"}</span>
            <span className="text-[13px] text-title/80">Pas encore de fichier ? Aucun souci, nous pouvons aussi le créer pour vous.</span>
            <input type="file" accept=".pdf,.ai,.eps,.svg,.png,.jpg,.jpeg,.zip" className="sr-only" onChange={(e) => pickFile(e.target.files?.[0])} />
          </label>
          {file && (
            <button type="button" onClick={() => setFile(null)} className="mt-2 text-[13px] text-brand-rust underline">
              Retirer le fichier
            </button>
          )}
          {fileError && <p className="mt-2 text-[14px] text-brand-rust">{fileError}</p>}
          <label className="mt-3 flex cursor-pointer items-start gap-2 text-[14.5px]">
            <input type="checkbox" checked={preflight} onChange={(e) => setPreflight(e.target.checked)} className="mt-1 h-4 w-4 accent-brand" />
            <span>
              Inclure la <strong>vérification prépresse offerte</strong> (CMJN, bords perdus 3 mm, résolution 300 dpi, polices).
            </span>
          </label>
        </Step>

        <Step n={5} title="Vos coordonnées">
          <div className="grid gap-3 sm:grid-cols-2">
            <label>
              <span className="label">Nom complet *</span>
              <input required className="field" placeholder="Prénom Nom" value={client.name} onChange={setField("name")} />
            </label>
            <label>
              <span className="label">Entreprise / Association / Mairie</span>
              <input className="field" placeholder="Facultatif" value={client.company} onChange={setField("company")} />
            </label>
            <label>
              <span className="label">E-mail *</span>
              <input required type="email" className="field" placeholder="vous@exemple.fr" value={client.email} onChange={setField("email")} />
            </label>
            <label>
              <span className="label">Téléphone</span>
              <input type="tel" className="field" placeholder="06 00 00 00 00" value={client.phone} onChange={setField("phone")} />
            </label>
          </div>
          <label className="mt-3 block">
            <span className="label">Précisions / besoin de création graphique</span>
            <textarea rows={3} className="field" placeholder="Date souhaitée, plusieurs modèles différents, mise en page, retrait à l’atelier..." value={client.notes} onChange={setField("notes")} />
          </label>
        </Step>
      </div>

      <aside className="card p-5 lg:sticky lg:top-24" aria-live="polite">
        <div className="text-center">
          <img src={icons.prix} alt="" className="mx-auto h-[70px]" />
          <Pill>Bon d’estimation · Double devis</Pill>
          <p className="mt-2 font-display text-2xl font-medium">{product.name}</p>
          <p className="text-[13.5px]">
            {quote.quantity} ex. · {format} · {effectiveSides === "recto-verso" ? "R/V" : "Recto"}
          </p>
        </div>

        <div className="mt-4 rounded-[14px] border border-brand-line p-4">
          <p className="flex items-baseline justify-between font-display font-semibold">
            Option A · Classique
            <span className="text-2xl">
              {euro(quote.classicCents)} <span className="text-xs">HT</span>
            </span>
          </p>
          <p className="text-[13px]">{quote.paperClassic.label}</p>
          <p className="text-[12.5px] text-title/80">
            {euro(quote.classicUnitCents, 3)} / ex. · {euro(quote.classicTtcCents, 2)} TTC
          </p>
        </div>
        <div className="mt-3 rounded-[14px] border-2 border-brand-olive bg-brand-pale/20 p-4">
          <p className="flex items-baseline justify-between font-display font-semibold text-brand">
            🌱 Option B · Éco
            <span className="text-2xl">
              {euro(quote.ecoCents)} <span className="text-xs">HT</span>
            </span>
          </p>
          <p className="text-[13px]">{quote.paperEco.label}</p>
          <p className="text-[12.5px] text-title/80">
            {euro(quote.ecoUnitCents, 3)} / ex. · {euro(quote.ecoTtcCents, 2)} TTC
          </p>
          <p className="text-[12.5px] font-medium text-brand-olive">
            {quote.deltaCents >= 0 ? "+" : "−"}
            {euro(Math.abs(quote.deltaCents))} · -{quote.co2SavedGrams.toLocaleString("fr-FR")} g CO₂ (indicatif)
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Devis souhaité">
          {[
            ["les_deux", "✓ Les deux devis (recommandé)"],
            ["classique", "Classique"],
            ["eco", "Éco"],
          ].map(([id, label]) => (
            <button key={id} type="button" aria-pressed={option === id} onClick={() => setOption(id)} className={chip(option === id, "flex-1 text-[13px]")}>
              {label}
            </button>
          ))}
        </div>

        <dl className="mt-4 space-y-1 border-t border-brand-beige pt-3 text-[13.5px]">
          {[
            ["Finition", finish],
            ["Délai", quote.turnaroundLabel],
            ["Contrôle PAO", preflight ? "Offert" : "Non demandé"],
          ].map(([term, value]) => (
            <div key={term} className="flex justify-between gap-3">
              <dt>{term}</dt>
              <dd className="text-right font-medium">{value}</dd>
            </div>
          ))}
        </dl>

        {result && (
          <div className="mt-4">
            <FormResult result={result} mailHref={mail} success="Votre double devis officiel vous sera confirmé sous 24-48 h." onReset={() => setResult(null)} />
          </div>
        )}
        {(!result || result.status === "rejected") && (
          <button type="submit" disabled={busy} className={btn("brand", "mt-4 w-full")}>
            {busy ? "Envoi…" : "→ Valider & demander mon devis officiel"}
          </button>
        )}
        <p className="mt-3 text-[12px] text-title/70">
          Estimation indicative sans paiement en ligne ni engagement. Le devis définitif vous sera confirmé sous 24/48 h.
        </p>
      </aside>
    </form>
  );
}

const CATEGORIES = [
  { id: "studio", label: "Graphisme & Identité", first: 0 },
  { id: "web", label: "Web & Digital", first: 3 },
  { id: "formation", label: "Formation & Coaching", first: 6 },
];
const PRESTATIONS = [
  "Création d’identité visuelle & logo",
  "Mise en page de supports imprimés",
  "Packaging, étiquettes & signalétique",
  "Site vitrine WordPress éco-conçu",
  "Refonte & optimisation de site existant",
  "Community management & supports digitaux",
  "Formation WordPress / Éco-graphisme",
  "Coaching individuel (forfait 3, 5 ou 10 h)",
  "Audit & conseil communication",
];
const BUDGETS = ["Moins de 500 €", "500 € – 1 500 €", "1 500 € – 3 000 €", "3 000 € – 6 000 €", "Plus de 6 000 €", "À définir ensemble"];

function CreationRequest({ initialType }: { initialType: string | null }) {
  const start = CATEGORIES.find((c) => c.id === initialType) ?? CATEGORIES[0];
  const [category, setCategory] = useState(start.id);
  const [prestation, setPrestation] = useState(PRESTATIONS[start.first]);
  const [budget, setBudget] = useState(BUDGETS[1]);
  const [client, setClient] = useState({ name: "", company: "", email: "", phone: "", notes: "" });
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SendResult | null>(null);
  const setField = (key: keyof typeof client) => (e: { target: { value: string } }) => setClient((c) => ({ ...c, [key]: e.target.value }));

  const mail = mailto(`Brief · ${prestation}`, [
    ["Prestation", prestation],
    ["Budget indicatif", budget],
    ["Nom", client.name],
    ["Structure", client.company],
    ["E-mail", client.email],
    ["Téléphone", client.phone],
    ["Besoin", client.notes],
  ]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setResult(
      await send("/api/quotes", {
        requestType: category,
        productId: null,
        productName: prestation,
        selectedOption: "les_deux",
        budgetRange: budget,
        turnaround: "standard",
        clientName: client.name,
        clientCompany: client.company || null,
        clientEmail: client.email,
        clientPhone: client.phone || null,
        notes: client.notes,
        artworkFileName: null,
        artworkStoredName: null,
        artworkSizeBytes: null,
        artworkMimeType: null,
        needsPreflightCheck: false,
      }),
    );
    setBusy(false);
  }

  return (
    <div className="card mx-auto max-w-3xl p-5 md:p-7">
      <h2 className="text-2xl font-medium">Parlez-nous de votre projet créatif, web ou formation</h2>
      <p className="mt-1">
        Là aussi, nous pouvons vous présenter une approche classique et une alternative éco-responsable (hébergement vert, sobriété,
        circuit court).
      </p>
      {result && result.status !== "rejected" ? (
        <div className="mt-5">
          <FormResult result={result} mailHref={mail} success="Nous revenons vers vous sous 48 h." onReset={() => setResult(null)} />
        </div>
      ) : (
        <form onSubmit={submit} className="mt-5 space-y-3">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={category === c.id}
                onClick={() => {
                  setCategory(c.id);
                  setPrestation(PRESTATIONS[c.first]);
                }}
                className={chip(category === c.id, "flex-1")}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label>
              <span className="label">Prestation souhaitée *</span>
              <select className="field" value={prestation} onChange={(e) => setPrestation(e.target.value)}>
                {PRESTATIONS.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="label">Fourchette budgétaire indicative</span>
              <select className="field" value={budget} onChange={(e) => setBudget(e.target.value)}>
                {BUDGETS.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="label">Nom complet *</span>
              <input required className="field" value={client.name} onChange={setField("name")} />
            </label>
            <label>
              <span className="label">Structure / Activité</span>
              <input className="field" value={client.company} onChange={setField("company")} />
            </label>
            <label>
              <span className="label">E-mail *</span>
              <input required type="email" className="field" value={client.email} onChange={setField("email")} />
            </label>
            <label>
              <span className="label">Téléphone</span>
              <input type="tel" className="field" value={client.phone} onChange={setField("phone")} />
            </label>
          </div>
          <label className="block">
            <span className="label">Décrivez votre besoin, vos objectifs & échéances *</span>
            <textarea required rows={4} className="field" placeholder="Contexte, public cible, financement OPCO souhaité, date de lancement..." value={client.notes} onChange={setField("notes")} />
          </label>
          {result?.status === "rejected" && <FormResult result={result} mailHref={mail} success="" />}
          <button type="submit" disabled={busy} className={btn("brand", "w-full")}>
            → Envoyer mon brief (réponse sous 48 h)
          </button>
        </form>
      )}
    </div>
  );
}

const STEPS = [
  ["nouveau", "Nouvelle demande"],
  ["en_etude", "En étude & PAO"],
  ["devis_envoye", "Double devis envoyé"],
  ["valide", "Validé · BAT OK"],
  ["en_impression", "En impression"],
  ["termine", "Prêt / Livré"],
];

function Tracking() {
  const [ref, setRef] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SendResult | null>(null);
  const quote = result?.status === "sent" ? result.data.quote : null;
  const current = STEPS.findIndex(([id]) => id === quote?.status);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setResult(await track(ref.trim(), email.trim()));
    setBusy(false);
  }

  return (
    <div className="card mx-auto max-w-2xl p-5 md:p-7">
      <h2 className="text-2xl font-medium">Suivre l’avancement d’un devis ou d’un tirage</h2>
      <p className="mt-1">Saisissez la référence remise lors de votre demande (ex. 5G-2026-41A8) et votre adresse e-mail.</p>
      <form onSubmit={submit} className="mt-5 grid gap-3 sm:grid-cols-2">
        <label>
          <span className="label">Référence *</span>
          <input required className="field uppercase" placeholder="5G-2026-XXXX" value={ref} onChange={(e) => setRef(e.target.value)} />
        </label>
        <label>
          <span className="label">Adresse e-mail utilisée *</span>
          <input required type="email" className="field" placeholder="vous@exemple.fr" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <button type="submit" disabled={busy} className={btn("brand", "sm:col-span-2")}>
          → Consulter le statut
        </button>
      </form>
      {result?.status === "rejected" && <p className="mt-4 text-brand-rust">{result.message}</p>}
      {result?.status === "offline" && (
        <p className="mt-4 rounded-[12px] bg-brand-pale/30 p-4">
          Le suivi en ligne n’est pas disponible pour le moment.{" "}
          <a className="font-bold text-brand underline" href={mailto(`Suivi de la demande ${ref}`, [["Référence", ref], ["E-mail", email]])}>
            Écrivez-nous
          </a>{" "}
          ou appelez le {CONTACT.phone}.
        </p>
      )}
      {quote && (
        <div className="mt-5">
          <p className="font-display text-lg font-semibold">
            {quote.reference} · {quote.productName}
          </p>
          <ol className="mt-3 space-y-2">
            {STEPS.map(([id, label], i) => (
              <li key={id} className={cn("flex items-center gap-3", i > current && "text-title/50")}>
                <span className={cn("flex h-6 w-6 items-center justify-center rounded-full text-[12px]", i <= current ? "bg-brand text-white" : "bg-brand-bg")}>
                  {i <= current ? "✓" : i + 1}
                </span>
                {label}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
