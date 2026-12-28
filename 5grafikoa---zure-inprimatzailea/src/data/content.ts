import type { Tone } from "../components/ui";
import type { arrows } from "../assets";

export const CONTACT = {
  email: "kaixo@5grafikoa.com",
  phone: "+33 (0)7 64 05 54 55",
  phoneHref: "tel:+33764055455",
  site: "INDAR Développement • INDAR Garapena",
  street: "Pépinière LUTXI Mintegia · Lutxiborda bidea 117",
  city: "64220 DONAZAHARRE (Baxe Nafarroa · EH)",
  maps: "https://www.google.com/maps/search/?api=1&query=P%C3%A9pini%C3%A8re+LUTXI+117+chemin+de+Lutxiborda+64220+Saint-Jean-le-Vieux",
  facebook: "https://www.facebook.com/5grafikoa/",
  instagram: "https://www.instagram.com/5grafikoa/",
  linkedin: "https://www.linkedin.com/company/5grafikoa/",
  article:
    "https://www.sudouest.fr/pyrenees-atlantiques/esterencuby/a-esterencuby-jerome-may-concoit-des-supports-de-communication-pour-les-elections-municipales-27989186.php",
  admin: "https://refonte-site-seven.vercel.app/admin",
};

export type Service = {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  short: string;
  claim: string;
  description: string;
  bullets: string[];
  tone: Tone;
  arrow: keyof typeof arrows;
};

export const SERVICES: Service[] = [
  {
    id: "identite",
    tag: "Identité",
    title: "Identité Visuelle et Logo",
    subtitle: "Donnez une âme à votre marque",
    short:
      "Votre logo, c’est bien plus qu’un joli dessin. C’est la première impression que vous laissez, l’image qui vous suit partout. Nous créons des identités visuelles fortes, intemporelles et mémorables, qui reflètent qui vous êtes vraiment.",
    claim: "Donnez une âme intemporelle à votre marque",
    description:
      "Bien plus qu’un dessin : un système visuel mémorable, lisible en tout petit sur une étiquette comme en grand sur un véhicule, décliné avec sobriété.",
    bullets: [
      "Création ou refonte de logotype",
      "Charte graphique complète (couleurs CMJN/RVB, typographies)",
      "Fichiers sources vectoriels multi-usages",
      "Déclinaison papeterie & réseaux sociaux",
    ],
    tone: "brand",
    arrow: "yellowDL",
  },
  {
    id: "print",
    tag: "Édition & Print",
    title: "Supports Imprimés (Print)",
    subtitle: "Le papier a encore de beaux jours devant lui",
    short:
      "Un flyer bien conçu, une carte de visite soignée, une brochure qui donne envie… Les supports imprimés restent un moyen puissant quand ils sont pensés avec intelligence et produits en circuit court.",
    claim: "Pensés dès l’esquisse pour la presse",
    description:
      "Nous créons et mettons en page vos brochures, catalogues, menus, affiches et bulletins municipaux avec une maîtrise prépresse irréprochable.",
    bullets: [
      "Flyers, dépliants, plaquettes & cartes",
      "Brochures, magazines & bulletins municipaux",
      "Supports électoraux conformes (mentions, formats)",
      "Passation directe vers notre presse numérique dès 2027",
    ],
    tone: "yellow",
    arrow: "sageDL",
  },
  {
    id: "packaging",
    tag: "Produits & lieux",
    title: "Packaging, PLV et Signalétique",
    subtitle: "Valorisez vos produits avec des solutions durables",
    short:
      "Un packaging qui raconte une histoire, une signalétique claire et attractive, des supports PLV qui se remarquent… → Étiquettes produits, panneaux, enseignes, bâches, banderoles, T-shirts, autocollants…",
    claim: "Valorisez vos savoir-faire durablement",
    description:
      "Des habillages authentiques pour les producteurs de fromage, vin, bière, miel..., artisans et commerçants, en privilégiant les matériaux recyclables et sans PVC.",
    bullets: [
      "Étiquettes produits (fromage, vin, bière, miel, cosmétique...)",
      "Panneaux, enseignes, kakémonos & banderoles",
      "Autocollants & marquage textile",
      "Conseil matières avec nos partenaires locaux",
    ],
    tone: "olive",
    arrow: "oliveDR",
  },
  {
    id: "web",
    tag: "Sobriété numérique",
    title: "Web Design et Éco-conception de Sites Web WordPress",
    subtitle: "Des sites web qui respirent la légèreté",
    short:
      "Votre site internet, c’est votre vitrine 24 h/24. Mais pourquoi devrait-il être lourd et énergivore ? Nous créons des sites WordPress optimisés, rapides, éco-conçus et faciles à gérer.",
    claim: "Des sites sobres, rapides et administrables",
    description:
      "Sites WordPress légers, éco-conçus et faciles à gérer, hébergés chez Infomaniak en énergie 100 % renouvelable, avec formation à la clé.",
    bullets: [
      "Design sur-mesure & responsive mobile",
      "Optimisation poids des pages, SEO de base & sécurité",
      "Hébergement vert recommandé (Infomaniak)",
      "Formation prise en main 2 jours + 1 mois de suivi inclus",
    ],
    tone: "teal",
    arrow: "sageDL",
  },
  {
    id: "community",
    tag: "Digital",
    title: "Community Management et Supports Digitaux",
    subtitle: "Soyez visible avec authenticité",
    short:
      "Réseaux sociaux, newsletters, contenus digitaux… La communication en ligne demande de la créativité, de la régularité et une vraie stratégie. Nous vous aidons à créer des contenus qui vous ressemblent.",
    claim: "Soyez visible avec authenticité",
    description:
      "Stratégie de contenu, animation des réseaux sociaux, newsletters et contenus photo/vidéo qui reflètent votre territoire et vos valeurs.",
    bullets: [
      "Ligne éditoriale & calendrier de publication",
      "Création de modèles réutilisables (Canva / Adobe)",
      "Rédaction et mise en page de newsletters",
      "Supports visuels pour événements & lancements",
    ],
    tone: "blue",
    arrow: "blue",
  },
  {
    id: "formations",
    tag: "Formation",
    title: "Formations, Coaching et Accompagnement",
    subtitle: "Devenez autonome dans votre communication",
    short:
      "Envie de gérer vous-même une partie de votre communication ? Nous proposons des formations pratiques et personnalisées pour vous donner les clés d’une communication visuelle efficace et responsable.",
    claim: "Montée en compétences finançable OPCO",
    description:
      "En présentiel dans tout le département des Pyrénées-Atlantiques (Basse-Navarre, Pays basque, Béarn) ou en visioconférence. Approche concrète, exercices sur vos vrais supports et suivi e-mail offert pendant 1 mois.",
    bullets: [
      "WordPress éco-conçu (2 jours / 14 h)",
      "Bases de l’éco-graphisme",
      "Préparation de vos fichiers d'impression",
      "Gestion de vos réseaux sociaux",
    ],
    tone: "rust",
    arrow: "rustDR",
  },
];

export const PILLARS = [
  {
    icon: "conseil",
    title: "Du conseil et un accompagnement sur-mesure",
    text: "Ici vous n’êtes pas un numéro de dossier. Chaque projet démarre par une vraie conversation autour d’un café ou d’un thé, à l’atelier ou dans vos locaux.",
  },
  {
    icon: "eco",
    title: "L’éco-conception au cœur de notre processus",
    text: "Fichiers optimisés, encrage maîtrisé, papiers recyclés/PEFC™/FSC®, zéro surstock grâce aux courts tirages et sites web légers hébergés chez Infomaniak.",
  },
  {
    icon: "ancre",
    title: "Ancré en Basse-Navarre, actif dans tout le Pays Basque et le Béarn",
    text: "Nous accompagnons artisans, producteurs, commerçants, associations et collectivités du Pays basque, au Béarn jusqu’au Sud des Landes. Nous cultivons le circuit court, de la conception à l’impression.",
  },
  {
    icon: "impression",
    title: "La maîtrise technique de l’impression",
    text: "Fort de notre expérience de sous-traitant pour l’Imprimerie Arizmendi à Garazi (2022–2023) et d’autres imprimeries et sérigraphies. Nous maîtrisons toute la chaîne graphique : CMJN, bords perdus, traits de coupe, résolution, formats d’export, qualité des papiers et grammages, amalgames… Résultat ? Des fichiers toujours prêts à l’impression, sans mauvaise surprise, sans allers-retours inutiles.",
  },
  {
    icon: "prix",
    title: "Le Juste Prix : double devis transparent",
    text: "Un tarif juste et clair, toujours présenté en deux options (Classique & Éco-responsable), pour vous laisser maître de votre budget et de votre impact. Pas de devis mystérieux, pas de jargon.",
  },
] as const;

export const PAPERS = [
  {
    id: "munken",
    name: "Munken Lynx / Pure",
    origin: "Antalis · Munken (Arctic Paper, Suède)",
    grammages: "120 · 170 · 300 g/m²",
    tone: "#F6F3EA",
    badge: "PEFC™",
    finish: "Non-couché, toucher lisse et velouté",
    description:
      "Notre papier coup de cœur pour les identités haut de gamme et les éditions durables. Aucun reflet agressif, un blanc naturel chaleureux et une excellente tenue en main.",
    uses: ["Cartes de visite", "Couvertures de brochures", "Cartons d’invitation", "Menus"],
    eco: true,
  },
  {
    id: "cyclus",
    name: "Cyclus Print & Offset",
    origin: "Antalis · Papiers 100 % recyclés",
    grammages: "100 · 130 · 170 · 350 g/m²",
    tone: "#EAE6DC",
    badge: "100 % recyclé",
    finish: "Mat naturel, très léger grain authentique",
    description:
      "Fabriqué à partir de papiers désencrés sans chlore. Il prouve qu’un papier 100 % recyclé peut offrir un rendu quadrichromie net et élégant à un tarif très accessible.",
    uses: ["Flyers & tracts", "Bulletins municipaux", "Intérieurs de livrets", "Têtes de lettre"],
    eco: true,
  },
  {
    id: "coton",
    name: "Vergé & Coton texturé",
    origin: "Antalis · Papeterie européenne",
    grammages: "95 (adhésif) · 300 g/m²",
    tone: "#F2EDE1",
    badge: "Artisanal PEFC™",
    finish: "Fines lignes vergées ou grain feutre",
    description:
      "Un relief discret qui évoque la papeterie traditionnelle. Exceptionnel pour les producteurs de miel, vins d’Irouléguy, cidres, savonneries et artisans créateurs.",
    uses: ["Étiquettes vins & miel", "Cartes de visite prestige", "Faire-part", "Cartes de vœux"],
    eco: true,
  },
  {
    id: "kraft",
    name: "Kraft Naturel Brun",
    origin: "Antalis · Kraft non blanchi",
    grammages: "90 (adhésif) · 280 g/m²",
    tone: "#C8A982",
    badge: "Non blanchi",
    finish: "Brut fibreux chaleureux",
    description:
      "Chaleureux et sincère, idéal avec une impression noire intense ou vert forêt. Zéro agent blanchissant, 100 % recyclable et compostable selon version.",
    uses: ["Étiquettes produits", "Enveloppes assorties", "Cartelettes & étiquettes volantes", "Menus"],
    eco: true,
  },
  {
    id: "couche",
    name: "Couché Demi-Mat",
    origin: "Antalis · Couché demi-mat",
    grammages: "135 · 170 · 300 · 350 g/m²",
    tone: "#FCFBF9",
    badge: "Classique PEFC™",
    finish: "Surface lisse satinée, zéro grain",
    description:
      "Le standard polyvalent pour les visuels très photographiques demandant des couleurs claquantes et un rapport qualité/prix optimal sur moyennes séries.",
    uses: ["Affiches vitrine", "Flyers commerciaux", "Catalogues photo", "Cartes standard"],
    eco: false,
  },
  {
    id: "nautilus",
    name: "Nautilus Classic / SuperWhite",
    origin: "Antalis · Nautilus (Mondi, Autriche)",
    grammages: "80 · 120 · 160 · 300 g/m²",
    tone: "#F4F4F0",
    badge: "Écolabel UE",
    finish: "Offset mat blanc pur, écriture facile",
    description:
      "Pour ceux qui souhaitent un papier 100 % recyclé avec une blancheur proche d’un offset traditionnel. Parfait pour la correspondance et les supports administratifs.",
    uses: ["Papeterie bureau", "Supports électoraux", "Fiches techniques", "Carnets"],
    eco: true,
  },
];

export const PREPRESS = [
  { badge: "CMJN", title: "CMJN", text: "Convertissez vos couleurs RVB en CMJN (profil ISO Coated v2 300% (ECI) ou Coated FOGRA39) pour un rendu fidèle à l’impression." },
  { badge: "3 MM", title: "Fonds perdus 3 mm", text: "Ajoutez 3 mm de débord de chaque côté et prolongez les images et fonds jusqu’au bord pour éviter tout filet blanc après massicotage." },
  { badge: "300 DPI", title: "Résolution 300 dpi", text: "Vos images doivent atteindre 300 pixels par pouce à la taille d’impression ; le texte et les logos restent en vectoriel (PDF, AI, EPS, SVG)." },
  { badge: "5 MM", title: "Marge de sécurité", text: "laissez une marge de sécurité de 5 mm pour les textes et visages importants ; Ne pas activez les traits de coupe et les repères de pli." },
  { badge: "PDF/X", title: "Polices incorporées", text: "Incorporez ou vectorisez toutes les polices et fournissez si possible le fichier source avec les liens images." },
  { badge: "OFFERT", title: "Contrôle PAO offert", text: "L’Atelier vérifie gratuitement chaque fichier avant impression : colorimétrie, fonds perdus, résolution et faisabilité." },
];

export const FAQ = [
  {
    q: "Pourquoi ouvrir un atelier d’impression à Donazaharre ?",
    a: "Après le rachat de l’Imprimerie Arizmendi et son transfert à Cambo-les-Bains, le bassin de Garazi-Baigorri s’est retrouvé sans imprimeur de proximité. Nous connaissions déjà leurs presses pour y avoir été sous-traitants en 2022–2023 : ouvrir notre atelier d’impression à la Pépinière LUTXI (INDAR Développement), à Saint-Jean-le-Vieux (Donazaharre), vient combler ce vide local.",
  },
  {
    q: "Puis-je déjà commander des impressions avant janvier 2027 ?",
    a: "Bien sûr ! L’atelier d’éco-conception fonctionne à 100 %. Nous assurons toute la création graphique et faisons imprimer vos supports dès aujourd’hui auprès de nos partenaires imprimeurs locaux certifiés Imprim’Vert®.",
  },
  {
    q: "Où se situera précisément le nouvel atelier d’impression ?",
    a: "À la Pépinière LUTXI (INDAR Developpement), Lutxiborda bidea 117, 64220 Saint-Jean-le-Vieux (Donazaharre), en Basse-Navarre : une adresse simple d’accès, au cœur d’un écosystème d’entreprises, pour les artisans, commerçants, associations et collectivités de la Basse-Navarre et de tout le département des Pyrénées-Atlantiques.",
  },
  {
    q: "L’activité de graphisme, de site web et de formation continue-t-elle ?",
    a: "Absolument. 5grafikoa s’agrandit pour compléter son offre, pas pour abandonner son cœur de métier. Vous pourrez au choix nous confier la création + l’impression, ou simplement venir imprimer vos propres fichiers prêts.",
  },
  {
    q: "Comment fonctionne la remise de -8 % en pré-réservation 2027 ?",
    a: "Dans le configurateur de double devis, sélectionnez le délai « Pré-réservation Janv. 2027 » pour vos besoins de début d’année (cartes de vœux, réassorts, étiquettes, brochures). La remise de 8 % s’applique automatiquement sur vos premiers tirages de janvier–février 2027.",
  },
  {
    q: "Allez-vous aussi gérer le très grand format ou les très gros tirages offset ?",
    a: "Notre presse numérique interne couvrira les petites et moyennes séries jusqu’au SRA3 (320×450 mm) et jusqu’à 400 g/m². Pour les grands panneaux, bâches ou très gros volumes offset, nous continuons de vous accompagner en un point unique avec nos partenaires locaux engagés.",
  },
];

export const EQUIPMENT = [
  { title: "Presse numérique Canon", spec: "Jusqu’au SRA3 : 320×450 mm · 400 g/m²", text: "Haute précision colorimétrique, recto-verso calé, compatible papiers texturés, recyclés et bannières courtes.", tone: "text-brand-lime" },
  { title: "Coupe & façonnage", spec: "Massicot, rainage, pliage, agrafage", text: "Finition interne pour cartes, dépliants sans craquelure, menus et brochures piquées à cheval.", tone: "text-brand" },
  { title: "Stock local", spec: "PEFC™/FSC® · 100 % recyclé", text: "Un stock permanent de papiers responsables soigneusement choisis pour allier tenue, rendu et impact réduit.", tone: "text-brand-olive" },
  { title: "Espace accueil & BAT", spec: "Sur place, sur rendez-vous", text: "Une table en bois, un bon café, les échantillons en main et la possibilité de valider votre première feuille en direct.", tone: "text-brand-rust" },
];

export const COMPARE = [
  ["Délais moyens petits formats", "4 à 7 jours ouvrés (avec transport)", "24 à 48 h directement à l’atelier"],
  ["Quantité minimale", "Souvent 100 à 250 ex. pour amortir le port", "Dès 10 exemplaires, zéro surstock"],
  ["Bon à tirer (BAT)", "PDF écran uniquement (BAT papier payant)", "Épreuve papier réelle validable sur place"],
  ["Choix des papiers", "Sélection catalogue standard", "Stock tactile (Munken, Cyclus, coton, kraft)"],
  ["Empreinte transport", "Livraison régionale ou nationale", "100 % circuit court · tout le département (64)"],
  ["Accompagnement PAO", "Déjà inclus", "Création + presse + façonnage dans la même pièce"],
];

export const ROADMAP = [
  { phase: "Phase 01", status: "En cours", date: "Printemps – Été 2026", title: "Étude, local & choix du matériel", text: "Sélection de la presse numérique basse consommation, du massicot programmable et finalisation de notre espace au sein de la Pépinière LUTXI (INDAR Développement)." },
  { phase: "Phase 02", status: "À venir", date: "Automne 2026", title: "Aménagement & Stock", text: "Installation de la zone production, du coin café-conseil, constitution du stock permanent de papiers PEFC™/FSC® et 100 % recyclés (fournisseur Antalis), calibration colorimétrique et dépôt du dossier de labellisation Imprim’Vert®." },
  { phase: "Phase 03", status: "À venir", date: "Décembre 2026", title: "Tests papiers & édition du nuancier", text: "Premiers essais presse, fabrication du nuancier papier 5grafikoa 2027 et ouverture des pré-commandes prioritaires à -8 %." },
  { phase: "Phase 04", status: "Lancement", date: "Janvier 2027", title: "Ouverture officielle & portes ouvertes", text: "Lancement de l’atelier d’impression numérique ! Journée portes ouvertes, retrait des nuanciers gratuits et premiers tirages express en 24–48 h." },
];

export const TIMELINE = [
  { image: "y1998", date: "1998 • Les débuts", title: "Photoshop 5.0 et une envie de créer", text: "Tout a commencé avec Photoshop 5.0 et une envie irrésistible de créer. J’ai découvert le graphisme comme on découvre un langage : une façon de traduire mes idées (mes dessins), mes émotions, des identités en images. Cette première rencontre avec la création numérique a été une révélation." },
  { image: "jm", date: "Bayonne • Première agence", title: "JM CréaDesign & agences", text: "Création de la première agence graphique à Bayonne. Collaborations en sous-traitance pour des imprimeurs et agences (dont le Groupe Lagardère) : apprentissage rigoureux de toute la chaîne graphique." },
  { image: "y2013", date: "2013 • Donamartiri", title: "Naissance de 5grafikoa", text: "Création de l’atelier indépendant 5grafikoa à Saint-Martin-d’Arberoue (Donamartiri en basque, pays d’Arberoa), avec une conviction forte : proposer une alternative artisanale, locale et responsable à la communication de masse." },
  { image: "eco", date: "2021 → 2026 • Ezterenzubi", title: "L’atelier d’éco-conception", text: "Cinq années à la Maison Idiartenia à Estérençuby (Ezterenzubi), notre atelier jusqu’en 2026. Engagement auprès de WeAct4Earth, création de sites WordPress sobres, double devis systématique et activité de formateur (NDA)." },
  { image: "exp", date: "2022 – 2023 • Garazi", title: "Sous-traitance pour l’Imprimerie Arizmendi", text: "Expérience concrète au plus près des presses de l’Imprimerie Arizmendi à Saint-Jean-Pied-de-Port : CMJN, amalgames, façonnage, bords perdus et contraintes réelles du papier. L’imprimerie est ensuite rachetée et transférée à Cambo-les-Bains, laissant un grand vide dans le bassin de Garazi-Baigorri." },
  { image: "garazi", date: "Janvier 2027 • Donazaharre", title: "Atelier d’impression à la Pépinière LUTXI", text: "D’où l’ouverture de notre atelier d’impression : INDAR Développement · Pépinière LUTXI, Lutxiborda bidea 117, 64220 Saint-Jean-le-Vieux, Donazaharre en basque, au pays de Cize (Garazi). Presse numérique couleur et façonnage sur place pour un circuit court intégral." },
] as const;
