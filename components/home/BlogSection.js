import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Icon, Reveal, SectionHead } from './ui';
import { POSTS } from './data';

export default function BlogSection() {
  const posts = POSTS.slice(0, 3);
  return (
    <section className="vfh-sec" aria-labelledby="vfh-blog-title">
      <div className="vfh-wrap">
        <SectionHead
          id="vfh-blog-title"
          kicker="Conseils & guides"
          title={
            <>
              On partage <em>ce qu&apos;on sait</em>
            </>
          }
          lead="Création de site, visibilité locale, photos, choix d'un outil : des guides concrets pour faire les bons choix avant de vous lancer."
        />

        <div className="vfh-posts">
          {posts.map((post, i) => (
            <Reveal key={post.href} delay={i * 90}>
              <Link href={post.href} className="vfh-post">
                <div className="vfh-post-top">
                  <span className="vfh-post-cat">{post.cat}</span>
                  <span className="vfh-post-ico">
                    <Icon name={post.icon} />
                  </span>
                </div>
                <h3 data-scroll-wired="1">{post.title}</h3>
                <p>{post.desc}</p>
                <span className="vfh-post-more">
                  Lire l&apos;article
                  <ArrowRight />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
