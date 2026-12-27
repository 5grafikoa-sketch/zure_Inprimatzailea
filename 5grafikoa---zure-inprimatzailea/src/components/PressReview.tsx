import { photos } from "../assets";
import { CONTACT } from "../data/content";
import { Arrow, btn } from "./ui";

export function PressReview() {
  return (
    <section className="container-site mt-14" aria-labelledby="presse">
      <Arrow name="redDL" className="mx-auto mb-3 w-[72px]" />
      <div className="card grid gap-8 p-5 md:p-6 lg:grid-cols-[1.12fr_1fr]">
        <div>
          <div className="flex items-start gap-3">
            <span className="mt-3 h-[2px] w-7 bg-brand-yellow" aria-hidden="true" />
            <div>
              <p className="font-display font-semibold text-brand-yellow">Revue de presse</p>
              <h2 id="presse" className="text-2xl font-medium">
                On parle de nous !
              </h2>
            </div>
          </div>
          <figure className="mt-4">
            <img
              src={photos.jerome}
              alt="Jérôme May, fondateur de 5grafikoa. © Patrice Crusson"
              className="w-full rounded-[12px]"
              loading="lazy"
            />
            <figcaption className="px-1 pt-3 text-[13px]">
              Jérôme May, fondateur de 5grafikoa, conçoit actuellement affiches, tracts pour les municipales.
              <br />© Crédit photo : Patrice Crusson [SudOuest]
            </figcaption>
          </figure>
        </div>
        <div className="flex flex-col">
          <img src={photos.sudOuest} alt="Logo du journal Sud Ouest" className="w-[260px] md:w-[300px]" loading="lazy" />
          <h3 className="mt-3 text-lg font-semibold">Édition PAYS BASQUE</h3>
          <p className="mt-1 font-display text-[19px] leading-snug text-title">
            Installé à Estérençuby, l’Atelier 5grafikoa accompagne artisans, commerçants, entreprises locales, associations et
            collectivités locales dans la création d’une communication visuelle authentique et durable.
          </p>
          <p className="mt-3 text-[15px]">
            Discret, Jérôme May, le fondateur de 5grafikoa, un atelier d’écoconception graphique basé à Estérençuby, travaille dans
            l’ombre, notamment en vue des prochaines échéances municipales.
          </p>
          <blockquote className="my-4 border-l-4 border-brand py-3 pl-4 font-display text-[17px] font-medium italic text-title">
            « Mon rôle est d’aider les futurs candidats à sécuriser leurs supports, en évitant les erreurs techniques ou légales qui
            peuvent entraîner des réimpressions coûteuses ou des retards critiques. »
          </blockquote>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
            <p className="text-[13px] text-brand-red">
              <em>Recueilli par Patrice CRUSSON</em>
              <br />
              Publié le 27/02/2026 à 9 h 28.
            </p>
            <a href={CONTACT.article} target="_blank" rel="noreferrer noopener" className={btn("red")}>
              → Lire l’article complet
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
