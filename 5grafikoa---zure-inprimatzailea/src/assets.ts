// Visuels repris du site 5grafikoa.com (logo, illustrations, icônes, flèches) et de la refonte.
import logoFull from "./assets/img/logo-full.svg";
import logoCompact from "./assets/img/logo-compact.svg";
import logoMini from "./assets/img/5grafikoa-2025.svg";
import logoWhiteArrow from "./assets/img/logo-blanc-arrow.svg";

import headerHome from "./assets/img/header-home.avif";
import jerome from "./assets/img/jerome.avif";
import eko from "./assets/img/eko.webp";
import sudOuest from "./assets/img/sud-ouest.avif";
import googleMaps from "./assets/img/google-maps.webp";
import studio2027 from "./assets/img/studio-2027.avif";
import atelierGarazi from "./assets/img/atelier-garazi.avif";
import atelierPapier from "./assets/img/atelier-papier.avif";

import catCartes from "./assets/img/cat-cartes.avif";
import catFlyers from "./assets/img/cat-flyers.avif";
import catAffiches from "./assets/img/cat-affiches.avif";
import catEdition from "./assets/img/cat-edition.avif";
import catPackaging from "./assets/img/cat-packaging.avif";

import iconGaur from "./assets/img/icon-gaur.svg";
import iconBihar from "./assets/img/icon-bihar.svg";
import iconEngagement from "./assets/img/icon-engagement.svg";
import iconConseil from "./assets/img/icon-conseil.svg";
import iconEco from "./assets/img/icon-eco.svg";
import iconAncre from "./assets/img/icon-ancre.avif";
import iconImpression from "./assets/img/icon-impression.svg";
import iconPrix from "./assets/img/icon-prix.svg";

import arrowOliveDR from "./assets/img/arrow-olive-dr.svg";
import arrowSageDL from "./assets/img/arrow-sage-dl.svg";
import arrowLong from "./assets/img/arrow-long.svg";
import arrowYellowDL from "./assets/img/arrow-yellow-dl.svg";
import arrowBlue from "./assets/img/arrow-blue.svg";
import arrowRustDR from "./assets/img/arrow-rust-dr.svg";
import arrowRedDL from "./assets/img/arrow-red-dl.svg";

import aboutBanner from "./assets/img/apropos-banner.avif";
import aboutPortrait from "./assets/img/apropos-portrait.avif";
import about1998 from "./assets/img/apropos-1998.avif";
import aboutJm from "./assets/img/apropos-jm.avif";
import aboutExp from "./assets/img/apropos-exp.avif";
import about2013 from "./assets/img/apropos-2013.avif";
import aboutEco from "./assets/img/apropos-eco.avif";

/** Visuels de la page « À propos » actuelle */
export const about = {
  banner: aboutBanner,
  portrait: aboutPortrait,
  y1998: about1998,
  jm: aboutJm,
  exp: aboutExp,
  y2013: about2013,
  eco: aboutEco,
};

export const logos = { full: logoFull, compact: logoCompact, mini: logoMini, whiteArrow: logoWhiteArrow };

export const photos = { headerHome, jerome, eko, sudOuest, googleMaps, studio2027, atelierGarazi, atelierPapier };

export const icons = {
  gaur: iconGaur,
  bihar: iconBihar,
  engagement: iconEngagement,
  conseil: iconConseil,
  eco: iconEco,
  ancre: iconAncre,
  impression: iconImpression,
  prix: iconPrix,
};

export const arrows = {
  oliveDR: arrowOliveDR,
  sageDL: arrowSageDL,
  long: arrowLong,
  yellowDL: arrowYellowDL,
  blue: arrowBlue,
  rustDR: arrowRustDR,
  redDL: arrowRedDL,
};

const byFile: Record<string, string> = {
  "cat-cartes": catCartes,
  "cat-flyers": catFlyers,
  "cat-affiches": catAffiches,
  "cat-edition": catEdition,
  "cat-packaging": catPackaging,
  "atelier-papier": atelierPapier,
  "atelier-garazi": atelierGarazi,
};

/** Associe les chemins d'images de la refonte ("/images/cat-cartes.jpg") aux visuels optimisés. */
export function localImage(path: string) {
  const key = path.split("/").pop()?.replace(/\.\w+$/, "") ?? "";
  return byFile[key] ?? catCartes;
}
