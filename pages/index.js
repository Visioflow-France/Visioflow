import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/home/Hero';
import Expertises, { StackMarquee, MetiersTicker } from '../components/home/Expertises';
import Realisations from '../components/home/Realisations';
import MiniEstimate from '../components/home/MiniEstimate';
import Process from '../components/home/Process';
import Pricing from '../components/home/Pricing';
import Engagements from '../components/home/Engagements';
import BlogSection from '../components/home/BlogSection';
import Faq from '../components/home/Faq';
import FinalCta from '../components/home/FinalCta';
import { FAQ, PRICES } from '../components/home/data';

const CANONICAL = 'https://visioflow.fr';
const TITLE = 'VisioFlow — Agence web & communication digitale | Sites dès 400€, Google Business, Réseaux sociaux';
const DESCRIPTION =
  'VisioFlow crée votre site web (dès 400€, référencement Google inclus), optimise votre fiche Google Business et anime vos réseaux sociaux. Devis gratuit, estimation instantanée, modifications jusqu\u2019à satisfaction totale.';

/* Données structurées : FAQ + catalogue d'offres (grille publique). */
const serviceLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Création de sites web et communication digitale',
  serviceType: 'Création de site internet, référencement Google, Google Business, gestion des réseaux sociaux',
  provider: { '@type': 'Organization', name: 'VisioFlow', url: CANONICAL },
  areaServed: { '@type': 'Country', name: 'France' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Offres VisioFlow',
    itemListElement: [
      { name: 'Site vitrine', price: PRICES.vitrine, desc: 'Site vitrine clé en main, référencement Google inclus' },
      { name: 'Boutique e-commerce', price: PRICES.ecommerce, desc: 'Vente en ligne, panier et paiement' },
      { name: 'Pack Site Vitrine + Réseaux sociaux', price: PRICES.packVitrine, desc: 'Abonnement tout compris', monthly: true },
      { name: 'Pack E-commerce + Réseaux sociaux', price: PRICES.packEcommerce, desc: 'Abonnement tout compris', monthly: true },
      { name: 'Gestion des réseaux sociaux', price: PRICES.networksBase, desc: 'Une plateforme incluse, puis 35€/mois par plateforme supplémentaire', monthly: true },
      { name: 'Optimisation Google Business', price: PRICES.googleBusiness, desc: 'Fiche Google Business optimisée' },
    ].map((o) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: o.name, description: o.desc },
      price: o.price,
      priceCurrency: 'EUR',
      ...(o.monthly ? { billingIncrement: 'P1M', unitCode: 'MON' } : {}),
      url: `${CANONICAL}/estimer-ma-demande`,
    })),
  },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta
          name="keywords"
          content="agence web, création site web, site vitrine, e-commerce, google business, réseaux sociaux, community management, seo local, estimation site web, devis site internet"
        />
        <link rel="canonical" href={CANONICAL} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="VisioFlow — Agence web & communication digitale" />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={CANONICAL} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="fr_FR" />
        <meta property="og:site_name" content="VisioFlow" />
        <meta property="og:image" content={`${CANONICAL}/logo-full.png`} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="VisioFlow — Agence web & communication digitale" />
        <meta name="twitter:description" content={DESCRIPTION} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      </Head>

      <div className="vf2-page vfh">
        <Navbar />

        <main id="contenu">
          <Hero />
          <StackMarquee />
          <MetiersTicker />
          <Expertises />
          <Realisations />
          <MiniEstimate />
          <Process />
          <Pricing />
          <Engagements />
          <BlogSection />
          <Faq />
          <FinalCta />
        </main>

        <Footer />
      </div>
    </>
  );
}
