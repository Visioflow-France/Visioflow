import { useEffect, useState } from 'react';
import Link from 'next/link';

/* Valeurs par défaut — remplacées par la configuration du dashboard admin
   (collection site_config/main → contact + social) dès qu'elle est chargée. */
const DEFAULTS = {
  contact: { email: 'contact@visioflow.fr', phone: '+33611045829' },
  social: {
    instagram: 'https://instagram.com/visioflow',
    tiktok: 'https://tiktok.com/@visioflow',
  },
};

function formatPhone(raw) {
  const d = String(raw || '').replace(/[^\d+]/g, '');
  const m = d.match(/^\+?(\d{2})(\d)(\d{2})(\d{2})(\d{2})(\d{2})$/);
  if (!m) return raw;
  return `+${m[1]} ${m[2]} ${m[3]} ${m[4]} ${m[5]} ${m[6]}`;
}

const ICONS = {
  instagram: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
  ),
  tiktok: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
  ),
};

const NAV_LINKS = [
  { href: '/', label: 'Accueil' },
  { href: '/services', label: 'Services' },
  { href: '/nos-projets', label: 'Nos projets' },
  { href: '/comment-ca-marche', label: 'Comment ça marche' },
  { href: '/a-propos', label: 'À propos' },
  { href: '/contact', label: 'Contact' },
];

const LEGAL_LINKS = [
  { href: '/mentions-legales', label: 'Mentions légales' },
  { href: '/politique-confidentialite', label: 'Confidentialité' },
  { href: '/cgu', label: 'CGU' },
  { href: '/politique-cookies', label: 'Cookies' },
  { href: '/cgv', label: 'CGV' },
];

/* Expertises (grille publique) : accès direct à l'estimateur pré-rempli. */
const SERVICE_LINKS = [
  { href: '/estimer-ma-demande?type=vitrine', label: 'Site vitrine' },
  { href: '/estimer-ma-demande?type=ecommerce', label: 'Boutique e-commerce' },
  { href: '/estimer-ma-demande?type=pack-vitrine', label: 'Pack Site + Réseaux sociaux' },
  { href: '/estimer-ma-demande?type=aucun&gb=1', label: 'Google Business' },
  { href: '/services', label: 'Tous les tarifs' },
];

const BLOG_LINKS = [
  { href: '/blog/guide-complet-creation-site-restaurant', label: 'Créer son site étape par étape' },
  { href: '/blog/seo-local-restaurant-guide', label: 'SEO local & Google Business' },
  { href: '/blog/erreur-creation-site-restaurant', label: '5 erreurs à éviter' },
  { href: '/blog/photos-restaurant-conseils', label: 'Des photos qui donnent envie' },
  { href: '/blog/comparatif-visioflow-wix-restaurant', label: 'VisioFlow ou Wix ?' },
];

export default function Footer() {
  const [cfg, setCfg] = useState(DEFAULTS);

  useEffect(() => {
    fetch('/api/public/config')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.contact || d?.social) {
          setCfg({
            contact: { ...DEFAULTS.contact, ...(d.contact || {}) },
            social: { ...DEFAULTS.social, ...(d.social || {}) },
          });
        }
      })
      .catch(() => {});
  }, []);

  const phoneDisplay = formatPhone(cfg.contact.phone);
  const phoneHref = `tel:${String(cfg.contact.phone || '').replace(/\s/g, '')}`;
  const socialEntries = Object.entries(cfg.social).filter(
    ([key, url]) => (key === 'instagram' || key === 'tiktok') && !!url
  );

  return (
    <footer className="footer">
      {/* Halo lumineux discret, dans l'esprit du design vf2 */}
      <div className="footer-glow" aria-hidden="true" />

      <div className="footer-container">
        {/* Colonnes : marque / navigation / contact (pas de liste de services) */}
        <div className="footer-main">
          <div className="footer-brand">
            <p className="footer-description">
              Agence web &amp; communication digitale. Sites dès 400€ avec référencement
              Google inclus, ou pack site + gestion réseaux sociaux en abonnement dès 200€/mois.
            </p>
            <div className="footer-social">
              {socialEntries.map(([key, url]) => (
                <a key={key} href={url} target="_blank" rel="noopener noreferrer" aria-label={key}>
                  {ICONS[key] || null}
                </a>
              ))}
            </div>
          </div>

          <nav className="footer-col" aria-label="Navigation de pied de page">
            <h4 className="footer-title">Navigation</h4>
            <div className="footer-links">
              {NAV_LINKS.map((l) => (
                <Link key={l.href} href={l.href}>{l.label}</Link>
              ))}
            </div>
          </nav>

          <nav className="footer-col" aria-label="Services de pied de page">
            <h4 className="footer-title">Services</h4>
            <div className="footer-links">
              {SERVICE_LINKS.map((l) => (
                <Link key={l.href} href={l.href}>{l.label}</Link>
              ))}
            </div>
          </nav>

          <nav className="footer-col" aria-label="Conseils de pied de page">
            <h4 className="footer-title">Conseils</h4>
            <div className="footer-links">
              {BLOG_LINKS.map((l) => (
                <Link key={l.href} href={l.href}>{l.label}</Link>
              ))}
            </div>
          </nav>

          <div className="footer-col">
            <h4 className="footer-title">Contact</h4>
            <div className="footer-links">
              <a href={`mailto:${cfg.contact.email}`}>{cfg.contact.email}</a>
              <a href={phoneHref} className="footer-phone">{phoneDisplay}</a>
              <Link href="/estimer-ma-demande">Estimation gratuite</Link>
            </div>
          </div>
        </div>

        {/* Bas de page : copyright + liens légaux */}
        <div className="footer-divider" />
        <div className="footer-bottom">
          <div className="footer-copyright">
            © {new Date().getFullYear()} VisioFlow. Tous droits réservés.
          </div>
          <div className="footer-legal">
            {LEGAL_LINKS.map((l, i) => (
              <span key={l.href} className="footer-legal-item">
                {i > 0 && <span className="footer-separator">•</span>}
                <Link href={l.href}>{l.label}</Link>
              </span>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        /* Filet de sécurité : tous les liens du footer restent blancs,
           quoi que décident les feuilles globales ou le cache.
           :global() est requis : les <a> rendus par <Link> ne portent pas
           la classe scoped de styled-jsx. */
        .footer-container :global(a) {
          color: #fff !important;
        }

        .footer {
          position: relative;
          background: #0B1628;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding: 0 20px 30px;
          margin-top: 100px;
          overflow: hidden;
        }

        .footer-glow {
          position: absolute;
          top: -180px;
          left: 50%;
          transform: translateX(-50%);
          width: 720px;
          height: 360px;
          border-radius: 50%;
          background: radial-gradient(closest-side, rgba(0, 102, 255, 0.18), transparent 70%);
          pointer-events: none;
        }

        .footer-container {
          max-width: 1080px;
          margin: 0 auto;
          position: relative;
        }

        /* ── Colonnes ── */
        .footer-main {
          display: grid;
          grid-template-columns: 1.5fr repeat(4, 1fr);
          gap: 36px;
          padding: 52px 0 44px;
        }

        .footer-brand {
          min-width: 0;
        }

        .footer-description {
          color: rgba(255, 255, 255, 0.55);
          font-size: 13.5px;
          line-height: 1.65;
          margin: 0 0 20px;
          max-width: 340px;
        }

        .footer-social {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .footer-social a {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255, 255, 255, 0.6);
          transition: all 0.2s ease;
        }

        .footer-social a:hover {
          background: rgba(0, 113, 227, 0.2);
          border-color: rgba(56, 189, 248, 0.4);
          color: #38bdf8;
          transform: translateY(-3px);
        }

        .footer-title {
          font-family: 'Inter Tight', sans-serif;
          font-size: 12px;
          font-weight: 700;
          color: #fff;
          margin-bottom: 18px;
          text-transform: uppercase;
          letter-spacing: 0.14em;
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-links a {
          color: #fff;
          font-size: 14px;
          text-decoration: none;
          transition: color 0.2s ease;
          overflow-wrap: anywhere;
          width: fit-content;
        }

        .footer-links a:hover {
          color: #fff;
        }

        .footer-phone {
          font-size: 17px !important;
          font-weight: 700 !important;
          color: #fff !important;
        }

        /* ── Bas de page ── */
        .footer-divider {
          height: 1px;
          background: rgba(255, 255, 255, 0.08);
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 14px;
          padding-top: 24px;
        }

        .footer-copyright {
          color: #fff;
          font-size: 13px;
        }

        .footer-legal {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .footer-legal-item a {
          color: #fff;
          font-size: 13px;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .footer-legal-item a:hover {
          color: #fff;
        }

        .footer-separator {
          color: rgba(255, 255, 255, 0.6);
          font-size: 12px;
          margin: 0 2px;
        }

        /* ── Responsive ── */
        @media (max-width: 1080px) {
          .footer-main {
            grid-template-columns: 1fr 1fr 1fr;
            gap: 36px;
          }

          .footer-brand {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 700px) {
          .footer-main {
            grid-template-columns: 1fr 1fr;
            gap: 32px;
          }
        }

        @media (max-width: 600px) {
          .footer {
            padding: 0 16px 20px;
            margin-top: 60px;
          }

          .footer-main {
            grid-template-columns: 1fr;
            gap: 32px;
            padding: 40px 0 36px;
          }

          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </footer>
  );
}
