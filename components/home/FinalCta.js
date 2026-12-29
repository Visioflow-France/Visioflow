import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { Reveal } from './ui';

/* Mêmes valeurs par défaut que components/Footer.js — remplacées par la
   configuration publique du site dès qu'elle est chargée. */
const DEFAULTS = { email: 'contact@visioflow.fr', phone: '+33611045829' };

function formatPhone(raw) {
  const d = String(raw || '').replace(/[^\d+]/g, '');
  const m = d.match(/^\+?(\d{2})(\d)(\d{2})(\d{2})(\d{2})(\d{2})$/);
  if (!m) return raw;
  return `+${m[1]} ${m[2]} ${m[3]} ${m[4]} ${m[5]} ${m[6]}`;
}

export default function FinalCta() {
  const [cfg, setCfg] = useState(DEFAULTS);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch('/api/public/config', { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.contact?.email || d?.contact?.phone) setCfg({ ...DEFAULTS, ...(d.contact || {}) });
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  const phoneHref = `tel:${String(cfg.phone || '').replace(/\s/g, '')}`;

  return (
    <section className="vfh-sec vfh-sec-band" aria-labelledby="vfh-cta-title">
      <div className="vfh-cta-glow" aria-hidden="true" />
      <div className="vfh-wrap">
        <Reveal className="vfh-cta">
          <span className="vfh-kicker">Parlons-en</span>
          <h2 className="vfh-title" id="vfh-cta-title" data-scroll-wired="1">
            Un projet en tête ? <em>On s&apos;en occupe.</em>
          </h2>
          <p className="vfh-lead" data-scroll-wired="1">
            Estimez votre projet en une minute, ou écrivez-nous directement. Réponse sous 24 h ouvrées,
            devis gratuit, sans engagement.
          </p>
          <div className="vfh-cta-actions">
            <Link href="/estimer-ma-demande" className="vfh-btn vfh-btn-light">
              Estimer ma demande
              <ArrowRight />
            </Link>
            <Link href="/contact" className="vfh-btn vfh-btn-line">
              Nous contacter
            </Link>
          </div>
          <div className="vfh-cta-contact">
            <a href={`mailto:${cfg.email}`}>
              <Mail />
              {cfg.email}
            </a>
            <a href={phoneHref}>
              <Phone />
              {formatPhone(cfg.phone)}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
