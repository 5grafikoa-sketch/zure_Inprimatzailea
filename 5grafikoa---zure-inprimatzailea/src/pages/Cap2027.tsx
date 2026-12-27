import { photos } from "../assets";
import { Countdown } from "../components/Countdown";
import { SubscriberForm } from "../components/SubscriberForm";
import { Arrow, btn, PageIntro, Pill, SectionTitle } from "../components/ui";
import { COMPARE, EQUIPMENT, FAQ, ROADMAP } from "../data/content";
import { cn } from "../utils/cn";

export default function Cap2027() {
  return (
    <>
      <PageIntro
        arrow="sageDL"
        title="5grafikoa devient votre atelier d’impression numérique"
        eu="2027ko urtarrila"
        sub="Janvier 2027 · Nouvelle étape"
      >
        <div className="card grid items-center gap-6 p-5 md:p-6 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-[17px] md:text-lg">
              Ce qui était encore notre vision de demain se concrétise. Après le rachat de l’Imprimerie Arizmendi et son transfert à
              Cambo-les-Bains, le bassin de Garazi-Baigorri s’est retrouvé sans imprimeur de proximité : à partir de janvier 2027, nous
              ouvrons notre atelier d’impression à Donazaharre, réunissant dans un même lieu chaleureux la création éco-responsable et
              l’impression numérique locale.
            </p>
            <div className="mt-5">
              <Countdown boxClass="bg-brand-bg" />
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="#/cap-2027?section=inscription" className={btn("brand")}>
                → Réserver mon nuancier gratuit
              </a>
              <a href="#/devis?delai=precommande-2027" className={btn("pale")}>
                → Pré-chiffrer un projet (-8 %)
              </a>
            </div>
          </div>
          <figure>
            <img src={photos.atelierGarazi} alt="Vision d’ambiance de l’atelier à LUTXI Mintegia (INDAR Garapena)" className="w-full rounded-[14px]" />
            <figcaption className="mt-2 flex justify-between text-[13px]">
              <span className="font-display font-semibold text-brand">INDAR Garapena · LUTXI Mintegia · Donazaharre</span>
              <span className="text-title/70">Vision d’ambiance</span>
            </figcaption>
          </figure>
        </div>
      </PageIntro>

      <section className="container-site mt-14">
        <SectionTitle title="Un équipement compact, précis et sobre" sub="Le futur parc atelier" />
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EQUIPMENT.map((e) => (
            <article key={e.title} className="card p-5 text-center">
              <h3 className={cn("text-xl font-medium", e.tone)}>{e.title}</h3>
              <p className="mt-1 font-display text-[14px] font-semibold text-title">{e.spec}</p>
              <p className="mt-3 text-[15px]">{e.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-site mt-14">
        <Arrow name="oliveDR" className="mx-auto mb-3" />
        <SectionTitle title="Concrètement, dès janvier 2027" eu="Gaur eta bihar" sub="Aujourd’hui vs demain · Ce qui change pour vous" />
        <div className="card mt-6 overflow-hidden">
          <table className="w-full text-left text-[15px]">
            <thead className="hidden md:table-header-group">
              <tr className="font-display text-title">
                <th className="p-4">Critère</th>
                <th className="p-4">Aujourd’hui (partenaires locaux)</th>
                <th className="bg-brand-pale/35 p-4 text-brand">Dès janvier 2027 (presse 5grafikoa)</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([criterion, today, tomorrow]) => (
                <tr key={criterion} className="block border-t border-brand-beige p-3 md:table-row md:p-0">
                  <th scope="row" className="block font-display font-semibold md:table-cell md:p-4">
                    {criterion}
                  </th>
                  <td className="block text-title md:table-cell md:p-4">
                    <span className="text-[12px] font-semibold uppercase md:hidden">Aujourd’hui : </span>
                    {today}
                  </td>
                  <td className="block font-medium text-brand md:table-cell md:bg-brand-pale/20 md:p-4">✓ {tomorrow}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="container-site mt-14">
        <SectionTitle title="Les grandes étapes jusqu’à l’ouverture" sub="Feuille de route · 2026 → 2027" />
        <ol className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {ROADMAP.map((r, i) => (
            <li key={r.phase} className={cn("card flex flex-col border-2 p-5", i === 0 ? "border-brand-olive" : i === 3 ? "border-brand-rust" : "border-transparent")}>
              <div className="flex items-center justify-between">
                <span className="font-display text-[14px] font-semibold text-title/70">{r.phase}</span>
                <Pill className={cn(i === 3 && "bg-brand-rust text-white", i === 0 && "bg-brand text-white")}>{r.status}</Pill>
              </div>
              <p className="mt-3 font-display font-semibold text-brand-olive">{r.date}</p>
              <h3 className="text-xl font-medium">{r.title}</h3>
              <p className="mt-2 text-[15px]">{r.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-site mt-14 grid items-start gap-8 lg:grid-cols-2">
        <div className="card scroll-mt-24 p-6" id="inscription">
          <Pill>Liste prioritaire · Gratuit</Pill>
          <h2 className="mt-2 text-2xl font-medium">Soyez invité·e aux portes ouvertes & recevez votre nuancier 2027</h2>
          <p className="mb-4 mt-2 text-[15px]">
            Inscrivez-vous pour suivre les coulisses de l’installation et retirer gratuitement notre nuancier de papiers
            éco-responsables.
          </p>
          <SubscriberForm full />
        </div>
        <div>
          <SectionTitle title="Tout savoir sur la transition" sub="Questions fréquentes" />
          <div className="mt-5 space-y-3">
            {FAQ.map((f) => (
              <details key={f.q} className="card group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-display font-semibold text-title">
                  {f.q}
                  <span className="text-xl text-brand-olive transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="border-t border-brand-beige px-4 pb-4 pt-3 text-[15px]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
