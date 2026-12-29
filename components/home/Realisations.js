import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Icon, Reveal, SectionHead } from './ui';

const CATEGORIES = {
  vitrine: { label: 'Site vitrine', icon: 'globe', thumb: 'linear-gradient(135deg, #0066ff 0%, #00d4ff 100%)' },
  ecommerce: { label: 'Boutique en ligne', icon: 'cart', thumb: 'linear-gradient(135deg, #6d28d9 0%, #db2777 100%)' },
  google: { label: 'Google Business', icon: 'pin', thumb: 'linear-gradient(135deg, #f97316 0%, #facc15 100%)' },
  reseaux: { label: 'Réseaux sociaux', icon: 'instagram', thumb: 'linear-gradient(135deg, #f58529 0%, #dd2a7b 60%, #8134af 100%)' },
};

/* Exemple de site vitrine hébergé sur le domaine (démo « Le Petit Bistrot »). */
const FEATURED = {
  title: 'Le Petit Bistrot',
  category: 'Exemple · Site vitrine',
  desc: 'Menu, horaires et contact mis en avant, pensé pour être parcouru depuis un téléphone.',
  href: '/vitrine',
};

/* ── Réalisations : les projets publiés depuis le dashboard admin
   (collection Firestore « projects »), complétés par la démo en ligne. ─────── */
export default function Realisations() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch('/api/public/projects', { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : []))
      .then((list) => {
        const clean = (Array.isArray(list) ? list : [])
          .filter((p) => p && p.title)
          .slice(0, 5)
          .map((p) => ({
            id: p.id || p.title,
            title: String(p.title),
            url: p.url || p.link || '',
            category: CATEGORIES[p.category] ? p.category : 'vitrine',
            description: p.description ? String(p.description) : '',
          }));
        setProjects(clean);
      })
      .catch(() => setProjects([]));
    return () => ctrl.abort();
  }, []);

  const alone = projects.length === 0;

  return (
    <section className="vfh-sec" aria-labelledby="vfh-works-title">
      <div className="vfh-wrap">
        <SectionHead
          id="vfh-works-title"
          kicker="Réalisations"
          title={
            <>
              Des sites conçus pour <em>faire grandir</em> votre activité
            </>
          }
          lead="Vitrines, boutiques, fiches Google et réseaux animés : chaque projet part de votre métier, jamais d'un template. Voici quelques exemples."
        />

        <div
          className="vfh-works"
          style={alone ? { maxWidth: 380, margin: '0 auto', gridTemplateColumns: '1fr' } : undefined}
        >
          <Reveal>
            <Link href={FEATURED.href} className="vfh-card vfh-work">
              <div
                className="vfh-work-thumb"
                style={{ '--thumb': 'linear-gradient(135deg, #0b1b3a 0%, #06244d 100%)' }}
              >
                <span className="vfh-work-badge">{FEATURED.category}</span>
                <img
                  src="/hero-laptop.png"
                  alt="Aperçu du site vitrine Le Petit Bistrot sur un ordinateur portable"
                  className="vfh-work-photo"
                  style={{ objectFit: 'contain', objectPosition: 'center' }}
                  loading="lazy"
                />
              </div>
              <div className="vfh-work-body">
                <span className="vfh-work-cat">Voir l&apos;exemple</span>
                <h3 data-scroll-wired="1">{FEATURED.title}</h3>
                <p>{FEATURED.desc}</p>
                <span className="vfh-work-link">
                  Ouvrir la démo
                  <ArrowUpRight />
                </span>
              </div>
            </Link>
          </Reveal>

          {projects.map((project, i) => {
            const cat = CATEGORIES[project.category];
            const inner = (
              <>
                <div className="vfh-work-thumb" style={{ '--thumb': cat.thumb }}>
                  <span className="vfh-work-badge">{cat.label}</span>
                  <Icon name={cat.icon} />
                </div>
                <div className="vfh-work-body">
                  <h3 data-scroll-wired="1">{project.title}</h3>
                  {project.description && <p>{project.description}</p>}
                  <span className="vfh-work-link">
                    {project.url ? 'Visiter le site' : 'Réalisation VisioFlow'}
                    <ArrowUpRight />
                  </span>
                </div>
              </>
            );
            const cls = 'vfh-card vfh-work';

            return (
              <Reveal key={project.id} delay={(i % 3) * 90}>
                {project.url ? (
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className={cls}>
                    {inner}
                  </a>
                ) : (
                  <Link href="/nos-projets" className={cls}>
                    {inner}
                  </Link>
                )}
              </Reveal>
            );
          })}
        </div>

        <div className="vfh-works-foot">
          <Reveal>
            <Link href="/nos-projets" className="vfh-btn vfh-btn-line">
              Voir tous nos projets
              <ArrowRight />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
