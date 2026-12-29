import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Menu, X, ChevronDown, ArrowRight, Globe, ShoppingBag, Layers, MapPin, Megaphone } from 'lucide-react';

/* ── Expertises proposées dans le menu « Services » (grille publique) ─────────── */
const SERVICES = [
  { icon: Globe, title: 'Site vitrine', desc: 'Votre présence de référence en ligne', price: 'dès 400 €', href: '/estimer-ma-demande?type=vitrine' },
  { icon: ShoppingBag, title: 'Boutique e-commerce', desc: 'Vente en ligne, panier & paiement', price: 'dès 600 €', href: '/estimer-ma-demande?type=ecommerce' },
  { icon: Layers, title: 'Pack Site + Réseaux sociaux', desc: 'Abonnement tout compris : site créé, géré, réseaux animés', price: 'dès 200 €/mois', href: '/estimer-ma-demande?type=pack-vitrine' },
  { icon: MapPin, title: 'Google Business', desc: 'Fiche optimisée pour être trouvé localement', price: 'dès 50 €', href: '/estimer-ma-demande?type=aucun&gb=1' },
  { icon: Megaphone, title: 'Réseaux sociaux', desc: 'Contenu, publications, community management', price: 'dès 100 €/mois', href: '/estimer-ma-demande?type=aucun&networks=1' },
];

export default function Navbar() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropRef = useRef(null);
  const closeTimer = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Referme les menus si on repasse en desktop / dès qu'on change de page
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1080) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    const onRouteChange = () => {
      setMenuOpen(false);
      setServicesOpen(false);
    };
    router.events.on('routeChangeStart', onRouteChange);
    return () => {
      window.removeEventListener('resize', handleResize);
      router.events.off('routeChangeStart', onRouteChange);
    };
  }, [router.events]);

  // Escape pour fermer les menus
  useEffect(() => {
    if (!menuOpen && !servicesOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, servicesOpen]);

  // Mega-menu : clic hors de la zone = fermeture
  useEffect(() => {
    if (!servicesOpen) return undefined;
    const onDown = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setServicesOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [servicesOpen]);

  const openServices = () => {
    clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const scheduleCloseServices = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 180);
  };

  const navLinks = [
    { href: '/nos-projets', label: 'Nos projets' },
    { href: '/comment-ca-marche', label: 'Comment ça marche' },
    { href: '/a-propos', label: 'À propos' },
  ];

  return (
    <>
      <nav className={`vf2-navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Navigation principale">
        <div className="vf2-nav-content">
          <Link href="/" className="vf2-logo" aria-label="VisioFlow">
            <img src="/logo-navbar-icon.png" alt="" aria-hidden="true" width="686" height="684" className="vf2-logo-badge" />
            <img src="/wordmark-navbar.svg" alt="VisioFlow" width="1448" height="280" className="vf2-logo-wordmark" />
          </Link>

          <div className="vf2-nav-links">
            <div
              className={`vf2-nav-drop${servicesOpen ? ' open' : ''}`}
              ref={dropRef}
              onMouseEnter={openServices}
              onMouseLeave={scheduleCloseServices}
              onBlur={(e) => {
                // Navigation clavier : le focus quitte le menu → on referme
                if (!dropRef.current?.contains(e.relatedTarget)) setServicesOpen(false);
              }}
            >
              <button
                type="button"
                className="vf2-nav-drop-btn"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={openServices}
              >
                Services
                <ChevronDown size={14} strokeWidth={2.4} />
              </button>

              {/* Mega-menu desktop : les expertises + accès à la grille complète */}
              <div className={`vf2-mega${servicesOpen ? ' open' : ''}`}>
                <div className="vf2-mega-grid">
                  {SERVICES.map((s) => (
                    <Link key={s.title} href={s.href} className="vf2-mega-item" onClick={() => setServicesOpen(false)}>
                      <span className="vf2-mega-ico">
                        <s.icon />
                      </span>
                      <span>
                        <b>{s.title}</b>
                        <span>{s.desc}</span>
                        <em>{s.price}</em>
                      </span>
                    </Link>
                  ))}
                  <Link href="/services" className="vf2-mega-all" onClick={() => setServicesOpen(false)}>
                    <span>
                      Voir tous les services
                      <small>Grille complète, achat direct ou abonnement</small>
                    </span>
                    <ArrowRight />
                  </Link>
                </div>
              </div>
            </div>

            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="vf2-nav-link">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="vf2-nav-right">
            <Link href="/estimer-ma-demande" className="vf2-nav-cta">
              Estimer ma demande
            </Link>
            <button
              className={`vf2-nav-burger ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} strokeWidth={2.2} /> : <Menu size={20} strokeWidth={2.2} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Backdrop transparent : clic pour fermer */}
      <div
        className={`vf2-nav-backdrop ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Menu déroulant en pilule (mobile / tablette) */}
      <div className={`vf2-nav-dropdown ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <span className="vf2-dropdown-label">Services</span>
        {SERVICES.map((s) => (
          <Link
            key={s.title}
            href={s.href}
            className="vf2-dropdown-link vf2-dropdown-service"
            onClick={() => setMenuOpen(false)}
          >
            <s.icon size={17} strokeWidth={2.2} />
            <span className="vf2-dropdown-service-txt">{s.title}</span>
            <em>{s.price}</em>
          </Link>
        ))}
        <Link href="/services" className="vf2-dropdown-link vf2-dropdown-service" onClick={() => setMenuOpen(false)}>
          <span className="vf2-dropdown-service-txt">Tous les services &amp; tarifs</span>
        </Link>
        <div className="vf2-dropdown-divider" />
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="vf2-dropdown-link"
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        <div className="vf2-dropdown-divider" />
        <Link href="/estimer-ma-demande" className="vf2-dropdown-cta" onClick={() => setMenuOpen(false)}>
          Estimer ma demande
        </Link>
      </div>
    </>
  );
}
