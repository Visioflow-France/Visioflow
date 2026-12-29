import { useEffect, useRef } from 'react';

/* ── Révélation au scroll ─────────────────────────────────────────────────────
   Ajoute .vfr-in quand l'élément entre dans le viewport (une seule fois).
   - `delay`  : décalage en ms (stagger via la variable CSS --d)
   - `as`     : balise du conteneur (div par défaut)
   - `className` : classes additionnelles (ex. une classe du bloc à révéler)
   En mouvement réduit, l'élément est visible immédiatement.                  */
export default function Reveal({
  as: Tag = 'div',
  className = '',
  delay = 0,
  children,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('vfr-in');
      return undefined;
    }

    // Déjà visible au montage (retour de navigation, ancre) : pas d'animation.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      el.classList.add('vfr-in');
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('vfr-in');
            io.disconnect();
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`vfr ${className}`.trim()}
      style={{ '--d': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
