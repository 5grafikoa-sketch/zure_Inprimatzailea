import { about, photos } from "../assets";
import { AppointmentForm } from "../components/AppointmentForm";
import { PressReview } from "../components/PressReview";
import { btn, SectionTitle } from "../components/ui";
import { CONTACT, TIMELINE } from "../data/content";
import { cn } from "../utils/cn";

const TIMELINE_IMAGES = {
  y1998: about.y1998,
  jm: about.jm,
  y2013: about.y2013,
  eco: about.eco,
  exp: about.exp,
  garazi: photos.atelierGarazi,
};

export default function Atelier() {
  return (
    <>
      <section className="container-site pt-3">
        <img src={about.banner} alt="Montagnes du Pays Basque, à la signature 5grafikoa" className="max-h-[560px] w-full rounded-[20px] object-cover" />
      </section>

      <section className="container-site mt-8 grid items-center gap-6 md:grid-cols-[minmax(0,260px)_1fr]">
        <img src={about.portrait} alt="Portrait de Jérôme May" className="mx-auto w-[200px] rounded-[18px] md:w-full" />
        <div className="card p-5 md:p-7">
          <h1 className="text-2xl font-semibold md:text-[28px]">Jérôme May · Éco-graphiste et fondateur de l’Atelier 5grafikoa</h1>
          <p className="font-display font-medium italic text-title">
            Plus de 25 ans de graphisme et de papier · <span lang="eu">Guri buruz</span>
          </p>
          <p className="mt-3 italic">
            <span lang="eu">Kaixo Jerome naiz</span> · Bonjour, je suis Jérôme.
          </p>
          <p className="mt-3">
            Derrière <strong>5grafikoa</strong>, il y a une passion sincère pour la chaîne graphique, une conviction profonde dans la
            communication responsable et un attachement quotidien au Pays basque.
          </p>
          <blockquote className="mt-4 border-l-4 border-brand pl-4 text-[18px] italic text-brand-olive md:text-[20px]">
            « J’ai créé cet atelier pour proposer une alternative à la communication de masse : un travail artisanal, soigné, où chaque
            projet est une histoire à raconter avec sens et respect. »
          </blockquote>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="#/atelier?section=contact" className={btn("brand")}>
              → Venir prendre un café
            </a>
            <a href="#/cap-2027" className={btn("pale")}>
              → Le projet janvier 2027
            </a>
          </div>
        </div>
      </section>

      <section className="container-site mt-14">
        <SectionTitle title="Du premier pixel à l’Atelier d’aujourd’hui" sub="Un chemin guidé par la maîtrise du métier" />
        <p className="mt-6 font-display text-xl font-semibold text-brand-olive">Mon parcours de graphiste.</p>
        <ol className="mt-4 space-y-6">
          {TIMELINE.map((t, i) => {
            const reverse = i % 2 === 1;
            return (
              <li key={t.date} className={cn("grid items-center gap-4", reverse ? "md:grid-cols-[1fr_300px]" : "md:grid-cols-[300px_1fr]")}>
                <div className={cn("text-center", reverse && "md:order-2")}>
                  <h3 className="text-xl font-semibold">{t.date}</h3>
                  <img
              src={TIMELINE_IMAGES[t.image]}
              alt=""
              className={cn("mx-auto mt-2 rounded-[14px] object-cover", t.image === "garazi" ? "aspect-[16/9] w-full max-w-[300px]" : "h-[170px] w-[170px]")}
              loading="lazy"
            />
                </div>
                <article className="card p-5">
                  <p className="font-display text-lg font-semibold text-brand-olive">{t.title}</p>
                  <p className="mt-1">{t.text}</p>
                </article>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="container-site mt-14">
        <figure className="card p-6 text-center md:p-8">
          <figcaption className="font-display text-xl font-semibold text-brand-olive">Pourquoi le Pays Basque ?</figcaption>
          <blockquote lang="eu" className="mx-auto mt-3 max-w-4xl text-[20px] italic text-brand md:text-[24px]">
            “Agian ez naiz Euskal Herrian sortua, baina harro eta eskertuta nago hemen bizi ahal izateaz.”
          </blockquote>
          <p className="mx-auto mt-2 max-w-4xl text-[17px] italic text-brand-rust md:text-[19px]">
            “Je ne suis peut-être pas né au Pays Basque, mais je suis fier et reconnaissant de pouvoir vivre ici.”
          </p>
        </figure>
      </section>

      <PressReview />

      <section className="container-site mt-14 scroll-mt-24" id="contact">
        <SectionTitle
          title="Et si nous travaillions ensemble ?"
          eu="Eta elgarrekin lan egingo bagenu?"
          sub="Envie d’échanger sur votre projet ?"
        />
        <div className="mt-6 grid items-start gap-5 lg:grid-cols-[1fr_1.35fr]">
          <div>
            <img src={photos.eko} alt="Eko, la mascotte éco-responsable de l’atelier" className="mx-auto w-[210px]" loading="lazy" />
            <div className="card mt-2 p-5 text-center">
              <h3 className="text-xl font-medium text-brand">Atelier d’impression à la Pépinière LUTXI</h3>
              <address className="mt-2 not-italic">
                {CONTACT.site}
                <br />
                {CONTACT.street}
                <br />
                {CONTACT.city}
              </address>
              <p className="text-[14px] font-medium text-brand-olive">Presse numérique opérationnelle dès janvier 2027</p>
              <p className="mt-3">
                <a href={CONTACT.phoneHref} className="font-bold text-brand">
                  {CONTACT.phone}
                </a>
                <br />
                <a href={`mailto:${CONTACT.email}`} className="font-bold text-brand">
                  {CONTACT.email}
                </a>
              </p>
              <p className="mt-3 text-[15px]">
                Lun – Ven : 8:30 · 17:30
                <br />
                Samedi : 9:00 · 12:00 (sur rendez-vous)
              </p>
              <a href={CONTACT.maps} target="_blank" rel="noreferrer noopener" className={btn("pale", "mt-4")}>
                <img src={photos.googleMaps} alt="" className="h-5 w-5" /> Itinéraire Google Maps
              </a>
            </div>
          </div>
          <div className="card p-5 md:p-6">
            <h3 className="mb-4 text-xl font-medium">Réserver un appel ou un café à l’atelier</h3>
            <AppointmentForm />
          </div>
        </div>
      </section>

      <section className="container-site mt-14 scroll-mt-24" id="mentions">
        <div className="grid gap-5 md:grid-cols-2">
          <article className="card p-6 text-[14.5px]">
            <h2 className="text-xl font-medium text-brand">Mentions légales</h2>
            <p className="mt-2">
              <strong>Éditeur & propriétaire :</strong> 5grafikoa · SAS MAIATZEKO GRAFIKOA, SIRET : 482 080 918 00030. Responsable de
              publication : Jérôme May (jerome.may@5grafikoa.com).
            </p>
            <p className="mt-2">
              <strong>Activité de formation :</strong> Déclaration d’Activité enregistrée sous le numéro NDA 75640505364 auprès du Préfet
              de région Nouvelle-Aquitaine (art. L.6351-1 et suivants du Code du travail).
            </p>
            <p className="mt-2">
              <strong>Hébergement recommandé :</strong> Infomaniak Network SA, Rue Eugène-Marziano 25, 1227 Genève (Suisse), énergie
              100 % renouvelable.
            </p>
          </article>
          <article className="card p-6 text-[14.5px]">
            <h2 className="text-xl font-medium text-brand">Confidentialité & RGPD</h2>
            <p className="mt-2">
              Conformément aux valeurs de 5grafikoa, ce site n’utilise aucun cookie publicitaire, pixel ou traceur tiers. Seul un cookie
              technique strictement nécessaire est utilisé pour l’authentification de l’espace d’administration de l’atelier.
            </p>
            <p className="mt-2">
              Les données transmises via les formulaires (devis, suivi, rendez-vous, liste 2027) servent exclusivement à répondre à votre
              demande. Pour exercer vos droits d’accès, de rectification ou de suppression :{" "}
              <a href={`mailto:${CONTACT.email}`} className="font-bold text-brand">
                {CONTACT.email}
              </a>
              .
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
