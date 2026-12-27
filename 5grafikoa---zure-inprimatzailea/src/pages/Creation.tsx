import { icons } from "../assets";
import { Arrow, btn, CheckList, PageIntro, Pill, SectionTitle, toneText } from "../components/ui";
import { SERVICES } from "../data/content";
import { cn } from "../utils/cn";

const FORMATIONS = [
  { label: "Formation directe", price: "500 € TTC / jour", note: "À partir de · Autofinancement", text: "WordPress éco-conçu (2 jours / 14 h), bases de l’éco-graphisme, préparation de fichiers print ou gestion des réseaux sociaux.", color: "text-brand-yellow" },
  { label: "Financée OPCO · Qualiopi", price: "750 € TTC / jour", note: "Via organisme partenaire certifié QUALIOPI", text: "Déclaration d’activité enregistrée auprès du Préfet de région Nouvelle-Aquitaine (N° 75640505364). Accompagnement au dossier.", color: "text-brand" },
  { label: "Coaching individuel", price: "70 € TTC / heure", note: "Ex. forfait 5 h = 325 € TTC", text: "Forfaits sur-mesure (3, 5 ou 10 séances) pour débloquer un point technique, structurer votre communication ou réviser vos fichiers.", color: "text-brand-rust" },
];

export default function Creation() {
  return (
    <>
      <PageIntro
        arrow="oliveDR"
        title="Atelier d’éco-conception, Web & Formations"
        eu="Sorkuntza"
        sub="Savoir-faire historique · Création & Web"
      >
        <p className="card p-5 text-center text-[17px] md:p-6">
          En ouvrant son atelier d’impression numérique en 2027, 5grafikoa conserve toute son âme d’atelier graphique. Vous bénéficiez
          d’un regard créatif de 25 ans d’expérience, en plus de la fabrication directe.
        </p>
      </PageIntro>

      <section className="container-site mt-6 grid gap-x-5 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => (
          <div key={s.id} id={s.id} className="flex scroll-mt-24 flex-col">
            <Arrow name={s.arrow} className="mx-auto my-2 w-[66px]" />
            <article className="card flex flex-1 flex-col p-5 text-center">
              <p className="text-[13px] font-medium uppercase tracking-wide text-title/70">{s.tag}</p>
              <h2 className={cn("text-[23px] font-medium", toneText[s.tone])}>
                {s.title}
              </h2>
              <p className="mt-1 font-display font-semibold text-title">{s.claim}</p>
              <p className="mt-3 text-left text-[15px]">{s.description}</p>
              <CheckList className="mb-5 mt-3 text-left text-[14.5px]" items={s.bullets} />
              <a
                href={s.id === "formations" ? "#/creation?section=tarifs-formations" : "#/devis?onglet=creation"}
                className={btn(s.tone, "mx-auto mt-auto")}
              >
                {s.id === "formations" ? "→ Voir les tarifs" : "→ Demander un devis sur-mesure"}
              </a>
            </article>
          </div>
        ))}
      </section>

      <section className="container-site mt-12">
        <div className="card flex flex-col items-center gap-4 p-6 text-center md:flex-row md:text-left">
          <img src={icons.engagement} alt="" className="h-[100px]" />
          <div className="flex-1">
            <p className="font-display font-semibold text-brand-yellow">Synergie 2027</p>
            <h2 className="text-2xl font-medium">Création + Impression : zéro friction.</h2>
            <p className="mt-1">
              Lancer une activité ou refondre votre image ? Nous concevons votre logo, vos cartes, vos étiquettes et votre site web,
              puis nous imprimons directement vos supports à l’atelier — dans une totale cohérence colorimétrique.
            </p>
          </div>
          <a href="#/devis?onglet=rdv" className={btn("brand", "shrink-0")}>
            → Échanger (15–30 min offerts)
          </a>
        </div>
      </section>

      <section className="container-site mt-14 scroll-mt-24" id="tarifs-formations">
        <Arrow name="rustDR" className="mx-auto mb-3" />
        <SectionTitle title="Montée en compétences finançable OPCO" sub="Formateur enregistré · NDA 75640505364" />
        <p className="mx-auto mt-3 max-w-3xl text-center">
          En présentiel dans tout le département des Pyrénées-Atlantiques (Basse-Navarre, Pays basque, Béarn) ou en visioconférence.
          Approche concrète, exercices sur vos vrais supports et suivi e-mail offert pendant 1 mois.
        </p>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {FORMATIONS.map((f) => (
            <article key={f.label} className="card p-5 text-center">
              <Pill>{f.label}</Pill>
              <p className={cn("mt-3 font-display text-[30px] font-semibold", f.color)}>{f.price}</p>
              <p className="font-display font-semibold text-title">{f.note}</p>
              <p className="mt-3 text-[15px]">{f.text}</p>
            </article>
          ))}
        </div>
        <p className="card mt-5 p-4 text-center text-[15px]">
          <strong className="text-brand">Bon à savoir :</strong> la formation de prise en main WordPress (2 jours) est incluse dans nos
          forfaits de création de site web, avec 1 mois de suivi offert post-livraison.
        </p>
        <p className="mt-6 text-center">
          <a href="#/devis?onglet=creation&type=formation" className={btn("brand")}>
            → Demander un programme détaillé
          </a>
        </p>
      </section>
    </>
  );
}
