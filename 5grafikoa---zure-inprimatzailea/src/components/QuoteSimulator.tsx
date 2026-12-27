import { useState } from "react";
import { computeQuote, euro, findProduct, products, type Sides, type Turnaround } from "../data/pricing";
import { cn } from "../utils/cn";
import { btn, SparkIcon } from "./ui";

export const chip = (active: boolean, className?: string) =>
  cn(
    "rounded-[10px] border px-3 py-1.5 text-[14px] font-medium transition-colors",
    active ? "border-brand bg-brand text-white" : "border-brand-line bg-white text-title hover:border-brand hover:text-brand",
    className,
  );

export function QuoteSimulator() {
  const [slug, setSlug] = useState(products[0].slug);
  const product = findProduct(slug);
  const [qty, setQty] = useState(product.minQuantity);
  const [sides, setSides] = useState<Sides>("recto-verso");
  const [delay, setDelay] = useState<Turnaround>("standard");

  const effectiveSides: Sides = product.supportsDoubleSided ? sides : "recto";
  const quote = computeQuote(product, { quantity: qty, format: product.formats[0], sides: effectiveSides, turnaround: delay });

  function choose(next: string) {
    setSlug(next);
    setQty(findProduct(next).minQuantity);
  }

  return (
    <div className="card p-5 md:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="label !mb-0">01 · Choisissez un support</p>
        <p className="text-[13px] text-title/70">{product.formats[0]}</p>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {products.slice(0, 6).map((p) => (
          <button key={p.slug} type="button" aria-pressed={p.slug === slug} onClick={() => choose(p.slug)} className={chip(p.slug === slug)}>
            {p.name}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="label">02 · Quantité (exemplaires)</p>
          <div className="flex flex-wrap gap-1.5">
            {product.quantityTiers.map((q) => (
              <button key={q} type="button" aria-pressed={q === qty} onClick={() => setQty(q)} className={chip(q === qty, "px-2.5")}>
                {q}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="label">03 · Impression & délai</p>
          <div className="flex flex-wrap gap-1.5">
            {product.supportsDoubleSided && (
              <button
                type="button"
                aria-pressed={sides === "recto-verso"}
                onClick={() => setSides(sides === "recto-verso" ? "recto" : "recto-verso")}
                className={chip(sides === "recto-verso")}
              >
                Recto / Verso
              </button>
            )}
            <button
              type="button"
              aria-pressed={delay === "precommande-2027"}
              onClick={() => setDelay(delay === "precommande-2027" ? "standard" : "precommande-2027")}
              className={chip(delay === "precommande-2027")}
            >
              <SparkIcon /> Lancement 2027 (-8 %)
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <div className="rounded-[14px] border border-brand-line p-4">
          <p className="flex items-center justify-between gap-2 font-display font-semibold text-title">
            Devis Classique <span className="rounded-full bg-brand-bg px-2 py-0.5 text-[11px] font-medium">Standard</span>
          </p>
          <p className="mt-1 font-display text-3xl font-semibold">
            {euro(quote.classicCents)} <span className="text-sm font-medium">HT</span>
          </p>
          <p className="text-[13px] text-title">soit {euro(quote.classicUnitCents, 3)} / ex.</p>
          <p className="mt-3 border-t border-brand-line/60 pt-2 text-[13px]">{quote.paperClassic.label}</p>
        </div>
        <div className="rounded-[14px] border-2 border-brand-olive bg-brand-pale/20 p-4">
          <p className="flex items-center justify-between gap-2 font-display font-semibold text-brand">
            🌱 Devis Éco-responsable{" "}
            <span className="rounded-full bg-brand-pale px-2 py-0.5 text-[11px] font-medium">{quote.paperEco.badge}</span>
          </p>
          <p className="mt-1 flex items-baseline justify-between font-display text-3xl font-semibold text-brand">
            <span>
              {euro(quote.ecoCents)} <span className="text-sm font-medium">HT</span>
            </span>
            <span className="text-[13px] font-medium">
              {quote.deltaCents >= 0 ? "+" : "−"}
              {euro(Math.abs(quote.deltaCents))}
            </span>
          </p>
          <p className="text-[13px] text-brand-olive">≈ {quote.co2SavedGrams.toLocaleString("fr-FR")} g CO₂ évités (indicatif)</p>
          <p className="mt-3 border-t border-brand-olive/30 pt-2 text-[13px]">{quote.paperEco.label}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-[13px] text-title">✓ Contrôle PAO (CMJN, 300 dpi, bords perdus) offert sur chaque commande</p>
        <a
          href={`#/devis?produit=${slug}&qte=${qty}&delai=${delay}&faces=${effectiveSides}`}
          className={btn("brand", "shrink-0")}
        >
          → Personnaliser & envoyer
        </a>
      </div>
    </div>
  );
}
