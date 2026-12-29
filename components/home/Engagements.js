import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Icon, Reveal } from './ui';
import { VALUES } from './data';

const PROMISES = [
  { title: 'Modifications incluses', desc: "Jusqu'à satisfaction totale du rendu final" },
  { title: 'Référencement Google', desc: 'Inclus avec chaque site que nous créons' },
  { title: 'Délais respectés', desc: 'Chaque livraison arrive à l\u2019heure convenue' },
];

export default function Engagements() {
  return (
    <section className="vfh-sec vfh-sec-band" aria-labelledby="vfh-prom-title">
      <div className="vfh-wrap">
        <div className="vfh-prom">
          <Reveal>
            <span className="vfh-kicker">Nos engagements</span>
            <h2 className="vfh-title" id="vfh-prom-title" data-scroll-wired="1">
              Tant que vous n&apos;êtes pas <em>satisfait</em>, on continue
            </h2>
            <p className="vfh-lead" data-scroll-wired="1">
              C&apos;est notre promesse, et elle tient : nous modifions votre site jusqu&apos;à ce que le rendu
              final vous plaise, <strong>sans frais supplémentaires</strong>. Le référencement Google est
              inclus, et nous répondons à chaque demande sous 24 h ouvrées.
            </p>
            <div className="vfh-prom-actions">
              <Link href="/estimer-ma-demande" className="vfh-btn vfh-btn-primary">
                Estimer ma demande
                <ArrowRight />
              </Link>
              <Link href="/a-propos" className="vfh-btn vfh-btn-line">
                Qui sommes-nous
              </Link>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="vfh-prom-visual">
              <div className="vfh-prom-card">
                {PROMISES.map((p, i) => (
                  <div className="vfh-prom-row" key={p.title}>
                    <span className="vfh-prom-row-ico">
                      <Check strokeWidth={3} />
                    </span>
                    <span>
                      <b>{p.title}</b>
                      <span>{p.desc}</span>
                    </span>
                  </div>
                ))}
                <p className="vfh-prom-quote">
                  « Pas de jargon, pas de surprises, juste des résultats. »
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="vfh-values">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 80}>
              <div className="vfh-value">
                <Icon name={v.icon} />
                <b>{v.title}</b>
                <p>{v.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
