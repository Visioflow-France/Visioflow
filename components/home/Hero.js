import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Heart, MapPin, Search, SearchCheck, ShieldCheck, Sparkles, Timer, HeartHandshake } from 'lucide-react';

/* Durée d'un cycle de la composition animée : le contenu se construit (~6 s),
   reste en place, puis repart de zéro. */
const CYCLE_MS = 14000;

const CHIPS = [
  { icon: ShieldCheck, label: 'Devis gratuit' },
  { icon: SearchCheck, label: 'Référencement Google inclus' },
  { icon: HeartHandshake, label: 'Modifié jusqu\u2019à satisfaction' },
  { icon: Timer, label: 'Réponse sous 24 h ouvrées' },
];

/* ── Composition animée : un site qui se construit, une fiche Google, un post ── */
function Showcase() {
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setCycle((c) => c + 1), CYCLE_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="vhs" aria-hidden="true">
      <div className="vhs-stage">
        <div className="vhs-loop" key={cycle} style={{ position: 'absolute', inset: 0 }}>
          {/* Fenêtre navigateur : page d'un site fictif, « Atelier Numa » */}
          <div className="vhs-browser">
            <div className="vhs-bar">
              <span className="vhs-dot" />
              <span className="vhs-dot" />
              <span className="vhs-dot" />
              <span className="vhs-url">atelier-numa.fr</span>
            </div>
            <div className="vhs-body">
              <div className="vhs-nav vhs-el">
                <span className="vhs-logo">
                  <span className="vhs-logo-mark" />
                  Atelier Numa
                </span>
                <span className="vhs-links">
                  <span />
                  <span />
                  <span />
                </span>
              </div>
              <div className="vhs-banner vhs-el">
                <span className="vhs-banner-fill" />
                <span className="vhs-banner-txt vhs-el">
                  <span className="vhs-bar-w" />
                  <span className="vhs-bar-w thin" />
                  <span className="vhs-cta-w" />
                </span>
              </div>
              <div className="vhs-cards">
                <div className="vhs-card vhs-el">
                  <span className="vhs-card-img" />
                  <span className="vhs-card-line" />
                  <span className="vhs-card-line short" />
                </div>
                <div className="vhs-card vhs-el">
                  <span className="vhs-card-img" />
                  <span className="vhs-card-line" />
                  <span className="vhs-card-line short" />
                </div>
                <div className="vhs-card vhs-el">
                  <span className="vhs-card-img" />
                  <span className="vhs-card-line" />
                  <span className="vhs-card-line short" />
                </div>
              </div>
              <div className="vhs-foot vhs-el" />
            </div>
          </div>

          {/* Cartes flottantes : ce que VisioFlow ajoute autour du site */}
          <div className="vhs-float vhs-float-top">
            <span className="vhs-ico warm">
              <MapPin />
            </span>
            <span>
              <b>Fiche Google Business</b>
              <span>Optimisée · photos · horaires</span>
            </span>
          </div>
          <div className="vhs-float vhs-float-left">
            <span className="vhs-ico">
              <Search />
            </span>
            <span>
              <b>Référencement Google</b>
              <span>Inclus avec votre site</span>
            </span>
          </div>
          <div className="vhs-float vhs-float-bottom">
            <span className="vhs-avatar" />
            <span style={{ flex: 1, minWidth: 0 }}>
              <b>ateliernuma</b>
              <span>Publication de la semaine</span>
              <span className="vhs-post-img" />
              <span className="vhs-post-meta">
                <Heart />
                Réseaux animés, chaque semaine
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="vfh-hero" aria-labelledby="vfh-hero-title">
      <div className="vfh-hero-bg" aria-hidden="true" />
      <div className="vfh-wrap">
        <div className="vfh-hero-grid">
          <div className="vfh-hero-copy">
            <span className="vfh-hero-eyebrow vfh-anim" style={{ animationDelay: '0.05s' }}>
              <Sparkles />
              Agence web &amp; communication digitale
            </span>

            <h1 className="vfh-hero-h1 vfh-anim" id="vfh-hero-title" style={{ animationDelay: '0.12s' }}>
              Une présence digitale qui <em>donne envie</em>
            </h1>

            <p className="vfh-hero-lead vfh-anim" style={{ animationDelay: '0.22s' }}>
              Sites vitrines et boutiques en ligne <strong>dès 400&nbsp;€</strong>, référencement Google inclus,
              fiche Google Business optimisée et réseaux sociaux animés. Pour tous les métiers —
              et ajustés <strong>jusqu&apos;à votre satisfaction totale</strong>.
            </p>

            <div className="vfh-hero-actions vfh-anim" style={{ animationDelay: '0.32s' }}>
              <Link href="/estimer-ma-demande" className="vfh-btn vfh-btn-primary">
                Estimer ma demande
                <ArrowRight />
              </Link>
              <Link href="/services" className="vfh-btn vfh-btn-dark">
                Découvrir nos services
              </Link>
            </div>

            <div className="vfh-chips vfh-anim" style={{ animationDelay: '0.42s' }}>
              {CHIPS.map(({ icon: Icon, label }) => (
                <span className="vfh-chip" key={label}>
                  <Icon />
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="vfh-anim" style={{ animationDelay: '0.3s' }}>
            <Showcase />
          </div>
        </div>
      </div>
    </section>
  );
}
