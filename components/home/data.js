/* ── Données de la page d'accueil ─────────────────────────────────────────────
   Source de vérité : pages/estimer-ma-demande.js (grille) et pages/services.js.
   Si la grille change, mettre à jour les DEUX endroits.                         */

export const PRICES = {
  vitrine: 400,
  ecommerce: 600,
  googleBusiness: 50,
  networksBase: 100, // €/mois, 1re plateforme incluse
  networksExtra: 35, // €/mois par plateforme supplémentaire
  packVitrine: 200, // €/mois
  packEcommerce: 300, // €/mois
  urgentRate: 0.1,
};

/* Les 4 expertises mises en avant (ordre d'affichage). */
export const OFFERS = [
  {
    id: 'vitrine',
    icon: 'globe',
    title: 'Site vitrine',
    desc: 'Votre présence de référence en ligne, à votre image. Pensé pour présenter votre activité et convertir vos visiteurs.',
    pricePrefix: 'dès',
    price: 400,
    priceSuffix: 'paiement unique',
    features: ['Référencement Google inclus', 'Design moderne et responsive', 'Hébergement inclus'],
    href: '/estimer-ma-demande?type=vitrine',
  },
  {
    id: 'ecommerce',
    icon: 'cart',
    title: 'Boutique e-commerce',
    desc: 'Vendre vos produits ou services en ligne : catalogue, panier et paiement sécurisé.',
    pricePrefix: 'dès',
    price: 600,
    priceSuffix: 'paiement unique',
    features: ['Tout le site vitrine, plus la vente en ligne', 'Panier & paiement', 'Référencement Google inclus'],
    href: '/estimer-ma-demande?type=ecommerce',
  },
  {
    id: 'packs',
    icon: 'layers',
    title: 'Site + Réseaux sociaux',
    desc: "L'abonnement tout compris : votre site créé et géré, vos réseaux animés au quotidien, maintenance et support inclus.",
    pricePrefix: 'dès',
    price: 200,
    priceSuffix: '/ mois, tout compris',
    features: ['Maintenance & SEO en continu', 'Réseaux sociaux animés', 'Support et évolutions inclus'],
    href: '/estimer-ma-demande?type=pack-vitrine',
  },
  {
    id: 'google',
    icon: 'pin',
    title: 'Google Business',
    desc: 'Votre fiche Google optimisée pour être trouvé par les clients de votre secteur.',
    pricePrefix: 'dès',
    price: 50,
    priceSuffix: 'paiement unique',
    features: ['Optimisation de la fiche', 'Photos, avis et posts', 'Statistiques de visibilité'],
    href: '/estimer-ma-demande?type=aucun&gb=1',
  },
];

/* Ce que l'on met dans chaque site / chaque accompagnement. */
export const STACK = [
  { icon: 'code', label: 'Sites sur mesure' },
  { icon: 'search', label: 'Référencement Google' },
  { icon: 'pin', label: 'Google Business' },
  { icon: 'smartphone', label: 'Mobile & tablette' },
  { icon: 'instagram', label: 'Instagram' },
  { icon: 'facebook', label: 'Facebook' },
  { icon: 'tiktok', label: 'TikTok' },
  { icon: 'card', label: 'Paiement en ligne' },
  { icon: 'server', label: 'Hébergement inclus' },
  { icon: 'dashboard', label: 'Panel admin' },
  { icon: 'grad', label: 'Formation incluse' },
  { icon: 'headset', label: 'Support réactif' },
];

/* Métiers accompagnés (formulation reprise de /a-propos et /nos-projets). */
export const METIERS = [
  'Restaurants', 'Artisans', 'Commerçants', 'Freelances',
  'Boutiques', 'PME', 'Professions libérales', 'Marques',
  'Studios', 'Snacks', 'Agences', 'Associations',
];

/* Étapes du parcours (pages/comment-ca-marche.js). */
export const STEPS = [
  {
    icon: 'calculator',
    title: 'Estimation en 30 secondes',
    desc: "Choisissez votre formule : votre prix s'affiche en direct, avant même d'envoyer votre demande. Gratuit et sans engagement.",
    duration: '30 secondes',
  },
  {
    icon: 'chat',
    title: 'Contact personnalisé',
    desc: "Nous vous recontactons pour affiner votre projet et valider vos besoins. Un échange humain, pas des robots.",
    duration: 'Sous 24 h ouvrées',
  },
  {
    icon: 'rocket',
    title: 'Réalisation rapide',
    desc: 'Design, développement et référencement Google : tout est pris en charge, et vous suivez chaque avancée.',
    duration: 'Quelques semaines',
  },
  {
    icon: 'check',
    title: 'Livraison & ajustages',
    desc: "Votre site est en ligne. Tant que le rendu final ne vous plaît pas totalement, nous continuons de le modifier. Formation incluse.",
    duration: "Jusqu'à satisfaction",
  },
];

/* FAQ : réponses strictement calées sur l'offre réelle (grille + CGV). */
export const FAQ = [
  {
    q: "L'estimation est-elle vraiment gratuite ?",
    a: "Oui, à 100 %. Choisissez votre formule : votre prix indicatif s'affiche en direct, avant même l'envoi, sans aucun engagement de votre part. Nous l'affinons ensuite ensemble par téléphone.",
  },
  {
    q: 'Le référencement Google est-il inclus ?',
    a: "Oui : le référencement Google est inclus avec chaque site internet que nous créons. Votre site est optimisé pour être visible sur Google dès la mise en ligne.",
  },
  {
    q: 'Combien de temps faut-il pour avoir mon site ?',
    a: "En moyenne quelques semaines après validation du projet. Le délai exact dépend de la complexité de votre site ; il est confirmé dès notre premier échange.",
  },
  {
    q: 'Et si le rendu final ne me plaît pas ?',
    a: "Tant que vous n'êtes pas totalement satisfait du rendu final de votre site, nous continuons de le modifier, sans frais supplémentaires. C'est notre promesse, et elle tient.",
  },
  {
    q: "Quelle différence entre l'achat direct et l'abonnement ?",
    a: "L'achat direct (site vitrine dès 400 €, e-commerce dès 600 €) est un paiement unique : le site est à vous, sans abonnement ni suivi. Le Pack Site + Réseaux sociaux (dès 200 €/mois) est un abonnement tout compris : site créé et géré, maintenance continue, croissance du référencement, réseaux animés et prise en charge de toutes vos demandes.",
  },
  {
    q: 'Que comprend la gestion de mes réseaux sociaux ?',
    a: 'Création de contenu, publications régulières, community management, recherche de collaborations et rapports d’analyse. À partir de 100 €/mois pour une plateforme (Instagram, Facebook ou TikTok), puis 35 €/mois par plateforme supplémentaire.',
  },
  {
    q: "Que comprend l'optimisation Google Business ?",
    a: "L'optimisation complète de votre fiche : informations, photos et vidéos, gestion des avis clients, publication de posts et suivi des statistiques. À partir de 50 €, en paiement unique.",
  },
  {
    q: 'Puis-je avoir mon site en urgence ?',
    a: "Oui. Un supplément de 10 % s'applique sur le prix de création du site pour un traitement prioritaire. L'option se sélectionne directement dans l'estimateur.",
  },
  {
    q: 'Pourrai-je modifier mon site après la livraison ?',
    a: "Absolument. Tous nos sites sont livrés avec un panel admin simple à utiliser, et une formation est incluse pour vous rendre autonome. Si vous préférez que nous nous en occupe, le Pack Site + Réseaux sociaux prend en charge toutes vos demandes d'évolution.",
  },
];

/* Articles du blog (pages/blog/*). */
export const POSTS = [
  {
    href: '/blog/guide-complet-creation-site-restaurant',
    cat: 'Guide',
    icon: 'book',
    title: 'Créer son site web étape par étape',
    desc: 'Le parcours complet, de la première idée à la mise en ligne, pour ne rien oublier.',
  },
  {
    href: '/blog/seo-local-restaurant-guide',
    cat: 'Visibilité',
    icon: 'pin',
    title: 'SEO local & fiche Google Business',
    desc: 'Être trouvé par les clients qui cherchent près de chez eux : la méthode.',
  },
  {
    href: '/blog/erreur-creation-site-restaurant',
    cat: 'Conseils',
    icon: 'alert',
    title: '5 erreurs qui font fuir vos visiteurs',
    desc: 'Les pièges les plus fréquents d’un site vitrine, et comment les éviter.',
  },
  {
    href: '/blog/photos-restaurant-conseils',
    cat: 'Image',
    icon: 'camera',
    title: 'Des photos qui donnent envie',
    desc: 'Choisir, cadrer et optimiser vos visuels pour un site qui convertit.',
  },
  {
    href: '/blog/comparatif-visioflow-wix-restaurant',
    cat: 'Comparatif',
    icon: 'scales',
    title: 'VisioFlow ou une solution clé en main ?',
    desc: 'Ce que change un site conçu pour votre métier face à un outil générique.',
  },
];

/* Engagements (pages/a-propos.js). */
export const VALUES = [
  { icon: 'heart', title: 'Passion du design', desc: "Une attention particulière portée à l'esthétique et à l'expérience utilisateur, sur tous vos supports." },
  { icon: 'users', title: 'Approche humaine', desc: 'Chaque client est unique. Nous prenons le temps de comprendre vos besoins pour créer des solutions sur mesure.' },
  { icon: 'zap', title: 'Réactivité', desc: 'Chaque demande est traitée rapidement, chaque livraison respecte ses délais. Nous respectons votre temps.' },
  { icon: 'target', title: 'Résultats', desc: 'Sites optimisés pour le SEO, Google Business maîtrisé, réseaux animés : une présence digitale qui se mesure.' },
];
