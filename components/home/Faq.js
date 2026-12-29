import { useState } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { Reveal, SectionHead } from './ui';
import { FAQ } from './data';

function Item({ item, index, open, onToggle }) {
  const panelId = `vfh-faq-panel-${index}`;
  const btnId = `vfh-faq-btn-${index}`;
  return (
    <div className={`vfh-q${open ? ' open' : ''}`}>
      <h3 style={{ margin: 0 }} data-scroll-wired="1">
        <button
          type="button"
          className="vfh-q-btn"
          id={btnId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span style={{ fontSize: 'inherit', fontWeight: 'inherit' }}>{item.q}</span>
          <span className="vfh-q-ico" aria-hidden="true">
            <Plus />
          </span>
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={btnId} className="vfh-q-panel">
        <div>
          <p>{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);
  const toggle = (i) => setOpenIndex((cur) => (cur === i ? -1 : i));

  return (
    <section className="vfh-sec vfh-sec-alt" id="faq" aria-labelledby="vfh-faq-title">
      <div className="vfh-wrap">
        <SectionHead
          id="vfh-faq-title"
          kicker="FAQ"
          title={
            <>
              Questions <em>fréquentes</em>
            </>
          }
          lead="Prix, délais, modifications, propriété du site : tout ce que l'on nous demande avant de démarrer."
        />

        <Reveal className="vfh-faq">
          {FAQ.map((item, i) => (
            <Item key={item.q} item={item} index={i} open={openIndex === i} onToggle={() => toggle(i)} />
          ))}
        </Reveal>

        <Reveal className="vfh-faq-more">
          Une autre question ?{' '}
          <Link href="/contact">Posez-la-nous directement</Link>
        </Reveal>
      </div>
    </section>
  );
}
