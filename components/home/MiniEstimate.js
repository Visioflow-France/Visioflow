import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Icon, Reveal, SectionHead } from './ui';
import { PRICES } from './data';

/* Même grille que pages/estimer-ma-demande.js — voir components/home/data.js. */
const TYPES = [
  { id: 'vitrine', label: 'Site vitrine', sub: 'paiement unique' },
  { id: 'ecommerce', label: 'Boutique e-commerce', sub: 'paiement unique' },
  { id: 'pack-vitrine', label: 'Pack Vitrine + Réseaux', sub: 'abonnement mensuel' },
  { id: 'pack-ecommerce', label: 'Pack E-commerce + Réseaux', sub: 'abonnement mensuel' },
];

const PLATFORMS = [
  { id: 'insta', label: 'Instagram', icon: 'instagram' },
  { id: 'fb', label: 'Facebook', icon: 'facebook' },
  { id: 'tiktok', label: 'TikTok', icon: 'tiktok' },
];

const isPack = (type) => type.startsWith('pack-');
const plur = (n, s) => (n > 1 ? s : '');

/* ── Calcul identique à computeEstimate() de l'estimateur complet ───────────── */
function compute(f) {
  const pack = isPack(f.type);
  const lines = [];
  const monthly = [];
  let oneLow = 0;

  if (!pack) {
    const base = f.type === 'ecommerce' ? PRICES.ecommerce : PRICES.vitrine;
    const label = f.type === 'ecommerce' ? 'Boutique e-commerce' : 'Site vitrine';
    lines.push({ label, price: base, base: true });
    oneLow = base;
  } else {
    const vitrine = f.type === 'pack-vitrine';
    monthly.push({
      label: vitrine ? 'Pack Site Vitrine + Réseaux sociaux' : 'Pack E-commerce + Réseaux sociaux',
      price: vitrine ? PRICES.packVitrine : PRICES.packEcommerce,
      base: true,
    });
    const extras = Math.max(0, f.platforms.length - 1);
    if (extras > 0) {
      monthly.push({
        label: `Plateforme${plur(extras, 's')} supplémentaire${plur(extras, 's')}`,
        price: PRICES.networksExtra * extras,
      });
    }
  }

  if (f.networks && !pack) {
    const n = Math.max(1, f.platforms.length);
    monthly.push({
      label: `Gestion réseaux sociaux (${n} plateforme${plur(n, 's')})`,
      price: PRICES.networksBase + PRICES.networksExtra * (n - 1),
      base: true,
    });
  }

  if (f.urgent && !pack && oneLow > 0) {
    lines.push({ label: 'Supplément urgence (+10 %)', price: Math.round(oneLow * PRICES.urgentRate) });
  }

  if (f.google) {
    lines.push({ label: 'Optimisation fiche Google Business', price: PRICES.googleBusiness, base: true });
  }

  return {
    lines,
    monthly,
    oneLow: lines.reduce((s, l) => s + l.price, 0),
    monthlyTotal: monthly.reduce((s, l) => s + l.price, 0),
  };
}

/* ── Compteur animé : interpole vers la nouvelle valeur ─────────────────────── */
function useCountUp(value, ms = 650) {
  const [display, setDisplay] = useState(value);
  const shown = useRef(value);

  useEffect(() => {
    const from = shown.current;
    const to = value;
    if (from === to) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      shown.current = to;
      setDisplay(to);
      return undefined;
    }

    let raf;
    const t0 = performance.now();
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / ms);
      const v = Math.round(from + (to - from) * ease(t));
      shown.current = v;
      setDisplay(v);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, ms]);

  return display;
}

const money = (n) => `${n.toLocaleString('fr-FR')} €`;

export default function MiniEstimate() {
  const [form, setForm] = useState({
    type: 'vitrine',
    networks: false,
    platforms: ['insta'],
    google: false,
    urgent: false,
  });
  const est = compute(form);
  const oneLow = useCountUp(est.oneLow);
  const monthly = useCountUp(est.monthlyTotal);

  const set = (field, value) => setForm((f) => ({ ...f, [field]: value }));
  const togglePlatform = (id) =>
    setForm((f) => ({
      ...f,
      platforms: f.platforms.includes(id) ? f.platforms.filter((p) => p !== id) : [...f.platforms, id],
    }));

  const pack = isPack(form.type);
  const showPlatforms = pack || form.networks;

  const continueHref =
    `/estimer-ma-demande?type=${form.type}` +
    `&networks=${form.networks ? 1 : 0}` +
    `&platforms=${form.platforms.join(',')}` +
    `&gb=${form.google ? 1 : 0}` +
    `&urgent=${form.urgent ? 1 : 0}`;

  return (
    <section className="vfh-sec vfh-sec-band" id="estimation" aria-labelledby="vfh-est-title">
      <div className="vfh-wrap">
        <SectionHead
          id="vfh-est-title"
          kicker="Estimation instantanée"
          title={
            <>
              Votre prix, <em>calculé en direct</em>
            </>
          }
          lead={
            <>
              Choisissez votre formule : le prix s&apos;affiche immédiatement, <strong>avant même d&apos;envoyer</strong> votre
              demande. Gratuit, sans engagement.
            </>
          }
        />

        <Reveal>
          <div className="vfh-est">
            <div className="vfh-est-form">
              <span className="vfh-est-label">1 · Votre formule</span>
              <div className="vfh-seg" role="group" aria-label="Type de projet">
                {TYPES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={form.type === t.id ? 'on' : undefined}
                    aria-pressed={form.type === t.id}
                    onClick={() => set('type', t.id)}
                  >
                    <b>{t.label}</b>
                    <span>{t.sub}</span>
                  </button>
                ))}
              </div>

              <span className="vfh-est-label">2 · Vos options</span>
              <div className="vfh-toggles">
                {!pack && (
                  <button
                    type="button"
                    className={`vfh-tgl${form.networks ? ' on' : ''}`}
                    aria-pressed={form.networks}
                    onClick={() => set('networks', !form.networks)}
                  >
                    <span className="vfh-tgl-box">
                      <Check strokeWidth={3.5} />
                    </span>
                    <span>
                      <b>Réseaux sociaux</b>
                      <span>dès {PRICES.networksBase} € / mois</span>
                    </span>
                  </button>
                )}
                <button
                  type="button"
                  className={`vfh-tgl${form.google ? ' on' : ''}`}
                  aria-pressed={form.google}
                  onClick={() => set('google', !form.google)}
                >
                  <span className="vfh-tgl-box">
                    <Check strokeWidth={3.5} />
                  </span>
                  <span>
                    <b>Google Business</b>
                    <span>dès {PRICES.googleBusiness} €</span>
                  </span>
                </button>
                {!pack && (
                  <button
                    type="button"
                    className={`vfh-tgl${form.urgent ? ' on' : ''}`}
                    aria-pressed={form.urgent}
                    onClick={() => set('urgent', !form.urgent)}
                  >
                    <span className="vfh-tgl-box">
                      <Check strokeWidth={3.5} />
                    </span>
                    <span>
                      <b>C&apos;est urgent</b>
                      <span>+10 % sur le site</span>
                    </span>
                  </button>
                )}
              </div>

              {showPlatforms && (
                <div className="vfh-plat" role="group" aria-label="Plateformes à animer">
                  {PLATFORMS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className={form.platforms.includes(p.id) ? 'on' : undefined}
                      aria-pressed={form.platforms.includes(p.id)}
                      onClick={() => togglePlatform(p.id)}
                    >
                      <Icon name={p.icon} width={14} height={14} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                      {p.label}
                    </button>
                  ))}
                  <span style={{ alignSelf: 'center', fontSize: 12, opacity: 0.6 }}>
                    1<sup>re</sup> incluse, puis +{PRICES.networksExtra} €/mois
                  </span>
                </div>
              )}
            </div>

            <div className="vfh-est-res">
              <span className="vfh-sr-only" aria-live="polite">
                {est.oneLow > 0
                  ? `À partir de ${money(est.oneLow)}`
                  : `À partir de ${money(est.monthlyTotal)} par mois`}
                {est.oneLow > 0 && est.monthlyTotal > 0 ? `, plus ${money(est.monthlyTotal)} par mois` : ''}
              </span>
              <span className="vfh-est-k">Prix indicatif de votre projet</span>

              {est.oneLow > 0 ? (
                <>
                  <div className="vfh-est-total">
                    <small>à partir de</small>
                    <b>{money(oneLow)}</b>
                  </div>
                  {est.monthlyTotal > 0 && (
                    <div className="vfh-est-month">
                      <small>+ à partir de</small>
                      {money(monthly)}
                      <small style={{ marginLeft: 6 }}>/ mois</small>
                    </div>
                  )}
                </>
              ) : (
                <div className="vfh-est-total">
                  <small>à partir de</small>
                  <b>{money(monthly)}</b>
                  <small>/ mois, sans achat initial</small>
                </div>
              )}

              {(est.lines.length > 0 || est.monthly.length > 0) && (
                <ul className="vfh-est-lines" key={est.lines.length + est.monthly.length + form.type + form.platforms.join()}>
                  {est.lines.map((l) => (
                    <li key={l.label}>
                      <span>{l.label}</span>
                      <b>{l.base ? 'à partir de ' : '+'}{l.price}&nbsp;€</b>
                    </li>
                  ))}
                  {est.monthly.map((l) => (
                    <li key={l.label}>
                      <span>{l.label}</span>
                      <b>à partir de {l.price} € / mois</b>
                    </li>
                  ))}
                </ul>
              )}

              <p className="vfh-est-note">
                Prix de départ indicatif, affiné ensemble par téléphone. Référencement Google inclus
                avec votre site.
              </p>

              <Link href={continueHref} className="vfh-btn vfh-btn-primary">
                Continuer avec cette estimation
                <ArrowRight />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
