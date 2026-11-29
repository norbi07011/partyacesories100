import type { ReactNode, SVGProps } from 'react';
import { media, type MediaSlot } from '../content/media';
import { useI18n } from '../i18n';
import { DrawOnView } from '../fx/Reveal';

/* ════════════════════════════════════════════════════════════════════
 * Line illustrations drawn in code (brass hairlines). They stand in for
 * photography until real project photos exist — see src/content/media.ts.
 * ════════════════════════════════════════════════════════════════════ */

const svgBase: SVGProps<SVGSVGElement> = {
  xmlns: 'http://www.w3.org/2000/svg',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.25,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  role: 'img',
};

const FAINT = 'rgba(216,195,155,0.05)';
const SOFT = { opacity: 0.55 };

/** Dimension line with end ticks (horizontal or vertical). */
function Dim({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const horizontal = y1 === y2;
  return (
    <g style={{ opacity: 0.5 }} strokeWidth={1}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      {horizontal ? (
        <>
          <line x1={x1} y1={y1 - 6} x2={x1} y2={y1 + 6} />
          <line x1={x2} y1={y2 - 6} x2={x2} y2={y2 + 6} />
        </>
      ) : (
        <>
          <line x1={x1 - 6} y1={y1} x2={x1 + 6} y2={y1} />
          <line x1={x2 - 6} y1={y2} x2={x2 + 6} y2={y2} />
        </>
      )}
    </g>
  );
}

export function KitchenElevation({ label }: { label: string }) {
  return (
    <svg {...svgBase} viewBox="0 0 640 430" aria-label={label} className="block w-full h-auto">
      {/* dimensions */}
      <Dim x1={60} y1={36} x2={580} y2={36} />
      <Dim x1={610} y1={70} x2={610} y2={380} />
      {/* floor */}
      <line x1={24} y1={380} x2={616} y2={380} style={SOFT} />
      {/* wall units */}
      <rect x={60} y={70} width={400} height={104} fill={FAINT} />
      <line x1={160} y1={70} x2={160} y2={174} />
      <line x1={260} y1={70} x2={260} y2={174} />
      <line x1={360} y1={70} x2={360} y2={174} />
      {/* open niche with shelf */}
      <line x1={260} y1={122} x2={360} y2={122} style={SOFT} />
      <line x1={272} y1={122} x2={272} y2={104} style={SOFT} />
      <line x1={280} y1={122} x2={280} y2={98} style={SOFT} />
      <line x1={288} y1={122} x2={288} y2={108} style={SOFT} />
      <circle cx={330} cy={112} r={10} style={SOFT} />
      {/* wall-unit handles */}
      <line x1={150} y1={150} x2={150} y2={164} />
      <line x1={170} y1={150} x2={170} y2={164} />
      <line x1={370} y1={150} x2={370} y2={164} />
      {/* worktop */}
      <rect x={54} y={242} width={412} height={10} fill="rgba(216,195,155,0.12)" />
      {/* base units */}
      <rect x={60} y={252} width={400} height={114} fill={FAINT} />
      <line x1={160} y1={252} x2={160} y2={366} />
      <line x1={260} y1={252} x2={260} y2={366} />
      <line x1={360} y1={252} x2={360} y2={366} />
      {/* drawers */}
      <line x1={160} y1={290} x2={260} y2={290} />
      <line x1={160} y1={328} x2={260} y2={328} />
      <line x1={196} y1={270} x2={224} y2={270} />
      <line x1={196} y1={308} x2={224} y2={308} />
      <line x1={196} y1={346} x2={224} y2={346} />
      {/* door handles */}
      <line x1={150} y1={264} x2={150} y2={280} />
      <line x1={310} y1={252} x2={310} y2={366} style={SOFT} />
      <line x1={302} y1={264} x2={302} y2={280} />
      <line x1={318} y1={264} x2={318} y2={280} />
      <line x1={370} y1={264} x2={370} y2={280} />
      {/* hob */}
      <line x1={178} y1={238} x2={242} y2={238} />
      {/* sink + tap */}
      <path d="M286 252v16h48v-16" style={SOFT} />
      <path d="M310 242v-26c0-10 16-10 16 0v6" />
      {/* plinth */}
      <rect x={66} y={366} width={388} height={14} style={SOFT} />
      {/* tall unit with oven */}
      <rect x={460} y={70} width={120} height={296} fill={FAINT} />
      <line x1={460} y1={160} x2={580} y2={160} />
      <rect x={474} y={174} width={92} height={62} />
      <line x1={486} y1={186} x2={554} y2={186} />
      <rect x={474} y={250} width={92} height={40} />
      <line x1={486} y1={260} x2={554} y2={260} />
      <line x1={460} y1={304} x2={580} y2={304} />
      <line x1={506} y1={320} x2={534} y2={320} />
      <line x1={520} y1={136} x2={520} y2={150} />
      <rect x={466} y={366} width={108} height={14} style={SOFT} />
    </svg>
  );
}

export function WardrobeElevation({ label }: { label: string }) {
  return (
    <svg {...svgBase} viewBox="0 0 640 430" aria-label={label} className="block w-full h-auto">
      <Dim x1={80} y1={30} x2={560} y2={30} />
      <Dim x1={590} y1={56} x2={590} y2={384} />
      {/* ceiling + floor */}
      <line x1={24} y1={56} x2={616} y2={56} style={SOFT} />
      <line x1={24} y1={384} x2={616} y2={384} style={SOFT} />
      {/* carcass, floor to ceiling */}
      <rect x={80} y={56} width={480} height={328} fill={FAINT} />
      <line x1={200} y1={56} x2={200} y2={384} />
      <line x1={320} y1={56} x2={320} y2={384} />
      <line x1={440} y1={56} x2={440} y2={384} />
      {/* closed doors: handles + top boxes */}
      <line x1={80} y1={120} x2={320} y2={120} />
      <line x1={190} y1={212} x2={190} y2={252} />
      <line x1={210} y1={212} x2={210} y2={252} />
      <line x1={190} y1={84} x2={190} y2={96} />
      <line x1={210} y1={84} x2={210} y2={96} />
      {/* open section 3: hanging rail + drawers */}
      <line x1={320} y1={120} x2={440} y2={120} style={SOFT} />
      <line x1={330} y1={140} x2={430} y2={140} />
      <path d="M352 140l-14 26h28z" style={SOFT} />
      <path d="M380 140l-14 26h28z" style={SOFT} />
      <path d="M408 140l-14 26h28z" style={SOFT} />
      <line x1={338} y1={166} x2={338} y2={250} style={SOFT} />
      <line x1={366} y1={166} x2={366} y2={236} style={SOFT} />
      <line x1={394} y1={166} x2={394} y2={258} style={SOFT} />
      <line x1={422} y1={166} x2={422} y2={242} style={SOFT} />
      <line x1={320} y1={284} x2={440} y2={284} />
      <line x1={320} y1={317} x2={440} y2={317} />
      <line x1={320} y1={350} x2={440} y2={350} />
      <line x1={366} y1={300} x2={394} y2={300} />
      <line x1={366} y1={333} x2={394} y2={333} />
      <line x1={366} y1={366} x2={394} y2={366} />
      {/* open section 4: shelves */}
      <line x1={440} y1={120} x2={560} y2={120} style={SOFT} />
      <line x1={440} y1={176} x2={560} y2={176} />
      <line x1={440} y1={232} x2={560} y2={232} />
      <line x1={440} y1={288} x2={560} y2={288} />
      <line x1={440} y1={336} x2={560} y2={336} />
      <rect x={456} y={212} width={44} height={20} style={SOFT} />
      <rect x={462} y={196} width={36} height={16} style={SOFT} />
      <rect x={510} y={266} width={36} height={22} style={SOFT} />
      <rect x={456} y={156} width={30} height={20} style={SOFT} />
    </svg>
  );
}

export function MediaWallElevation({ label }: { label: string }) {
  return (
    <svg {...svgBase} viewBox="0 0 640 430" aria-label={label} className="block w-full h-auto">
      <Dim x1={60} y1={30} x2={580} y2={30} />
      <line x1={24} y1={384} x2={616} y2={384} style={SOFT} />
      {/* outer frame */}
      <rect x={60} y={56} width={520} height={328} fill={FAINT} />
      {/* top bridge */}
      <line x1={60} y1={104} x2={580} y2={104} />
      <line x1={190} y1={56} x2={190} y2={104} />
      <line x1={320} y1={56} x2={320} y2={104} />
      <line x1={450} y1={56} x2={450} y2={104} />
      {/* side towers with open shelves */}
      <line x1={160} y1={104} x2={160} y2={304} />
      <line x1={480} y1={104} x2={480} y2={304} />
      <line x1={60} y1={154} x2={160} y2={154} />
      <line x1={60} y1={204} x2={160} y2={204} />
      <line x1={60} y1={254} x2={160} y2={254} />
      <line x1={480} y1={154} x2={580} y2={154} />
      <line x1={480} y1={204} x2={580} y2={204} />
      <line x1={480} y1={254} x2={580} y2={254} />
      <rect x={76} y={134} width={40} height={20} style={SOFT} />
      <line x1={128} y1={154} x2={128} y2={126} style={SOFT} />
      <line x1={136} y1={154} x2={136} y2={132} style={SOFT} />
      <circle cx={110} cy={188} r={12} style={SOFT} />
      <rect x={500} y={228} width={48} height={26} style={SOFT} />
      <line x1={500} y1={204} x2={500} y2={174} style={SOFT} />
      <line x1={510} y1={204} x2={510} y2={168} style={SOFT} />
      <line x1={520} y1={204} x2={520} y2={178} style={SOFT} />
      {/* screen */}
      <rect x={214} y={138} width={212} height={122} />
      <rect x={222} y={146} width={196} height={106} style={{ opacity: 0.3 }} />
      {/* low cabinets */}
      <line x1={60} y1={304} x2={580} y2={304} />
      <rect x={60} y={304} width={520} height={66} />
      <line x1={190} y1={304} x2={190} y2={370} />
      <line x1={320} y1={304} x2={320} y2={370} />
      <line x1={450} y1={304} x2={450} y2={370} />
      <line x1={112} y1={320} x2={138} y2={320} />
      <line x1={242} y1={320} x2={268} y2={320} />
      <line x1={372} y1={320} x2={398} y2={320} />
      <line x1={502} y1={320} x2={528} y2={320} />
      <rect x={68} y={370} width={504} height={14} style={SOFT} />
    </svg>
  );
}

/** Cross-section of a base unit with numbered call-outs 1–5 (legend is rendered in HTML). */
export function CabinetSection({ label }: { label: string }) {
  const callouts: { n: number; x: number; y: number; tx: number; ty: number }[] = [
    { n: 1, x: 300, y: 98, tx: 420, ty: 70 },
    { n: 2, x: 118, y: 200, tx: 52, ty: 170 },
    { n: 3, x: 326, y: 180, tx: 420, ty: 160 },
    { n: 4, x: 250, y: 236, tx: 420, ty: 250 },
    { n: 5, x: 200, y: 372, tx: 52, ty: 340 },
  ];
  return (
    <svg {...svgBase} viewBox="0 0 480 430" aria-label={label} className="block w-full h-auto">
      {/* wall + floor */}
      <line x1={342} y1={40} x2={342} y2={392} style={SOFT} />
      <line x1={40} y1={392} x2={440} y2={392} style={SOFT} />
      {/* worktop */}
      <rect x={104} y={90} width={238} height={16} fill="rgba(216,195,155,0.14)" />
      {/* carcass side */}
      <rect x={128} y={106} width={206} height={246} fill={FAINT} />
      {/* back panel */}
      <line x1={326} y1={106} x2={326} y2={352} />
      {/* front (door) */}
      <rect x={110} y={110} width={16} height={240} fill="rgba(216,195,155,0.14)" />
      {/* handle */}
      <path d="M110 136h-10v18h10" />
      {/* drawer box */}
      <rect x={134} y={122} width={176} height={46} style={SOFT} />
      {/* shelf */}
      <line x1={134} y1={236} x2={320} y2={236} />
      <line x1={134} y1={241} x2={320} y2={241} />
      {/* hinge */}
      <rect x={128} y={292} width={22} height={12} style={SOFT} />
      {/* plinth (set back) + feet */}
      <rect x={146} y={352} width={8} height={40} fill="rgba(216,195,155,0.14)" />
      <line x1={190} y1={352} x2={190} y2={392} style={SOFT} />
      <line x1={300} y1={352} x2={300} y2={392} style={SOFT} />
      {/* call-outs */}
      {callouts.map((c) => (
        <g key={c.n} data-nodraw>
          <line x1={c.x} y1={c.y} x2={c.tx} y2={c.ty} strokeWidth={1} strokeDasharray="2 4" style={{ opacity: 0.6 }} />
          <circle cx={c.x} cy={c.y} r={2.5} fill="currentColor" stroke="none" />
          <circle cx={c.tx} cy={c.ty} r={13} fill="#100f0d" />
          <text
            x={c.tx}
            y={c.ty + 4.5}
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
            fontSize={13}
            fontFamily="Inter, sans-serif"
          >
            {c.n}
          </text>
        </g>
      ))}
    </svg>
  );
}

const ILLUSTRATIONS: Record<MediaSlot, (props: { label: string }) => ReactNode> = {
  kitchen: KitchenElevation,
  wardrobe: WardrobeElevation,
  mediaWall: MediaWallElevation,
  section: CabinetSection,
};

/**
 * One visual "slot". Shows the photo from src/content/media.ts when one is
 * set; otherwise the line illustration on a drawing sheet, with a caption
 * that says it is an illustration.
 */
export function Visual({ slot, className = '', caption = true }: { slot: MediaSlot; className?: string; caption?: boolean }) {
  const { t } = useI18n();
  const alt = t.media[slot];
  const src = media[slot].src;

  if (src) {
    return (
      <figure className={className}>
        <img src={src} alt={alt} loading="lazy" decoding="async" className="block w-full h-auto border border-amber-200/15" />
      </figure>
    );
  }

  const Illustration = ILLUSTRATIONS[slot];
  return (
    <figure className={className}>
      <div className="hm-sheet p-4 sm:p-8 text-amber-300">
        <DrawOnView>
          <Illustration label={alt} />
        </DrawOnView>
        <div className="mt-4 sm:mt-6 flex items-center justify-between gap-4 border-t border-amber-200/15 pt-3 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-amber-200/70">
          <span>{t.media.labels[slot]}</span>
          <span aria-hidden="true" className="font-mono tracking-normal text-amber-200/45">
            HM—{slot === 'kitchen' ? '01' : slot === 'wardrobe' ? '02' : slot === 'mediaWall' ? '03' : '04'}
          </span>
        </div>
      </div>
      {caption && <figcaption className="mt-3 text-xs text-white/50">{t.common.illustration}</figcaption>}
    </figure>
  );
}

/* ───────────── Material swatches (CSS gradients) ───────────── */

export type MaterialId = 'laminate' | 'lacquer' | 'veneer' | 'stone';

export function Swatch({ material, className = '' }: { material: MaterialId; className?: string }) {
  return <div aria-hidden="true" className={`hm-swatch hm-swatch-${material} ${className}`} />;
}
