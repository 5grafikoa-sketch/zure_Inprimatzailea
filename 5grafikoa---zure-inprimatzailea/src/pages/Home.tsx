import { icons, localImage, photos } from "../assets";
import { Countdown } from "../components/Countdown";
import { PressReview } from "../components/PressReview";
import { ProjectCard, projects } from "../components/ProjectCard";
import { QuoteSimulator } from "../components/QuoteSimulator";
import { SubscriberForm } from "../components/SubscriberForm";
import { Arrow, btn, CheckList, ClockIcon, Pill, SectionTitle, toneText, type Tone } from "../components/ui";
import { PILLARS, SERVICES } from "../data/content";
import { categoryLabels, euro, products, startingPrice } from "../data/pricing";
import { cn } from "../utils/cn";

const STATS = [
  { value: "+ de 25 ans", title: "D’expertise de la chaîne graphique", text: "Sous-traitant de l’Imprimerie Arizmendi à Garazi (2022–2023)", color: "text-brand-yellow" },
  { value: "2 devis", title: "Proposés systématiquement", text: "Classique vs Éco-responsable en toute transparence", color: "text-brand" },
  { value: "24–48 h", title: "Délais atelier visés en 2027", text: "Tirages courts dès 10 exemplaires, sans surstock", color: "text-brand-olive" },
  { value: "100 %", title: "Circuit court & humain", text: "Un interlocuteur unique, du café au produit fini", color: "text-brand-rust" },
];

const CARD_TONES: Tone[] = ["yellow", "ghost", "olive", "olive", "blue", "rust"];

export default function Home() {
  return (
    <>
      <section className="container-site pt-3">
        <p className="mx-auto mb-3 flex w-fit flex-wrap items-center justify-center gap-x-2 rounded-[14px] bg-white px-4 py-1.5 text-center text-[13px] md:rounded-full">
          <span className="hidden h-2 w-2 rounded-full bg-brand-yellow sm:inline-block" aria-hidden="true" />
          5grafikoa s’installe à Saint-Jean-le-Vieux · Votre Nouvel Atelier d’impression numérique dès janvier 2027
          <a href="#/cap-2027?section=inscription" className="font-bold text-brand hover:text-brand-yellow">
            Nuancier gratuit →
          </a>
        </p>
        <img
          src={photos.headerHome}
          alt="5grafikoa – identité visuelle, print & édition, éco-conception web, communication digitale, packaging & signalétique, formations & coaching"
          className="aspect-[1500/775] w-full rounded-[20px]"
        />
      </section>

      <section className="container-site mt-8 text-center">
        <h1 className="text-balance text-[27px] font-semibold md:text-[32px]">
          Bienvenue dans votre Atelier d’impression et d’éco-conception graphique, au cœur du Pays Basque !
          <em lang="eu" className="block italic text-brand">
            Ongi etorri zure inprimatze eta ekodiseinu grafikoaren lantegira, Euskal Herriaren bihotzean!
          </em>
        </h1>
        <p className="mt-2 font-display text-[17px] font-medium text-title md:text-lg">
          Basé à Saint-Jean-le-Vieux, en Basse-Navarre • <em lang="eu">Egoitza Nafarroa Behereko Donazaharren duena</em>
        </p>

        <div className="card mt-6 p-5 text-left text-[17px] leading-snug md:p-6 md:text-[20px]">
          <p>
            Atelier d’éco-conception graphique depuis 2013, <strong>5grafikoa</strong> s’agrandit et devient votre Atelier d’impression
            numérique dès janvier 2027. Un Atelier à taille humaine où chaque projet est pensé dans une démarche complète : de la
            création, à l’impression. Enfin, réunis sous un même toit.
          </p>
          <p className="mt-1">Ici, nous allions savoir-faire artisanal, créativité et engagement environnemental.</p>
          <p className="mt-1">
            Nous accompagnons les artisans, commerçants, entreprises locales, associations et collectivités du Pays Basque dans la
            création d’une communication visuelle authentique et durable.
          </p>
          <p className="mt-5">
            <span className="text-brand-olive">Notre ambition ? </span>La maîtrise de toute la chaîne de production, de la première
            esquisse à l’impression finale.
          </p>
          <p className="mt-5 text-[21px] italic text-brand-olive md:text-[25px]">
            « Parce qu’une communication responsable commence par un savoir-faire local. »
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-[8%]">
          <a href="#/devis" className={btn("brand", "px-9 text-[17px]")}>
            → Simuler mon double devis
          </a>
          <a href="#/cap-2027" className={btn("pale", "px-9 text-[17px]")}>
            → Découvrir l’Atelier 2027
          </a>
        </div>
        <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-1 text-[14px]">
          {["Double devis Classique & Éco", "Contrôle PAO offert", "Pré-réservation 2027 (-8 %)"].map((t) => (
            <li key={t}>
              <span className="font-bold text-brand-olive">✓ </span>
              {t}
            </li>
          ))}
        </ul>
      </section>

      {/* Compte à rebours */}
      <section className="container-site mt-8">
        <Arrow name="sageDL" className="mx-auto mb-3" />
        <SectionTitle
          title="Janvier 2027 · Lancement de l’imprimerie numérique"
          eu="2027ko urtarrila · Inprenta digitalaren merkaturatzea"
          sub="Un rêve de demain qui devient une réalité"
        />
        <div className="card mt-6 grid items-center gap-6 p-4 md:p-5 lg:grid-cols-[1fr_1.1fr]">
          <figure>
            <img
              src={photos.studio2027}
              alt="Vision du futur atelier d’impression numérique 5grafikoa"
              className="aspect-[4/3] w-full rounded-[14px] object-cover"
              loading="lazy"
            />
            <figcaption className="mt-2 flex flex-wrap justify-between gap-2 px-1 text-[13px]">
              <span>Éco-conception & presse numérique — vision d’ambiance</span>
              <span className="font-bold text-brand-rust">Ouverture janv. 2027</span>
            </figcaption>
          </figure>
          <div>
            <Countdown boxClass="bg-brand-bg" />
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {STATS.map((s) => (
                <div key={s.value} className="rounded-[14px] border border-brand-beige p-4 text-center">
                  <p className={cn("font-display text-[30px] font-semibold leading-tight", s.color)}>{s.value}</p>
                  <p className="font-display font-semibold text-title">{s.title}</p>
                  <p className="mt-1 text-[13.5px]">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Aujourd'hui / Demain */}
      <section className="container-site mt-16">
        <SectionTitle
          title="Un Atelier artisanal tourné vers l’avenir"
          eu="Etorkizunera begira dagoen Artisau lantegia"
          sub="Hier un projet, en janvier 2027, Votre nouvelle adresse"
        />
        <p className="mx-auto mt-4 max-w-4xl text-balance text-center text-[17px]">
          Chez <strong>5grafikoa</strong>, nous ne nous contentons pas de créer uniquement vos visuels. Notre vision est de maîtriser
          l’ensemble du processus créatif et de production, pour vous offrir une vraie proximité et un contrôle total sur la qualité et
          l’impact environnemental de vos projets.
        </p>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <article className="card p-5">
            <img src={icons.gaur} alt="" className="mx-auto h-[100px]" />
            <h3 className="text-center text-2xl font-semibold">
              Aujourd’hui / <em lang="eu" className="font-medium text-brand-olive">Gaur</em>
            </h3>
            <p className="mt-4">
              <strong>Aujourd’hui (2026)</strong>, l’atelier d’éco-conception conçoit vos identités, sites web et fichiers print, et
              coordonne toutes vos impressions en circuit court avec des imprimeurs locaux certifiés{" "}
              <strong className="text-brand-green">Imprim’Vert®</strong>.
            </p>
          </article>
          <article className="card p-5">
            <img src={icons.bihar} alt="" className="mx-auto h-[100px]" />
            <h3 className="text-center text-2xl font-semibold">
              Demain / <em lang="eu" className="font-medium text-brand-rust">Bihar</em>
            </h3>
            <p className="mt-4">
              <strong>Demain (janv. 2027)</strong>, notre presse numérique à LUTXI Mintegia. Depuis le transfert de l’Imprimerie
              Arizmendi à Cambo-les-Bains, le bassin de <strong>Garazi-Baigorri</strong> n’a plus d’imprimeur : vous viendrez toucher les
              papiers, valider votre BAT et repartir avec vos supports en 24–48 h.
            </p>
          </article>
          <article className="card p-5">
            <img src={icons.engagement} alt="" className="mx-auto h-[100px]" />
            <h3 className="text-center text-2xl font-semibold">
              Notre engagement
              <em lang="eu" className="block font-medium text-brand-olive">Gure engaiamendua</em>
            </h3>
            <p className="mt-4">
              Rester fidèles à une approche artisanale, humaine et responsable, tout en développant un savoir-faire complet au service de
              votre communication : un circuit court, de la conception au produit fini.
            </p>
          </article>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href="#/cap-2027" className={btn("brand")}>
            → Voir la feuille de route 2026–2027
          </a>
          <a href="#/atelier" className={btn("pale")}>
            → Lire le parcours de Jérôme May
          </a>
        </div>
      </section>

      {/* Pourquoi */}
      <section className="container-site mt-14">
        <SectionTitle
          title="Pourquoi 5grafikoa ?"
          eu="Zergatik 5grafikoa?"
          sub="Nos Valeurs ajoutées : les petites choses qui font toute la différence de notre Atelier"
        />
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {PILLARS.slice(0, 3).map((p) => (
            <Pillar key={p.title} {...p} />
          ))}
        </div>
        <div className="mt-5 flex gap-4">
          <Arrow name="long" className="hidden shrink-0 self-start lg:block" />
          <div className="grid flex-1 gap-5 md:grid-cols-2 lg:px-6">
            {PILLARS.slice(3).map((p) => (
              <Pillar key={p.title} {...p} />
            ))}
          </div>
          <div className="hidden w-[46px] shrink-0 lg:block" />
        </div>
      </section>

      {/* Services */}
      <section className="container-site mt-12" id="services">
        <div className="flex items-end justify-center gap-4">
          <Arrow name="yellowDL" className="-mb-12 hidden md:block" />
          <div className="card w-full max-w-2xl px-5 py-5">
            <SectionTitle title="Nos Services" eu="Gure zerbitzuak" sub="Deux métiers réunis pour maîtriser toute la chaîne" />
          </div>
          <Arrow name="oliveDR" className="-mb-12 hidden md:block" />
        </div>

        <article className="card mt-14 grid items-center gap-6 border-2 border-brand-yellow/60 p-6 md:p-8 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <Pill>01 · Nouveau dès janvier 2027</Pill>
            <h3 className="mt-2 text-2xl font-medium text-brand-yellow md:text-[28px]">Un Atelier d’impression numérique de proximité</h3>
            <p className="font-display font-semibold">
              Imprimé juste à côté · <em lang="eu">Ondoan inprimatua</em>
            </p>
            <p className="mt-3">
              Fini les plateformes impersonnelles et les cartons qui traversent la France voir l’Europe. Dès janvier 2027, imprimez vos
              petites et moyennes séries sur notre propre presse numérique Canon couleur (bientôt labellisée : demande de certification
              Imprim’Vert® en cours).
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href="#/impression" className={btn("brand")}>
                → Explorer le catalogue
              </a>
              <a href="#/devis" className={btn("yellow")}>
                → Chiffrer un tirage
              </a>
            </div>
          </div>
          <CheckList
            className="rounded-[14px] bg-brand-bg p-5"
            items={[
              "Cartes, flyers, dépliants, menus",
              "Affiches A4, A3, SRA3 (et A2/A1)",
              "Bulletins municipaux, brochures, catalogues & livrets",
              "Étiquettes & stickers",
              "Papiers PEFC™, recyclés",
              "Validation BAT papier sur place et sans coût",
            ]}
          />
        </article>

        <div className="mt-10 text-center">
          <Pill>02 · Savoir-faire historique</Pill>
          <h3 className="mt-2 text-2xl font-medium">
            Atelier d’éco-conception, Web & Formations · <em lang="eu" className="text-brand-olive">Sorkuntza</em>
          </h3>
          <p className="mx-auto mt-2 max-w-3xl text-balance">
            Notre activité de création continue et s’enrichit. Pas encore de fichier prêt à imprimer ? Nous concevons votre identité
            visuelle, mettons en page vos supports et réalisons des sites web sobres qui vous appartiennent vraiment.
          </p>
        </div>
        <div className="mt-3 grid gap-x-5 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.id} className="flex flex-col">
              <Arrow name={s.arrow} className="mx-auto my-2 w-[62px]" />
              <article className="card flex flex-1 flex-col p-5 text-center">
                <h4 className={cn("text-[22px] font-medium", toneText[s.tone])}>
                  {s.title}
                </h4>
                <p className="mt-1 font-display font-semibold text-title">{s.subtitle}</p>
                <p className="mb-5 mt-3 text-left text-[15px]">{s.short}</p>
                <a href={`#/creation?section=${s.id}`} className={btn(s.tone, "mx-auto mt-auto min-h-[34px] py-1")}>
                  → En savoir plus…
                </a>
              </article>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href="#/creation" className={btn("brand")}>
            → Découvrir nos créations
          </a>
          <a href="#/creation?section=tarifs-formations" className={btn("pale")}>
            → Tarifs formations & OPCO
          </a>
        </div>
      </section>

      {/* Catalogue */}
      <section className="container-site mt-16">
        <SectionTitle
          title="Des supports pensés pour durer, imprimés juste à côté."
          eu="Inprimaketa lantegia"
          sub="Catalogue impression · Supports essentiels"
        />
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((p, i) => (
            <a key={p.slug} href={`#/devis?produit=${p.slug}`} className="card group flex flex-col overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={localImage(p.imageUrl)}
                  alt={p.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-0.5 text-[12px] font-medium">
                  {categoryLabels[p.category]}
                </span>
                {p.inHouse2027 && (
                  <span className="absolute bottom-3 right-3 rounded-full bg-brand px-3 py-0.5 text-[12px] font-medium text-white">
                    Presse 2027
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col items-center p-5 text-center">
                <h3 className={cn("text-[23px] font-medium", toneText[CARD_TONES[i]])}>{p.name}</h3>
                <p className="font-display font-semibold">dès {euro(startingPrice(p))} HT</p>
                <p className="mt-2 text-[15px]">{p.tagline}</p>
                <p className="mb-4 mt-1 flex items-center gap-1.5 text-[13px] text-title/80">
                  <ClockIcon /> {p.availableNow ? p.leadTime2027 : "Partenaire local"}
                </p>
                <span className={btn(CARD_TONES[i], "mt-auto min-h-[34px] py-1")}>→ Configurer</span>
              </div>
            </a>
          ))}
        </div>
        <p className="mt-6 text-center">
          <a href="#/impression" className={btn("brand")}>
            → Voir les 8 gammes & la papeterie
          </a>
        </p>
      </section>

      {/* Double devis */}
      <section className="container-site mt-16">
        <div className="grid items-stretch gap-5 lg:grid-cols-[1fr_1.3fr]">
          <div className="card flex flex-col justify-center p-6 text-center md:p-8">
            <img src={icons.prix} alt="" className="mx-auto h-[100px]" />
            <p className="mt-2 font-display font-semibold text-brand-yellow">Notre signature · Le juste prix</p>
            <h2 className="mt-1 text-[28px] font-medium">
              Un projet, toujours deux devis.
              <em lang="eu" className="block italic text-brand-olive">
                Aurrekontu bikoitza
              </em>
            </h2>
            <p className="mt-3 text-left">
              Pas de devis mystérieux, pas de jargon technique. Chez 5grafikoa, vous comparez librement l’option Classique et
              l’alternative Éco-responsable (papiers recyclés ou PEFC™, encres vertes) pour choisir en toute connaissance de cause votre
              budget et votre impact.
            </p>
            <ol className="mt-4 space-y-2 text-left text-[15px]">
              {[
                "Estimez instantanément les deux options",
                "Joignez votre fichier (PDF, AI, JPG…) si vous l’avez déjà",
                "Recevez votre double devis officiel vérifié sous 48 h",
              ].map((step, i) => (
                <li key={step} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-pale font-display text-[13px] font-bold text-brand">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <QuoteSimulator />
        </div>
      </section>

      <PressReview />

      {/* Réalisations */}
      <section className="container-site mt-14">
        <SectionTitle title="Quelques projets signés 5grafikoa" eu="Gure lanak" sub="Réalisations & savoir-faire" />
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <p className="mt-6 text-center">
          <a href="#/realisations" className={btn("brand")}>
            → Voir toutes les fiches de fabrication
          </a>
        </p>
      </section>

      {/* Nuancier */}
      <section className="container-site mt-14">
        <div className="card grid items-center gap-8 p-6 md:p-8 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Pill>Ouverture janvier 2027</Pill>
            <h2 className="mt-2 text-[28px] font-medium">
              Réservez votre <em className="text-brand-olive">nuancier papier</em>
            </h2>
            <p className="mt-2">
              Soyez prévenu·e en priorité de la journée portes ouvertes de janvier 2027 et bénéficiez de -8 % sur votre première
              impression locale.
            </p>
          </div>
          <SubscriberForm />
        </div>
      </section>

      {/* Contact */}
      <section className="container-site mt-12">
        <Arrow name="sageDL" className="mx-auto mb-3" />
        <SectionTitle
          title="Prêt à donner vie à votre projet ?"
          eu="Zure proiektuari bizia emateko prest?"
          sub={
            <span className="text-[16px]">
              Que vous ayez une idée précise ou juste l’envie de faire bouger les choses, nous serions ravis d’échanger avec vous. Pas de
              jargon, pas de devis mystérieux : seulement une conversation sincère sur vos besoins. <strong>L’Atelier 5grafikoa</strong>{" "}
              peut vous accompagner.
            </span>
          }
        />
        <div className="mx-auto mt-6 grid max-w-[1100px] items-center gap-6 md:grid-cols-[minmax(0,300px)_1fr]">
          <img src={photos.eko} alt="Eko, la mascotte éco-responsable de l’atelier" className="mx-auto w-[200px] md:w-full" loading="lazy" />
          <div className="card p-6 text-[17px]">
            <CheckList
              items={[
                "Un projet d’identité visuelle ?",
                "Un site web à créer ou à rajeunir ?",
                "Des supports imprimés à réaliser ?",
                "Vous souhaitez vous former ou être accompagné ?",
              ]}
            />
            <p className="mt-6">
              Parlons-en autour d’un café ou d’un thé… (à l’Atelier ou dans vos locaux !)
              <br />
              <strong>Ensemble ! Construisons une communication qui vous ressemble.</strong>
            </p>
            <p className="mt-4 text-center">
              <a href="#/devis?onglet=rdv" className={btn("brand")}>
                → Contactez-nous ici !
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function Pillar({ icon, title, text }: (typeof PILLARS)[number]) {
  return (
    <article className="card flex-1 p-5">
      <img src={icons[icon]} alt="" className="mx-auto h-[100px] object-contain" />
      <h3 className="mx-auto mt-2 max-w-[18ch] text-balance text-center text-2xl font-medium text-brand-olive">{title}</h3>
      <p className="mt-4">{text}</p>
    </article>
  );
}
