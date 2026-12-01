// Original ink-style illustrations drawn as SVG, so the site carries no third-party artwork.
// Every value comes from a fixed seed, so the static export renders the same on every build.

type ArtProps = { className?: string };

const INK = "var(--foreground)";
const PAPER = "#fbf8f2";
const SHADE = "#e1d6c4";
const SNOW_SHADOW = "#e6e9ea";
const NEEDLE_DARK = "#4f5d49";
const NEEDLE_LIGHT = "#7d8b70";
const BARK = "#5b4636";

/** Deterministic pseudo-random number in [0, 1) for a given seed. */
function rand(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const round = (n: number) => Number(n.toFixed(1));

const CRANE_CLUSTERS: Cluster[] = [
  { x: 34, y: 198, r: 22 },
  { x: 72, y: 214, r: 16 },
  { x: 168, y: 190, r: 24 },
  { x: 206, y: 178, r: 19 },
];

/** A red-crowned crane standing on a snowy pine branch. */
export function CraneOnPine({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 230 250" className={className} aria-hidden="true" focusable="false">
      <Snowfall width={230} height={250} seed={5} />
      {/* branch */}
      <path
        d="M8 214 C 60 204, 120 206, 170 196 S 214 182, 226 176"
        fill="none"
        stroke={BARK}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <g stroke={BARK} strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M24 210 Q 30 204 34 198" />
        <path d="M60 208 Q 66 212 72 214" />
        <path d="M156 198 Q 162 194 168 190" />
      </g>
      {/* legs */}
      <g stroke={INK} strokeWidth="1.7" strokeLinecap="round" fill="none">
        <path d="M100 150 L 97 176 L 99 206" />
        <path d="M110 150 L 114 176 L 112 205" />
        <path d="M92 207 L 106 207 M 105 206 L 118 204" strokeWidth="1.3" />
      </g>
      {/* drooping black tail feathers */}
      <path
        d="M74 122 C 58 128, 46 142, 40 160 C 52 152, 62 148, 70 146 C 62 154, 56 164, 56 176 C 68 162, 80 154, 94 148 Z"
        fill={INK}
      />
      {/* white body */}
      <path
        d="M64 128 C 70 100, 112 90, 136 102 C 150 110, 148 132, 128 143 C 108 155, 76 153, 64 128 Z"
        fill={PAPER}
        stroke={SHADE}
        strokeWidth="1.2"
      />
      <path d="M80 118 C 96 110, 116 108, 132 114" fill="none" stroke={SHADE} strokeWidth="1.2" />
      <path d="M84 128 C 98 122, 114 122, 128 126" fill="none" stroke={SHADE} strokeWidth="1" />
      {/* black neck with a white nape stripe */}
      <path d="M122 114 C 132 98, 126 76, 134 60 C 138 52, 142 47, 146 42 L 155 46 C 149 53, 145 61, 145 74 C 145 90, 146 104, 139 118 Z" fill={INK} />
      <path d="M150 52 C 143 62, 141 72, 141 84 C 141 96, 139 104, 134 110" fill="none" stroke={PAPER} strokeWidth="2.4" strokeLinecap="round" />
      {/* head, crown and bill */}
      <ellipse cx="150" cy="44" rx="8" ry="6" fill={INK} />
      <circle cx="148" cy="39" r="4" fill="var(--shu)" />
      <polygon points="156,42 190,50 156,48" fill="#8f9278" stroke={INK} strokeWidth="0.6" strokeLinejoin="round" />
      <Tufts clusters={CRANE_CLUSTERS} />
    </svg>
  );
}

type Cluster = { x: number; y: number; r: number };

/** A pine tuft: needles radiating from one point, fuller above than below. */
function Needles({ x, y, r }: Cluster) {
  const count = 46;
  const needles = Array.from({ length: count }, (_, i) => {
    const seed = x * 31 + y * 17 + i;
    const angle = ((i / count) * 360 + (rand(seed) - 0.5) * 14) * (Math.PI / 180);
    const below = Math.sin(angle) > 0.2;
    const len = r * (0.6 + 0.4 * rand(seed + 0.5)) * (below ? 0.55 : 1);
    return {
      x2: round(x + Math.cos(angle) * len),
      y2: round(y + Math.sin(angle) * len * 0.82),
      dark: i % 3 !== 0,
    };
  });
  return (
    <g strokeLinecap="round" strokeWidth="0.85">
      {needles.map((n, i) => (
        <line key={i} x1={x} y1={y} x2={n.x2} y2={n.y2} stroke={n.dark ? NEEDLE_DARK : NEEDLE_LIGHT} />
      ))}
    </g>
  );
}

/** A soft clump of snow resting on top of each tuft. */
function Snow({ clusters }: { clusters: Cluster[] }) {
  return (
    <g>
      {clusters.map((c) => {
        const top = c.y - c.r * 0.42;
        const blobs = [-0.42, -0.16, 0.12, 0.38].map((dx, i) => ({
          cx: round(c.x + dx * c.r),
          cy: round(top + Math.abs(dx) * c.r * 0.35 - rand(c.x + i) * 2),
          r: round(c.r * (0.2 + 0.1 * rand(c.y + i))),
        }));
        return (
          <g key={`snow-${c.x}-${c.y}`}>
            {blobs.map((b) => (
              <circle key={`s-${b.cx}`} cx={b.cx} cy={b.cy + 1.5} r={b.r} fill={SNOW_SHADOW} />
            ))}
            {blobs.map((b) => (
              <circle key={`w-${b.cx}`} cx={b.cx} cy={b.cy} r={b.r} fill="#ffffff" />
            ))}
          </g>
        );
      })}
    </g>
  );
}

/** Falling snow as a scatter of faint dots. */
function Snowfall({ width, height, seed }: { width: number; height: number; seed: number }) {
  const dots = Array.from({ length: 28 }, (_, i) => ({
    cx: round(rand(seed + i * 2) * width),
    cy: round(rand(seed + i * 2 + 1) * height),
    r: round(0.7 + rand(seed + i * 3) * 1.1),
  }));
  return (
    <g fill={SHADE}>
      {dots.map((d) => (
        <circle key={`${d.cx}-${d.cy}`} cx={d.cx} cy={d.cy} r={d.r} />
      ))}
    </g>
  );
}

function Tufts({ clusters }: { clusters: Cluster[] }) {
  return (
    <>
      {clusters.map((c) => (
        <Needles key={`${c.x}-${c.y}`} {...c} />
      ))}
      <Snow clusters={clusters} />
    </>
  );
}

const TAG_CLUSTERS: Cluster[] = [
  { x: 62, y: 70, r: 26 },
  { x: 112, y: 52, r: 32 },
  { x: 166, y: 60, r: 27 },
  { x: 214, y: 40, r: 22 },
  { x: 140, y: 92, r: 18 },
];

export function PineWithTanzaku({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 250 200" className={className} aria-hidden="true" focusable="false">
      <Snowfall width={250} height={200} seed={11} />
      <path
        d="M6 118 C 40 108, 70 84, 112 70 S 186 64, 244 40"
        fill="none"
        stroke={BARK}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <g stroke={BARK} strokeWidth="2.2" strokeLinecap="round" fill="none">
        <path d="M44 100 Q 54 84 62 70" />
        <path d="M100 74 Q 106 62 112 52" />
        <path d="M150 66 Q 160 62 166 60" />
        <path d="M128 72 Q 134 84 140 92" />
      </g>
      <Tufts clusters={TAG_CLUSTERS} />
      <line x1="140" y1="98" x2="140" y2="118" stroke={INK} strokeWidth="0.7" />
      <rect x="132" y="118" width="16" height="64" fill="var(--shu)" />
    </svg>
  );
}

const BRANCH_CLUSTERS: Cluster[] = [
  { x: 52, y: 82, r: 26 },
  { x: 104, y: 64, r: 32 },
  { x: 158, y: 60, r: 28 },
  { x: 212, y: 48, r: 25 },
  { x: 132, y: 96, r: 18 },
];

export function PineBranch({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 260 150" className={className} aria-hidden="true" focusable="false">
      <Snowfall width={260} height={150} seed={23} />
      <path
        d="M8 104 C 56 94, 104 76, 156 70 S 222 60, 252 54"
        fill="none"
        stroke={BARK}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <g stroke={BARK} strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M38 98 Q 46 90 52 82" />
        <path d="M92 80 Q 98 72 104 64" />
        <path d="M148 70 Q 154 64 158 60" />
        <path d="M122 76 Q 128 88 132 96" />
      </g>
      <Tufts clusters={BRANCH_CLUSTERS} />
    </svg>
  );
}

const TREE_CLUSTERS: Cluster[] = [
  { x: 100, y: 36, r: 25 },
  { x: 142, y: 70, r: 27 },
  { x: 62, y: 88, r: 28 },
  { x: 150, y: 114, r: 25 },
  { x: 56, y: 134, r: 24 },
  { x: 104, y: 64, r: 18 },
];

export function PineTree({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 220" className={className} aria-hidden="true" focusable="false">
      <Snowfall width={200} height={220} seed={37} />
      <path
        d="M104 214 C 94 190, 114 168, 100 148 S 92 106, 104 84 S 98 56, 100 40"
        fill="none"
        stroke={BARK}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <g stroke={BARK} strokeWidth="2.4" strokeLinecap="round" fill="none">
        <path d="M103 92 Q 124 82 142 70" />
        <path d="M100 112 Q 80 102 62 88" />
        <path d="M101 142 Q 128 130 150 114" />
        <path d="M100 158 Q 76 150 56 134" />
      </g>
      <Tufts clusters={TREE_CLUSTERS} />
    </svg>
  );
}

// A vermilion name seal, the way a hanko stamps a signature at the end of a letter.
export function Hanko({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      <defs>
        <filter id="hanko-ink">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="3" />
        </filter>
      </defs>
      <g transform="rotate(-4 60 60)" filter="url(#hanko-ink)">
        <rect x="14" y="14" width="92" height="92" rx="6" fill="var(--shu)" />
        <rect x="22" y="22" width="76" height="76" rx="3" fill="none" stroke="#f6ece4" strokeWidth="2.5" />
        <text
          x="60"
          y="72"
          textAnchor="middle"
          fill="#f6ece4"
          fontFamily="var(--font-gothic), sans-serif"
          fontWeight="900"
          fontSize="34"
          letterSpacing="2"
        >
          SS
        </text>
      </g>
    </svg>
  );
}
