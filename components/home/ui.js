import {
  ArrowRight, ArrowUpRight, Atom, BadgeCheck, BookOpen, Camera, Calculator, Check,
  CheckCircle, CircleAlert, Code2, CreditCard, Globe, GraduationCap,
  Headset, Heart, HeartHandshake, Layers, LayoutDashboard, Lightbulb, Mail,
  MapPin, Megaphone, MessageCircle, Phone, Rocket, Scale, Search, SearchCheck,
  Server, ShieldCheck, ShoppingBag, Smartphone, Sparkles, Store, Target, Timer, Users, Zap,
} from 'lucide-react';
import Reveal from './Reveal';

/* ── Icônes de réseaux sociaux (SVG inline — lucide ne fournit plus les marques) ── */
const svgProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};
export const InstagramIcon = (props) => (
  <svg {...svgProps} {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
export const FacebookIcon = (props) => (
  <svg {...svgProps} {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
export const TikTokIcon = (props) => (
  <svg {...svgProps} {...props}>
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

/* ── Icônes par nom de clé (data.js) ─────────────────────────────────────────── */
const ICONS = {
  arrow: ArrowRight,
  upRight: ArrowUpRight,
  atom: Atom,
  badge: BadgeCheck,
  book: BookOpen,
  camera: Camera,
  calculator: Calculator,
  check: Check,
  checkCircle: CheckCircle,
  alert: CircleAlert,
  code: Code2,
  card: CreditCard,
  facebook: FacebookIcon,
  globe: Globe,
  cart: ShoppingBag,
  layers: Layers,
  pin: MapPin,
  instagram: InstagramIcon,
  smartphone: Smartphone,
  tiktok: TikTokIcon,
  server: Server,
  dashboard: LayoutDashboard,
  grad: GraduationCap,
  headset: Headset,
  search: Search,
  searchCheck: SearchCheck,
  shield: ShieldCheck,
  handshake: HeartHandshake,
  sparkles: Sparkles,
  chat: MessageCircle,
  rocket: Rocket,
  clock: Timer,
  heart: Heart,
  users: Users,
  zap: Zap,
  target: Target,
  mail: Mail,
  phone: Phone,
  store: Store,
  mega: Megaphone,
  scales: Scale,
  bulb: Lightbulb,
};

export function Icon({ name, ...props }) {
  const Cmp = ICONS[name] || Globe;
  return <Cmp {...props} />;
}

/* ── En-tête de section : kicker + titre + lead ──────────────────────────────── */
export function SectionHead({ kicker, title, lead, align = 'center', id }) {
  return (
    <Reveal className={`vfh-head${align === 'left' ? '-l' : ''}`}>
      {kicker && <span className="vfh-kicker">{kicker}</span>}
      <h2 className="vfh-title" id={id} data-scroll-wired="1">
        {title}
      </h2>
      {lead && (
        <p className="vfh-lead" data-scroll-wired="1">
          {lead}
        </p>
      )}
    </Reveal>
  );
}

/* ── Marquee ───────────────────────────────────────────────────────────────────
   Deux copies du contenu dans une piste flex ; l'animation translate de -50 %
   moins une demi-fenêtre (voir @keyframes vfh-marquee). La seconde copie est
   masquée aux technologies d'assistance.                                            */
export function Marquee({ items, className = '', trackClass = 'vfh-marquee-track', renderItem, duration }) {
  const renderHalf = (prefix) => items.map((item, i) => renderItem(item, `${prefix}-${i}`, i));
  return (
    <div className={className}>
      <div className={trackClass} style={duration ? { animationDuration: duration } : undefined}>
        {renderHalf('a')}
        <div aria-hidden="true" style={{ display: 'contents' }}>
          {renderHalf('b')}
        </div>
      </div>
    </div>
  );
}

export { Reveal };
