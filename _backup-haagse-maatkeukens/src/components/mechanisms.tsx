import type { SVGProps } from 'react';

/* ════════════════════════════════════════════════════════════════════
 * Schematic line diagrams of kitchen mechanisms (brass hairlines).
 * One per archetype; the catalogue in src/content/solutions.ts points
 * at them by id. Drawn in code — these are diagrams, not photos.
 * Arrows are marked data-nodraw so they fade in instead of being drawn.
 * ════════════════════════════════════════════════════════════════════ */

const base: SVGProps<SVGSVGElement> = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 320 220',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.25,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  role: 'img',
  className: 'block w-full h-auto',
};

const FAINT = 'rgba(216,195,155,0.05)';
const SOFT = { opacity: 0.5 };
const GHOST = { opacity: 0.28 };

/** Motion arrow. Fades in after the drawing finishes. */
function Arrow({ d }: { d: string }) {
  return (
    <g data-nodraw style={{ opacity: 0.85 }} strokeWidth={1.1}>
      <path d={d} markerEnd="url(#hm-arrow)" />
    </g>
  );
}

function Defs() {
  return (
    <defs>
      <marker id="hm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M0 1.5 L9 5 L0 8.5 z" fill="currentColor" stroke="none" />
      </marker>
    </defs>
  );
}

/** Cabinet carcase outline used by most diagrams. */
function Carcase({ x = 40, y = 26, w = 150, h = 168 }: { x?: number; y?: number; w?: number; h?: number }) {
  return <rect x={x} y={y} width={w} height={h} fill={FAINT} />;
}

/** Dimension line with end ticks (horizontal or vertical). */
function Dim({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const horizontal = y1 === y2;
  return (
    <g style={{ opacity: 0.5 }} strokeWidth={1}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      {horizontal ? (
        <>
          <line x1={x1} y1={y1 - 5} x2={x1} y2={y1 + 5} />
          <line x1={x2} y1={y2 - 5} x2={x2} y2={y2 + 5} />
        </>
      ) : (
        <>
          <line x1={x1 - 5} y1={y1} x2={x1 + 5} y2={y1} />
          <line x1={x2 - 5} y1={y2} x2={x2 + 5} y2={y2} />
        </>
      )}
    </g>
  );
}

type D = { label: string };

/* 01 — blind corner pull-out, seen from above: baskets swing out of the dead corner */
export function CornerSwing({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      {/* L-shaped run of base units, plan view */}
      <path d="M26 30 H 150 V 96 H 294 V 190 H 26 Z" fill={FAINT} />
      <line x1={150} y1={30} x2={150} y2={96} style={GHOST} />
      {/* the door opening on the front of the corner cabinet */}
      <line x1={26} y1={190} x2={26} y2={30} style={SOFT} />
      <line x1={150} y1={96} x2={294} y2={96} style={SOFT} />
      {/* front of the corner cabinet (the opening) */}
      <line x1={150} y1={190} x2={150} y2={96} style={GHOST} />
      {/* rear basket still inside the dead corner */}
      <rect x={44} y={48} width={82} height={38} style={GHOST} />
      {/* basket swung out through the opening */}
      <rect x={176} y={120} width={94} height={44} />
      <line x1={176} y1={142} x2={270} y2={142} style={SOFT} />
      <line x1={208} y1={120} x2={208} y2={164} style={SOFT} />
      <line x1={238} y1={120} x2={238} y2={164} style={SOFT} />
      {/* second basket mid-travel */}
      <rect x={60} y={120} width={78} height={40} style={SOFT} />
      <Arrow d="M126 66 C 160 70, 168 96, 172 116" />
      <Arrow d="M142 140 H 170" />
    </svg>
  );
}

/* 02 — corner carousel: kidney-shaped shelves swing out of the corner */
export function CornerCarousel({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <path d="M26 190 V30 H146" style={SOFT} />
      <path d="M26 190 H186" style={SOFT} />
      <path d="M44 96 a54 54 0 0 1 54 -54 v54 z" fill={FAINT} />
      <path d="M44 96 a54 54 0 0 0 54 54 v-54 z" fill={FAINT} />
      <circle cx={98} cy={96} r={5} />
      <path d="M196 70 a46 46 0 0 1 46 -46 v46 z" fill={FAINT} style={SOFT} />
      <path d="M208 160 a46 46 0 0 1 46 -46 v46 z" fill={FAINT} />
      <circle cx={254} cy={160} r={4} />
      <Arrow d="M150 96 C 176 92, 184 82, 194 72" />
      <Arrow d="M140 130 C 168 142, 186 152, 204 158" />
    </svg>
  );
}

/* 03 — tall larder pull-out (cargo / apothekerskast) */
export function TallLarder({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <Carcase x={30} y={16} w={104} h={188} />
      <line x1={30} y1={204} x2={134} y2={204} style={SOFT} />
      <rect x={186} y={16} width={64} height={188} fill={FAINT} />
      <line x1={186} y1={48} x2={250} y2={48} />
      <line x1={186} y1={84} x2={250} y2={84} />
      <line x1={186} y1={120} x2={250} y2={120} />
      <line x1={186} y1={156} x2={250} y2={156} />
      <line x1={254} y1={16} x2={254} y2={204} />
      <line x1={254} y1={100} x2={266} y2={100} style={SOFT} />
      <Arrow d="M142 110 H 180" />
    </svg>
  );
}

/* 04 — wall unit pull-down basket: the rack comes down and forward */
export function PullDownWall({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <Carcase x={40} y={16} w={180} h={96} />
      <line x1={40} y1={112} x2={220} y2={112} style={SOFT} />
      {/* basket in its stowed position */}
      <g style={GHOST}>
        <rect x={58} y={36} width={144} height={28} />
        <line x1={58} y1={50} x2={202} y2={50} />
        {[86, 114, 142, 170].map((x) => (
          <line key={x} x1={x} y1={36} x2={x} y2={64} />
        ))}
      </g>
      {/* basket lowered and brought forward */}
      <rect x={128} y={140} width={150} height={32} />
      <line x1={128} y1={156} x2={278} y2={156} style={SOFT} />
      {[158, 188, 218, 248].map((x) => (
        <line key={x} x1={x} y1={140} x2={x} y2={172} style={SOFT} />
      ))}
      {/* the lift arms */}
      <path d="M62 102 C 86 128, 104 138, 126 142" style={SOFT} />
      <path d="M196 102 C 230 118, 252 130, 276 140" style={SOFT} />
      {/* worktop line for scale */}
      <line x1={26} y1={200} x2={294} y2={200} style={SOFT} />
      <Arrow d="M150 78 C 150 112, 160 126, 176 136" />
    </svg>
  );
}

/* 05 — lift-up flap (one-piece, stays up) */
export function LiftUp({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <Carcase x={56} y={78} w={208} h={92} />
      <line x1={56} y1={124} x2={264} y2={124} style={GHOST} />
      <rect x={56} y={78} width={208} height={16} style={SOFT} />
      <path d="M56 78 L 86 24 L 294 24 L 264 78" fill={FAINT} />
      <line x1={86} y1={24} x2={56} y2={78} />
      <line x1={294} y1={24} x2={264} y2={78} />
      <circle cx={60} cy={80} r={3} />
      <line x1={30} y1={190} x2={290} y2={190} style={SOFT} />
      <Arrow d="M150 78 C 150 56, 156 44, 166 34" />
    </svg>
  );
}

/* 06 — bi-fold flap (folds in two) */
export function BiFold({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <Carcase x={56} y={86} w={208} h={84} />
      <rect x={56} y={86} width={208} height={14} style={SOFT} />
      <path d="M56 86 L 92 44" fill="none" />
      <path d="M92 44 L 196 44" />
      <path d="M196 44 L 232 86" style={GHOST} />
      <path d="M92 44 L 96 20 L 200 20 L 196 44" fill={FAINT} />
      <circle cx={60} cy={88} r={3} />
      <circle cx={94} cy={44} r={3} />
      <line x1={30} y1={190} x2={290} y2={190} style={SOFT} />
      <Arrow d="M150 86 C 150 66, 152 56, 156 46" />
    </svg>
  );
}

/* 07 — drawer stack, middle drawer open */
export function DrawerStack({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <Carcase x={34} y={30} w={140} h={160} />
      <line x1={34} y1={82} x2={174} y2={82} />
      <line x1={34} y1={136} x2={174} y2={136} />
      <line x1={88} y1={56} x2={120} y2={56} style={SOFT} />
      <line x1={88} y1={164} x2={120} y2={164} style={SOFT} />
      <path d="M198 86 H 286 V 132 H 198" fill={FAINT} />
      <line x1={198} y1={86} x2={198} y2={132} style={GHOST} />
      <line x1={286} y1={86} x2={286} y2={132} />
      <line x1={212} y1={98} x2={212} y2={132} style={SOFT} />
      <line x1={240} y1={98} x2={240} y2={132} style={SOFT} />
      <line x1={268} y1={98} x2={268} y2={132} style={SOFT} />
      <line x1={30} y1={196} x2={290} y2={196} style={SOFT} />
      <Arrow d="M178 109 H 194" />
    </svg>
  );
}

/* 08 — inner drawer behind a front (drawer in drawer) */
export function InnerDrawer({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <Carcase x={34} y={44} w={150} h={132} />
      <line x1={34} y1={110} x2={184} y2={110} style={GHOST} />
      <path d="M206 58 H 290 V 104 H 206" fill={FAINT} />
      <line x1={290} y1={58} x2={290} y2={104} />
      <path d="M218 68 H 278 V 94 H 218" style={SOFT} />
      <line x1={232} y1={68} x2={232} y2={94} style={SOFT} />
      <line x1={252} y1={68} x2={252} y2={94} style={SOFT} />
      <path d="M206 120 H 290 V 166 H 206" fill={FAINT} style={GHOST} />
      <line x1={30} y1={190} x2={290} y2={190} style={SOFT} />
      <Arrow d="M188 82 H 202" />
    </svg>
  );
}

/* 09 — plinth (toe-kick) drawer */
export function PlinthDrawer({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <Carcase x={34} y={26} w={250} h={124} />
      <line x1={34} y1={76} x2={284} y2={76} style={GHOST} />
      <line x1={140} y1={26} x2={140} y2={150} style={GHOST} />
      <rect x={34} y={150} width={250} height={26} style={SOFT} />
      <path d="M96 150 H 230 V 176 H 96" />
      <path d="M118 182 H 252 V 206 H 118 Z" fill={FAINT} />
      <line x1={140} y1={182} x2={140} y2={206} style={SOFT} />
      <line x1={180} y1={182} x2={180} y2={206} style={SOFT} />
      <line x1={220} y1={182} x2={220} y2={206} style={SOFT} />
      <Arrow d="M163 160 L 180 178" />
    </svg>
  );
}

/* 10 — pocket doors: fronts slide back into the sides, kitchen opens up */
export function PocketDoor({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <Carcase x={34} y={24} w={252} h={168} />
      <line x1={34} y1={24} x2={286} y2={24} />
      <rect x={46} y={38} width={26} height={140} style={SOFT} />
      <rect x={248} y={38} width={26} height={140} style={SOFT} />
      <line x1={80} y1={92} x2={240} y2={92} />
      <line x1={80} y1={140} x2={240} y2={140} />
      <rect x={94} y={58} width={34} height={26} style={GHOST} />
      <rect x={140} y={58} width={34} height={26} style={GHOST} />
      <rect x={94} y={106} width={60} height={26} style={GHOST} />
      <circle cx={214} cy={116} r={13} style={GHOST} />
      <path d="M214 103 v-9" style={GHOST} />
      <Arrow d="M110 200 H 60" />
      <Arrow d="M210 200 H 260" />
    </svg>
  );
}

/* 11 — tambour / roller shutter appliance garage */
export function Tambour({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <Carcase x={46} y={26} w={228} h={150} />
      <line x1={46} y1={176} x2={274} y2={176} style={SOFT} />
      {[38, 48, 58, 68].map((y) => (
        <line key={y} x1={58} y1={y} x2={262} y2={y} style={SOFT} />
      ))}
      <line x1={58} y1={78} x2={262} y2={78} />
      <rect x={82} y={100} width={76} height={54} style={GHOST} />
      <line x1={94} y1={116} x2={146} y2={116} style={GHOST} />
      <rect x={180} y={116} width={56} height={38} style={GHOST} />
      <circle cx={208} cy={135} r={9} style={GHOST} />
      <line x1={30} y1={196} x2={290} y2={196} style={SOFT} />
      <Arrow d="M160 92 V 44" />
    </svg>
  );
}

/* 12 — waste separation on a pull-out */
export function WasteSorting({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <Carcase x={30} y={34} w={120} h={156} />
      <line x1={30} y1={54} x2={150} y2={54} style={SOFT} />
      <path d="M176 60 H 292 V 186 H 176" fill={FAINT} />
      <line x1={292} y1={60} x2={292} y2={186} />
      <path d="M190 78 H 228 V 172 H 190 Z" />
      <path d="M240 78 H 278 V 172 H 240 Z" />
      <line x1={186} y1={78} x2={232} y2={78} />
      <line x1={236} y1={78} x2={282} y2={78} />
      <line x1={190} y1={96} x2={228} y2={96} style={SOFT} />
      <line x1={240} y1={96} x2={278} y2={96} style={SOFT} />
      <line x1={30} y1={198} x2={290} y2={198} style={SOFT} />
      <Arrow d="M154 122 H 172" />
    </svg>
  );
}

/* 13 — pop-up socket in the worktop */
export function PopUpSocket({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <rect x={30} y={120} width={260} height={12} fill="rgba(216,195,155,0.12)" />
      <line x1={46} y1={132} x2={46} y2={198} style={SOFT} />
      <line x1={274} y1={132} x2={274} y2={198} style={SOFT} />
      <line x1={30} y1={198} x2={290} y2={198} style={SOFT} />
      <rect x={134} y={52} width={52} height={68} fill={FAINT} />
      <line x1={134} y1={68} x2={186} y2={68} style={SOFT} />
      <circle cx={148} cy={92} r={4} />
      <circle cx={162} cy={92} r={4} />
      <circle cx={176} cy={92} r={4} />
      <line x1={120} y1={120} x2={200} y2={120} />
      <rect x={140} y={136} width={40} height={54} style={GHOST} />
      <Arrow d="M160 44 V 20" />
    </svg>
  );
}

/* 14 — handleless front: recessed profile between worktop and drawer */
export function Handleless({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <rect x={34} y={34} width={252} height={14} fill="rgba(216,195,155,0.12)" />
      <path d="M34 48 H 286 V 70 H 214 L 214 58 H 34 Z" fill={FAINT} />
      <path d="M34 82 H 286 V 136 H 34 Z" fill={FAINT} />
      <path d="M34 148 H 286 V 200 H 34 Z" fill={FAINT} />
      <path d="M214 58 H 286" style={SOFT} />
      <path d="M34 70 H 214" style={SOFT} />
      <line x1={34} y1={140} x2={286} y2={140} style={GHOST} />
      <path d="M252 96 h 26" style={SOFT} />
      <path d="M252 162 h 26" style={SOFT} />
      <Arrow d="M150 92 C 128 92, 120 84, 116 74" />
    </svg>
  );
}

/* 15 — drawer organiser, seen from above */
export function Organiser({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <rect x={34} y={30} width={252} height={160} fill={FAINT} />
      <rect x={48} y={44} width={224} height={132} />
      <line x1={48} y1={88} x2={272} y2={88} />
      <line x1={48} y1={132} x2={272} y2={132} />
      <line x1={120} y1={44} x2={120} y2={88} />
      <line x1={196} y1={44} x2={196} y2={88} />
      <line x1={160} y1={132} x2={160} y2={176} />
      {[60, 72, 84, 96, 108].map((x) => (
        <line key={x} x1={x} y1={52} x2={x} y2={80} style={SOFT} />
      ))}
      <line x1={132} y1={66} x2={184} y2={66} style={SOFT} />
      <line x1={132} y1={54} x2={184} y2={54} style={SOFT} />
      <line x1={132} y1={78} x2={184} y2={78} style={SOFT} />
      <circle cx={234} cy={66} r={15} style={SOFT} />
      <line x1={64} y1={98} x2={64} y2={122} style={SOFT} />
      <line x1={84} y1={98} x2={84} y2={122} style={SOFT} />
      <line x1={104} y1={98} x2={104} y2={122} style={SOFT} />
    </svg>
  );
}

/* 16 — sink cabinet: pull-out shaped around the trap */
export function SinkCabinet({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <rect x={34} y={30} width={252} height={14} fill="rgba(216,195,155,0.12)" />
      <path d="M96 44 h 128 v 34 h -128 z" style={SOFT} />
      <path d="M160 30 v -14" />
      <path d="M160 78 v 22 h -18 v 76" style={SOFT} />
      <rect x={34} y={44} width={252} height={148} fill={FAINT} />
      <line x1={34} y1={192} x2={286} y2={192} style={SOFT} />
      <path d="M52 120 H 128 V 178 H 52 Z" />
      <line x1={52} y1={138} x2={128} y2={138} style={SOFT} />
      <path d="M186 120 H 268 V 178 H 186 Z" />
      <line x1={186} y1={138} x2={268} y2={138} style={SOFT} />
      <line x1={186} y1={158} x2={268} y2={158} style={SOFT} />
    </svg>
  );
}

/* 17 — narrow bottle / spice pull-out (150–300 mm) */
export function NarrowPullout({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <Carcase x={34} y={24} w={48} h={172} />
      <Carcase x={96} y={24} w={128} h={172} />
      <line x1={96} y1={92} x2={224} y2={92} style={GHOST} />
      <line x1={96} y1={144} x2={224} y2={144} style={GHOST} />
      <path d="M238 40 H 286 V 192 H 238" fill={FAINT} />
      <line x1={286} y1={40} x2={286} y2={192} />
      <line x1={238} y1={84} x2={286} y2={84} style={SOFT} />
      <line x1={238} y1={128} x2={286} y2={128} style={SOFT} />
      {[250, 262, 274].map((x) => (
        <g key={x} style={SOFT}>
          <rect x={x - 4} y={54} width={8} height={24} />
          <line x1={x} y1={54} x2={x} y2={48} />
        </g>
      ))}
      <Arrow d="M86 110 H 60" />
      <Arrow d="M196 116 H 232" />
    </svg>
  );
}

/* 18 — corner drawers (diagonal front) */
export function CornerDrawer({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <path d="M26 30 H 150 V 96 H 294 V 190 H 26 Z" fill={FAINT} />
      <line x1={150} y1={30} x2={150} y2={96} style={GHOST} />
      {/* diagonal front across the corner */}
      <line x1={150} y1={190} x2={294} y2={96} style={SOFT} />
      {/* drawer pulled out along the diagonal */}
      <path d="M176 150 L 254 98 L 290 134 L 212 186 Z" />
      <path d="M190 152 L 252 112" style={SOFT} />
      <path d="M204 166 L 266 126" style={SOFT} />
      <Arrow d="M150 124 L 190 150" />
    </svg>
  );
}

/* 19 — integrated lighting: under wall units, inside drawers, in the plinth */
export function Lighting({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <Carcase x={40} y={18} w={240} h={70} />
      <line x1={40} y1={88} x2={280} y2={88} />
      <g data-nodraw style={{ opacity: 0.8 }}>
        {[70, 110, 150, 190, 230, 260].map((x) => (
          <path key={x} d={`M${x} 92 L ${x - 10} 124`} strokeWidth={1} />
        ))}
      </g>
      <rect x={40} y={132} width={240} height={12} fill="rgba(216,195,155,0.12)" />
      <Carcase x={40} y={144} w={240} h={48} />
      <path d="M58 158 H 150 V 186 H 58" style={SOFT} />
      <line x1={58} y1={160} x2={150} y2={160} />
      <rect x={40} y={192} width={240} height={12} style={SOFT} />
      <line x1={52} y1={198} x2={268} y2={198} />
      <Arrow d="M214 158 H 268" />
    </svg>
  );
}

/* 20 — aluminium-framed glass front */
export function GlassFront({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <Carcase x={46} y={22} w={228} h={160} />
      <rect x={58} y={34} width={100} height={136} />
      <rect x={66} y={42} width={84} height={120} style={SOFT} />
      <rect x={162} y={34} width={100} height={136} />
      <rect x={170} y={42} width={84} height={120} style={SOFT} />
      <line x1={66} y1={86} x2={150} y2={86} style={GHOST} />
      <line x1={170} y1={86} x2={254} y2={86} style={GHOST} />
      <line x1={88} y1={60} x2={128} y2={60} style={GHOST} />
      <circle cx={200} cy={62} r={10} style={GHOST} />
      <rect x={200} y={108} width={24} height={34} style={GHOST} />
      <line x1={30} y1={196} x2={290} y2={196} style={SOFT} />
    </svg>
  );
}

/* 21 — hidden pull-out table / extending worktop */
export function PullOutTable({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <rect x={34} y={58} width={160} height={12} fill="rgba(216,195,155,0.12)" />
      <Carcase x={40} y={70} w={148} h={116} />
      <line x1={40} y1={118} x2={188} y2={118} style={GHOST} />
      <rect x={176} y={74} width={116} height={10} />
      <line x1={282} y1={84} x2={282} y2={186} style={SOFT} />
      <line x1={196} y1={84} x2={196} y2={186} style={SOFT} />
      <line x1={34} y1={186} x2={294} y2={186} style={SOFT} />
      <Arrow d="M200 64 H 276" />
    </svg>
  );
}

/* 22 — downdraft extraction at the hob */
export function Downdraft({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <rect x={30} y={96} width={260} height={12} fill="rgba(216,195,155,0.12)" />
      <line x1={66} y1={92} x2={132} y2={92} />
      <line x1={188} y1={92} x2={254} y2={92} />
      <rect x={146} y={86} width={28} height={22} />
      <g data-nodraw style={{ opacity: 0.75 }}>
        <path d="M108 64 C 112 78, 126 82, 142 90" strokeWidth={1} />
        <path d="M212 64 C 208 78, 194 82, 178 90" strokeWidth={1} />
      </g>
      <path d="M146 108 V 150 H 232 V 184" style={SOFT} />
      <path d="M174 108 V 136 H 254 V 184" style={SOFT} />
      <line x1={46} y1={108} x2={46} y2={184} style={SOFT} />
      <line x1={30} y1={190} x2={290} y2={190} style={SOFT} />
      <Arrow d="M160 70 V 84" />
    </svg>
  );
}

/* 23 — height-adjustable worktop / wall unit */
export function AdjustableHeight({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <rect x={46} y={70} width={200} height={12} fill="rgba(216,195,155,0.12)" />
      <Carcase x={52} y={82} w={188} h={74} />
      <line x1={52} y1={118} x2={240} y2={118} style={GHOST} />
      <rect x={46} y={140} width={200} height={12} style={GHOST} />
      <line x1={70} y1={156} x2={70} y2={192} style={SOFT} />
      <line x1={222} y1={156} x2={222} y2={192} style={SOFT} />
      <line x1={34} y1={192} x2={262} y2={192} style={SOFT} />
      <Dim x1={272} y1={76} x2={272} y2={146} />
      <Arrow d="M146 64 V 40" />
      <Arrow d="M146 158 V 180" />
    </svg>
  );
}

/* 24 — wireless charging in the worktop */
export function WirelessCharging({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <rect x={30} y={120} width={260} height={14} fill="rgba(216,195,155,0.12)" />
      <line x1={30} y1={190} x2={290} y2={190} style={SOFT} />
      <circle cx={160} cy={127} r={26} style={SOFT} />
      <circle cx={160} cy={127} r={16} style={GHOST} />
      <rect x={136} y={46} width={48} height={74} />
      <line x1={136} y1={60} x2={184} y2={60} style={SOFT} />
      <line x1={152} y1={112} x2={168} y2={112} style={SOFT} />
      <g data-nodraw style={{ opacity: 0.8 }}>
        <path d="M196 108 a 42 42 0 0 1 0 38" strokeWidth={1} />
        <path d="M210 98 a 58 58 0 0 1 0 58" strokeWidth={1} />
        <path d="M124 108 a 42 42 0 0 0 0 38" strokeWidth={1} />
        <path d="M110 98 a 58 58 0 0 0 0 58" strokeWidth={1} />
      </g>
      <Arrow d="M160 36 V 20" />
    </svg>
  );
}

/* 25 — ultra-thin worktop in sintered stone */
export function SlimWorktop({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <rect x={28} y={70} width={264} height={6} fill="rgba(216,195,155,0.18)" />
      <Dim x1={300} y1={70} x2={300} y2={76} />
      <Carcase x={38} y={76} w={244} h={104} />
      <line x1={160} y1={76} x2={160} y2={180} style={GHOST} />
      <line x1={38} y1={122} x2={282} y2={122} style={GHOST} />
      <rect x={44} y={180} width={232} height={14} style={SOFT} />
      <path d="M96 70 V 46 H 224 V 70" style={GHOST} />
      <line x1={110} y1={58} x2={210} y2={58} style={GHOST} />
      <line x1={22} y1={200} x2={298} y2={200} style={SOFT} />
    </svg>
  );
}

/* 26 — vacuum inlet in the plinth */
export function PlinthVacuum({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <Carcase x={34} y={28} w={252} h={126} />
      <line x1={34} y1={82} x2={286} y2={82} style={GHOST} />
      <line x1={160} y1={28} x2={160} y2={154} style={GHOST} />
      <rect x={34} y={154} width={252} height={28} style={SOFT} />
      <rect x={96} y={160} width={60} height={16} />
      <line x1={106} y1={168} x2={146} y2={168} style={SOFT} />
      <g data-nodraw style={{ opacity: 0.8 }}>
        <path d="M170 176 C 196 182, 220 184, 246 182" strokeWidth={1} />
        <path d="M172 186 C 200 192, 224 193, 250 190" strokeWidth={1} />
      </g>
      <line x1={28} y1={196} x2={292} y2={196} style={SOFT} />
      <Arrow d="M186 168 H 134" />
    </svg>
  );
}

/* 27 — induction hob built invisibly under the worktop */
export function InvisibleHob({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <rect x={28} y={88} width={264} height={14} fill="rgba(216,195,155,0.14)" />
      {/* the heating zones sit under the stone: dashed outlines only */}
      <g style={GHOST}>
        <circle cx={108} cy={95} r={26} />
        <circle cx={196} cy={95} r={26} />
      </g>
      {/* two small marks printed on the surface */}
      <circle cx={108} cy={95} r={3} />
      <circle cx={196} cy={95} r={3} />
      {/* pan standing on the bare worktop */}
      <path d="M150 88 V 60 H 230 V 88" style={SOFT} />
      <line x1={230} y1={70} x2={254} y2={66} style={SOFT} />
      <Carcase x={38} y={102} w={244} h={84} />
      <line x1={160} y1={102} x2={160} y2={186} style={GHOST} />
      <rect x={44} y={186} width={232} height={14} style={SOFT} />
      <Dim x1={300} y1={88} x2={300} y2={102} />
      <line x1={22} y1={204} x2={298} y2={204} style={SOFT} />
    </svg>
  );
}

/* 28 — appliance behind a matching cabinet front */
export function IntegratedAppliance({ label }: D) {
  return (
    <svg {...base} aria-label={label}>
      <Defs />
      <Carcase x={40} y={16} w={110} h={188} />
      <line x1={40} y1={92} x2={150} y2={92} style={GHOST} />
      <line x1={95} y1={100} x2={95} y2={120} style={SOFT} />
      {/* the door swung open, with the appliance visible behind it */}
      <path d="M166 24 L 206 44 V 196 L 166 176 Z" fill={FAINT} />
      <rect x={216} y={32} width={70} height={168} style={SOFT} />
      <line x1={216} y1={96} x2={286} y2={96} style={SOFT} />
      <rect x={228} y={48} width={46} height={34} style={GHOST} />
      <rect x={228} y={112} width={46} height={44} style={GHOST} />
      {/* heavy-duty hinge */}
      <circle cx={214} cy={44} r={4} />
      <circle cx={214} cy={186} r={4} />
      <Arrow d="M154 110 C 170 104, 180 96, 192 88" />
    </svg>
  );
}

export type DiagramId =
  | 'cornerSwing' | 'cornerCarousel' | 'tallLarder' | 'pullDownWall'
  | 'liftUp' | 'biFold' | 'drawerStack' | 'innerDrawer'
  | 'plinthDrawer' | 'pocketDoor' | 'tambour' | 'wasteSorting'
  | 'popUpSocket' | 'handleless' | 'organiser' | 'sinkCabinet'
  | 'narrowPullout' | 'cornerDrawer' | 'lighting' | 'glassFront' | 'pullOutTable'
  | 'downdraft' | 'adjustableHeight' | 'wirelessCharging' | 'slimWorktop' | 'plinthVacuum'
  | 'invisibleHob' | 'integratedAppliance';

export const DIAGRAMS: Record<DiagramId, (p: D) => React.JSX.Element> = {
  cornerSwing: CornerSwing,
  cornerCarousel: CornerCarousel,
  tallLarder: TallLarder,
  pullDownWall: PullDownWall,
  liftUp: LiftUp,
  biFold: BiFold,
  drawerStack: DrawerStack,
  innerDrawer: InnerDrawer,
  plinthDrawer: PlinthDrawer,
  pocketDoor: PocketDoor,
  tambour: Tambour,
  wasteSorting: WasteSorting,
  popUpSocket: PopUpSocket,
  handleless: Handleless,
  organiser: Organiser,
  sinkCabinet: SinkCabinet,
  narrowPullout: NarrowPullout,
  cornerDrawer: CornerDrawer,
  lighting: Lighting,
  glassFront: GlassFront,
  pullOutTable: PullOutTable,
  downdraft: Downdraft,
  adjustableHeight: AdjustableHeight,
  wirelessCharging: WirelessCharging,
  slimWorktop: SlimWorktop,
  plinthVacuum: PlinthVacuum,
  invisibleHob: InvisibleHob,
  integratedAppliance: IntegratedAppliance,
};
