import { logos, photos } from "../assets";
import { CONTACT } from "../data/content";
import { products } from "../data/pricing";
import { LockIcon } from "./ui";

export function Footer() {
  return (
    <footer className="mt-16">
      <div className="container-site">
        <img src={logos.whiteArrow} alt="5grafikoa" className="relative z-10 mx-auto -mb-1 w-[280px] md:w-[370px]" />
        <div className="card grid gap-8 px-5 py-6 text-[15px] md:grid-cols-3 md:px-8">
          <div>
            <h3 className="text-xl">
              Adresse • <em className="text-brand-rust">Helbidea</em> :
            </h3>
            <p className="mt-2">
              {CONTACT.site}
              <br />
              {CONTACT.street},
              <br />
              {CONTACT.city}
              <br />
              <span className="text-[13px] font-medium text-brand-olive">Presse numérique à l’atelier dès janvier 2027</span>
            </p>
            <h3 className="mt-5 text-xl">
              Contact • <em className="text-brand-yellow">Harremana</em> :
            </h3>
            <p className="mt-2">
              Mobile / <em>Mugikorra : </em>
              <a href={CONTACT.phoneHref} className="font-bold text-brand hover:text-brand-yellow">
                {CONTACT.phone}
              </a>
              <br />
              E-mail / <em>E-posta</em> :{" "}
              <a href={`mailto:${CONTACT.email}`} className="font-bold text-brand hover:text-brand-yellow">
                {CONTACT.email}
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-xl">
              Horaires • <em className="text-brand">Ordutegiak</em> :
            </h3>
            <p className="mt-1">
              <span className="font-display font-medium">Du lundi au vendredi.</span>
              <br />
              <em>Astelehenetik ostiralera :</em> <strong>8:30 · 17:30</strong>
              <br />
              Samedi • <em>Larunbata</em> : <strong>9:00 · 12:00 *</strong>
              <br />
              <span className="text-[13px] text-title/80">* (sur rendez-vous / Aldez aurretik hitzordua eskatuta)</span>
            </p>
            <div className="mt-5 text-center">
              <p className="font-display text-[15px]">
                <strong className="text-brand-olive">Restez connecté·es !</strong>
                <br />
                Suivez L’Atelier 5grafikoa sur les réseaux sociaux.
                <br />
                <em lang="eu">Egon konektaturik! Jarraitu 5grafikoa lantegia sare sozialetan:</em>
              </p>
              <Socials />
            </div>
          </div>

          <div className="text-center">
            <p>Suivez ce lien : pour venir à notre Atelier ou simplement pour partager un café.</p>
            <p lang="eu" className="mt-1 font-bold italic text-brand-green">
              Jarraitu esteka hau: gure tailerrera etortzeko edo kafe bat partekatzeko.
            </p>
            <a href={CONTACT.maps} target="_blank" rel="noreferrer noopener" className="mt-2 inline-flex flex-col items-center gap-1 text-[13px]">
              <img src={photos.googleMaps} alt="Lien Google Maps" className="h-10 w-10 transition-transform hover:scale-110" />
              Cliquez sur le lien Google Maps
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <div className="container-site grid gap-6 border-t border-brand-line py-6 text-[12.5px] md:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <p>
            🍪 Le respect de votre vie privée est de la plus haute importance pour nous. Aucun cookie d’analyse, de performance ni de
            publicité. Aucun suivi de navigation ni recoupement de données.
          </p>
          <nav aria-label="Explorer">
            <p className="font-display font-semibold text-brand">Explorer</p>
            <ul className="mt-1 space-y-0.5">
              {[
                ["/impression", "Catalogue impression"],
                ["/devis", "Double devis express"],
                ["/creation", "Création Graphique, Web & Formation"],
                ["/cap-2027", "Ouverture de l’Atelier 2027"],
                ["/realisations", "Réalisations"],
                ["/atelier", "À propos de l’Atelier"],
              ].map(([to, label]) => (
                <li key={to}>
                  <a href={`#${to}`} className="hover:text-brand-olive">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Impression">
            <p className="font-display font-semibold text-brand">Impression</p>
            <ul className="mt-1 space-y-0.5">
              {products.slice(0, 6).map((p) => (
                <li key={p.slug}>
                  <a href={`#/devis?produit=${p.slug}`} className="hover:text-brand-olive">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:text-center">
            <p>
              Site sobre · Zéro traceur publicitaire
              <br />
              Notre site est hébergé de manière écologique par{" "}
              <a href="https://www.infomaniak.com/fr/ecologie" target="_blank" rel="noreferrer noopener" className="font-bold text-brand-blue">
                Infomaniak
              </a>{" "}
              (alimenté en énergie 100 % renouvelable).
              <br />
              Nous tentons de réduire son impact environnemental.
            </p>
            <p className="mt-2 font-medium text-brand-olive">
              Votre Nouvel Atelier d’impression et d’Éco-conception graphique, au cœur du Pays Basque.
              <br />
              <em lang="eu" className="italic">
                Inprimatze eta ekodiseinu grafikoko lantegi berria Euskal Herriaren bihotzean.
              </em>
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white py-4 text-[12px]">
        <div className="container-site flex flex-col items-center justify-between gap-3 text-center lg:flex-row lg:text-left">
          <div>
            <p>
              © {new Date().getFullYear()} •{" "}
              <img src={logos.mini} alt="5grafikoa" className="inline-block h-4 w-auto align-[-3px]" />
              -ren eskutik • Ce site est éco-conçu 🌱 •{" "}
              <em lang="eu">Webgune hau ekodiseinatua da, Donazaharren (Baxe Nafarroa • Euskal Herria)</em>
            </p>
            <p className="text-[11px] text-title/70">SAS MAIATZEKO GRAFIKOA · SIRET 482 080 918 00030 · NDA 75640505364</p>
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-4 text-[11.5px] font-bold">
            <li>
              <a href="#/atelier?section=mentions" className="hover:text-brand-olive">
                Mentions légales & RGPD
              </a>
            </li>
            <li>
              <a href="#/devis?onglet=suivi" className="hover:text-brand-olive">
                Suivi de devis
              </a>
            </li>
            <li>
              <a href={CONTACT.admin} target="_blank" rel="noreferrer noopener" aria-label="Espace atelier (administration)" className="text-title/60 hover:text-brand">
                <LockIcon />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function Socials() {
  return (
    <ul className="mt-3 flex justify-center gap-6">
      <li>
        <a href={CONTACT.facebook} target="_blank" rel="noreferrer noopener" aria-label="Facebook">
          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="#0866FF">
            <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.1 24 12.07Z" />
          </svg>
        </a>
      </li>
      <li>
        <a href={CONTACT.instagram} target="_blank" rel="noreferrer noopener" aria-label="Instagram">
          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="#E1306C" strokeWidth="2">
            <rect x="2" y="2" width="20" height="20" rx="6" />
            <circle cx="12" cy="12" r="4.5" />
            <circle cx="17.5" cy="6.5" r="1.3" fill="#E1306C" stroke="none" />
          </svg>
        </a>
      </li>
      <li>
        <a href={CONTACT.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="#0A66C2">
            <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
          </svg>
        </a>
      </li>
    </ul>
  );
}
