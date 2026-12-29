import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { Marquee, SectionHead, Icon, Reveal } from './ui';
import { OFFERS, STACK, METIERS } from './data';

/* ── Bandeau défilant : ce que comprend chaque projet ───────────────────────── */
export function StackMarquee() {
  return (
    <div className="vfh-marquee" aria-label="Ce que comprend chaque projet VisioFlow">
      <Marquee
        items={STACK}
        renderItem={(item, key) => (
          <span className="vfh-tag" key={key}>
            <Icon name={item.icon} />
            {item.label}
          </span>
        )}
      />
    </div>
  );
}

/* ── Ticker des métiers accompagnés ─────────────────────────────────────────── */
export function MetiersTicker() {
  const items = METIERS.flatMap((m) => [m, null]);
  return (
    <section className="vfh-sec vfh-sec-tight" aria-label="Métiers accompagnés">
      <div className="vfh-wrap">
        <Reveal>
          <p className="vfh-ticker-intro">Un site pensé pour votre métier</p>
        </Reveal>
        <div className="vfh-ticker">
          <Marquee
            items={items}
            trackClass="vfh-ticker-track"
            renderItem={(item, key, i) =>
              item === null ? (
                <i key={key} />
              ) : (
                <span key={key} className={i % 4 === 2 ? 'vfh-tick-alt' : undefined}>
                  {item}
                </span>
              )
            }
          />
        </div>
      </div>
    </section>
  );
}

/* ── Grille des 4 expertises ─────────────────────────────────────────────────── */
export default function Expertises() {
  return (
    <section className="vfh-sec vfh-sec-alt" id="expertises" aria-labelledby="vfh-exp-title">
      <div className="vfh-wrap">
        <SectionHead
          id="vfh-exp-title"
          kicker="Nos expertises"
          title={
            <>
              Quatre façons de <em>développer</em> votre présence en ligne
            </>
          }
          lead="Du site vitrine à la gestion complète de vos réseaux sociaux : chaque offre poursuit un objectif précis, avec des tarifs annoncés dès le départ."
        />

        <div className="vfh-exp-grid">
          {OFFERS.map((offer, i) => (
            <Reveal key={offer.id} delay={i * 90}>
              <Link href={offer.href} className="vfh-card">
                <span className="vfh-ico-tile">
                  <Icon name={offer.icon} />
                </span>
                <h3 data-scroll-wired="1">{offer.title}</h3>
                <p>{offer.desc}</p>
                <ul className="vfh-list">
                  {offer.features.map((f) => (
                    <li key={f}>
                      <Check strokeWidth={3} />
                      {f}
                    </li>
                  ))}
                </ul>
                <span className="vfh-price">
                  <small>{offer.pricePrefix}</small>
                  <b>{offer.price}&nbsp;€</b>
                  <span>{offer.priceSuffix}</span>
                </span>
                <span className="vfh-card-cta">
                  Estimer ce projet
                  <ArrowUpRight />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
