import Link from 'next/link';
import { Check, Info, ShoppingBag, Smartphone, Globe, MapPin, Layers, Megaphone, Sparkles } from 'lucide-react';
import { Reveal, SectionHead } from './ui';
import { PRICES } from './data';

/* Grille publique — identique à pages/services.js et à l'estimateur. */
const DIRECT = {
  title: "L'achat direct",
  sub: 'Payé une fois. Le site est à vous, sans abonnement ni suivi.',
  badge: 'Paiement unique',
  rows: [
    { icon: Globe, name: 'Site vitrine', hint: 'Clé en main, à votre image', price: PRICES.vitrine, unit: '' },
    { icon: ShoppingBag, name: 'Boutique e-commerce', hint: 'Panier & paiement en ligne', price: PRICES.ecommerce, unit: '' },
    { icon: MapPin, name: 'Google Business', hint: 'Fiche optimisée pour le local', price: PRICES.googleBusiness, unit: '' },
  ],
  foot: ['Référencement Google inclus', 'Hébergement inclus', 'Design responsive mobile & tablette'],
  href: '/estimer-ma-demande?type=vitrine',
  cta: 'Estimer mon site',
};

const SUBSCRIBE = {
  title: "L'abonnement",
  sub: 'Tout compris, chaque mois : on crée, on gère, on anime, on fait évoluer.',
  badge: 'Tout compris',
  rows: [
    { icon: Layers, name: 'Pack Vitrine + Réseaux sociaux', hint: 'Site créé et géré, réseaux animés', price: PRICES.packVitrine, unit: '/mois' },
    { icon: ShoppingBag, name: 'Pack E-commerce + Réseaux sociaux', hint: 'Boutique pilotée au quotidien', price: PRICES.packEcommerce, unit: '/mois' },
    { icon: Megaphone, name: 'Réseaux sociaux seuls', hint: 'Vous avez déjà un site', price: PRICES.networksBase, unit: '/mois' },
  ],
  foot: ['Maintenance continue du site', 'Croissance du référencement Google', 'Support et demandes d\u2019évolution inclus'],
  href: '/estimer-ma-demande?type=pack-vitrine',
  cta: 'Estimer mon pack',
};

function PriceColumn({ col, hot }) {
  return (
    <div className={`vfh-price-col${hot ? ' hot' : ''}`}>
      <div className="vfh-price-head">
        <div>
          <h3 data-scroll-wired="1">{col.title}</h3>
          <p>{col.sub}</p>
        </div>
        <span className="vfh-badge">{col.badge}</span>
      </div>
      {col.rows.map((row) => (
        <div className="vfh-row" key={row.name}>
          <div className="vfh-row-txt">
            <span className="vfh-row-ico">
              <row.icon />
            </span>
            <span>
              <b>{row.name}</b>
              <small>{row.hint}</small>
            </span>
          </div>
          <div className="vfh-row-val">
            <em>dès</em>
            <b>
              {row.price}&nbsp;€
              {row.unit && <span>{row.unit}</span>}
            </b>
          </div>
        </div>
      ))}
      <div className="vfh-price-foot">
        {col.foot.map((f) => (
          <span key={f}>
            <Check strokeWidth={3} />
            {f}
          </span>
        ))}
      </div>
      <div style={{ marginTop: 18 }}>
        <Link href={col.href} className="vfh-btn vfh-btn-primary" style={{ width: '100%' }}>
          {col.cta}
        </Link>
      </div>
    </div>
  );
}

export default function Pricing() {
  return (
    <section className="vfh-sec vfh-sec-alt" id="tarifs" aria-labelledby="vfh-price-title">
      <div className="vfh-wrap">
        <SectionHead
          id="vfh-price-title"
          kicker="Tarifs"
          title={
            <>
              Des prix <em>clairs</em>, annoncés dès le départ
            </>
          }
          lead="Deux façons de travailler avec nous. Dans les deux cas, votre site est ajusté jusqu'à votre satisfaction totale."
        />

        <div className="vfh-price-grid">
          <Reveal>
            <PriceColumn col={DIRECT} />
          </Reveal>
          <Reveal delay={120}>
            <PriceColumn col={SUBSCRIBE} hot />
          </Reveal>
        </div>

        <Reveal className="vfh-price-notes">
          <span>
            <Sparkles />
            +10 % pour un traitement urgent (création de site)
          </span>
          <span>
            <Smartphone />
          +{PRICES.networksExtra} € / mois par plateforme sociale supplémentaire
          </span>
          <span>
            <Info />
            Devis gratuit, réponse sous 24 h ouvrées
          </span>
        </Reveal>
      </div>
    </section>
  );
}
