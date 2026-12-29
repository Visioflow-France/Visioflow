import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Icon, Reveal, SectionHead } from './ui';
import { STEPS } from './data';

export default function Process() {
  return (
    <section className="vfh-sec" aria-labelledby="vfh-steps-title">
      <div className="vfh-wrap">
        <SectionHead
          id="vfh-steps-title"
          kicker="Comment ça marche"
          title={
            <>
              Un parcours <em>en quatre étapes</em>
            </>
          }
          lead="De l'estimation gratuite à la mise en ligne, chaque étape est conçue pour vous faire gagner du temps. Pas de jargon, pas de surprises."
        />

        <Reveal className="vfh-steps">
          {STEPS.map((step, i) => (
            <div className="vfh-step" key={step.title}>
              <div className="vfh-step-num">{i + 1}</div>
              <h3 data-scroll-wired="1">{step.title}</h3>
              <p>{step.desc}</p>
              <span className="vfh-step-pill">
                <Icon name={step.icon} />
                {step.duration}
              </span>
            </div>
          ))}
        </Reveal>

        <Reveal className="vfh-works-foot">
          <Link href="/comment-ca-marche" className="vfh-btn vfh-btn-line">
            Le détail du parcours
            <ArrowRight />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
