// Catalogue et moteur de double devis repris à l'identique de la refonte en production.
import productsJson from "./products.json";

export type Paper = { label: string; grammage: string; multiplier: number; badge?: string };
export type Finish = { label: string; priceCents: number; ecoFriendly: boolean; perThousandCents?: number };
export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  imageUrl: string;
  inHouse2027: boolean;
  availableNow: boolean;
  leadTimeNow: string;
  leadTime2027: string;
  supportsDoubleSided: boolean;
  baseSetupPriceCents: number;
  unitPriceCents: number;
  ecoMultiplier: number;
  minQuantity: number;
  quantityTiers: number[];
  formats: string[];
  papersClassic: Paper[];
  papersEco: Paper[];
  finishes: Finish[];
};

export type Turnaround = "standard" | "express" | "precommande-2027";
export type Sides = "recto" | "recto-verso";

export const products = productsJson as unknown as Product[];

export const findProduct = (slug: string | null) => products.find((p) => p.slug === slug) ?? products[0];

export const categoryLabels: Record<string, string> = {
  "petit-format": "Petit format",
  edition: "Édition & Brochures",
  "grand-format": "Grand format",
  packaging: "Packaging & Étiquettes",
  signaletique: "Signalétique & PLV",
};

function formatFactor(format: string | undefined, formats: string[]) {
  if (!format || formats.length === 0) return 1;
  const index = formats.findIndex((f) => f === format);
  if (index <= 0) return 1;
  const f = format.toUpperCase();
  if (f.includes("A1") || f.includes("60×80") || f.includes("200×")) return 2.15;
  if (f.includes("A2") || f.includes("40×60") || f.includes("100×")) return 1.65;
  if (f.includes("A3") || f.includes("32×45")) return 1.38;
  if (f.includes("A4") && !formats[0].toUpperCase().includes("A4")) return 1.28;
  if (f.includes("3 VOLETS") || f.includes("24 PAGES") || f.includes("32 PAGES")) return 1.42;
  if (f.includes("16 PAGES")) return 1.25;
  return 1 + Math.min(0.08 * index, 0.35);
}

export type QuoteOptions = {
  quantity: number;
  format?: string;
  sides: Sides;
  turnaround: Turnaround;
  paperClassicLabel?: string;
  paperEcoLabel?: string;
  finishLabel?: string;
};

export function computeQuote(product: Product, options: QuoteOptions) {
  const qty = Math.max(1, Math.min(1e5, Math.round(Number(options.quantity) || product.minQuantity)));
  const doubleSided = product.supportsDoubleSided && options.sides === "recto-verso";
  const factor = formatFactor(options.format, product.formats);
  const ratio = Math.max(1, qty / Math.max(1, product.minQuantity));
  const degressive =
    ratio <= 1 ? 1 : ratio <= 2.5 ? 0.84 : ratio <= 5 ? 0.72 : ratio <= 10 ? 0.61 : ratio <= 25 ? 0.51 : 0.44;
  const classic = product.papersClassic.find((p) => p.label === options.paperClassicLabel) ?? product.papersClassic[0];
  const eco = product.papersEco.find((p) => p.label === options.paperEcoLabel) ?? product.papersEco[0];
  const finish = product.finishes.find((f) => f.label === options.finishLabel) ?? product.finishes[0];
  const finishCost = (finish?.priceCents ?? 0) + Math.round(((finish?.perThousandCents ?? 0) * qty) / 1000);

  let turn = 1;
  let turnaroundLabel = `Standard (${product.availableNow ? product.leadTimeNow : product.leadTime2027})`;
  if (options.turnaround === "express") {
    turn = 1.22;
    turnaroundLabel = "Express prioritaire (24–48 h)";
  } else if (options.turnaround === "precommande-2027") {
    turn = 0.92;
    turnaroundLabel = "Pré-réservation Janv. 2027 (-8 %)";
  }

  const printing = product.unitPriceCents * qty * degressive * factor * (doubleSided ? 1.24 : 1);
  const classicRaw = (product.baseSetupPriceCents + printing * (classic?.multiplier ?? 1) + finishCost) * turn;
  const ecoFinishCost = finish?.ecoFriendly ? finishCost : Math.round(1.12 * finishCost);
  const ecoRaw =
    (product.baseSetupPriceCents +
      printing * (eco?.multiplier ?? product.ecoMultiplier) * product.ecoMultiplier +
      ecoFinishCost) *
    turn;

  const classicCents = Math.max(1500, 100 * Math.round(classicRaw / 100));
  const ecoCents = Math.max(1600, 100 * Math.round(ecoRaw / 100));
  const co2Base =
    product.category === "grand-format" || product.category === "signaletique"
      ? 145
      : product.category === "edition"
        ? 42
        : product.category === "packaging"
          ? 18
          : product.slug === "cartes-de-visite"
            ? 2.4
            : 7.5;

  return {
    quantity: qty,
    classicCents,
    ecoCents,
    classicUnitCents: Math.max(1, Math.round(classicCents / qty)),
    ecoUnitCents: Math.max(1, Math.round(ecoCents / qty)),
    deltaCents: ecoCents - classicCents,
    classicTtcCents: Math.round(1.2 * classicCents),
    ecoTtcCents: Math.round(1.2 * ecoCents),
    co2SavedGrams: Math.max(180, Math.round(co2Base * qty * factor + 350)),
    paperClassic: classic,
    paperEco: eco,
    finish,
    turnaroundLabel,
  };
}

export const startingPrice = (p: Product) =>
  computeQuote(p, {
    quantity: p.quantityTiers[0] ?? p.minQuantity,
    format: p.formats[0],
    sides: "recto",
    turnaround: "standard",
  }).classicCents;

export const euro = (cents: number, digits?: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: digits ?? (cents % 100 ? 2 : 0),
    maximumFractionDigits: digits ?? 2,
  }).format(cents / 100);
