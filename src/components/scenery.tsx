/**
 * The scenery, drawn on the server: the first portfolio's sunset and barbed
 * wire, rebuilt out of servers, pixels, circuits and code. Shapes come from a
 * seeded generator, so every build and both languages get the same picture.
 */
const random = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

type Layer = { className: string; y?: number };

/** The ground at night, which the nearest silhouettes share. */
export const GROUND = "#10202b";

const WIDTH = 1440;
const HEIGHT = 600;

type RacksProps = Layer & {
  seed: number;
  color: string;
  /** Colour of the status lights. Leave it out for a plain silhouette. */
  lights?: string;
  /** Height between the shortest and the tallest rack, out of 600. */
  amplitude?: number;
};

/** A range of server racks where the hills used to be. */
export const Racks = ({
  seed,
  color,
  lights,
  amplitude = 200,
  className,
  y,
}: RacksProps) => {
  const next = random(seed);
  const phase = next() * Math.PI * 2;
  const width = 60;
  let outline = `M0 ${HEIGHT}`;
  let slots = "";
  let leds = "";
  let top = 0;

  for (let x = 0, left = 0; x < WIDTH; x += width, left--) {
    if (left <= 0) {
      // A row of two to four cabinets shares the same height.
      left = 2 + Math.floor(next() * 3);
      const t = x / WIDTH;
      const wave =
        Math.sin(t * 7 + phase) * 0.6 + Math.sin(t * 15 + phase * 2) * 0.4;
      const level = (0.5 - wave / 2) * 0.7 + next() * 0.3;
      top = Math.round((level * amplitude) / 12) * 12;
    }
    outline += `V${top}H${x + width}`;

    if (lights) {
      // Each unit is a slot across the cabinet, with a status light or two.
      for (let row = top + 10; row < top + 250; row += 12) {
        slots += `M${x + 7} ${row}h46v5h-46z`;
        if (next() < 0.6) leds += `M${x + 45} ${row}h5v5h-5z`;
        if (next() < 0.25) leds += `M${x + 37} ${row}h5v5h-5z`;
      }
    }
  }

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMin slice"
      className={`scenery w-full ${className}`}
      data-y={y}
    >
      <path d={`${outline}V${HEIGHT}Z`} fill={color} />
      {lights && (
        <>
          <path d={slots} fill={GROUND} fillOpacity="0.13" />
          <path d={leds} fill={lights} />
        </>
      )}
    </svg>
  );
};

/** A disc on a pixel grid, whose pixels shrink towards the horizon. */
export const PixelDisc = ({
  className,
  color,
  y,
}: Layer & { color: string }) => {
  const cells = 25;
  const size = 10;
  let pixels = "";
  for (let row = 0; row < cells; row++) {
    for (let column = 0; column < cells; column++) {
      const center = (cells - 1) / 2;
      if (Math.hypot(row - center, column - center) > center + 0.3) continue;
      const side = size * (1 - 0.55 * (row / cells) ** 1.4) - 0.6;
      const inset = (size - side) / 2;
      pixels += `M${(column * size + inset).toFixed(1)} ${(row * size + inset).toFixed(1)}h${side.toFixed(1)}v${side.toFixed(1)}h-${side.toFixed(1)}z`;
    }
  }
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${cells * size} ${cells * size}`}
      className={`pointer-events-none absolute ${className}`}
      data-y={y}
    >
      <path d={pixels} fill={color} />
    </svg>
  );
};

/** A few lines of code drifting by like a cloud. */
export const CodeCloud = ({
  seed,
  className,
  color,
  y,
}: Layer & { seed: number; color: string }) => {
  const next = random(seed);
  const indents = [0, 1, 2, 2, 1, 0];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 150"
      className={`pointer-events-none absolute ${className}`}
      fill={color}
      data-y={y}
    >
      {indents.flatMap((indent, row) => {
        let x = indent * 44;
        const tokens = row === 5 ? 1 : 2 + Math.floor(next() * 3);
        return Array.from({ length: tokens }, (_, index) => {
          const width = row === 5 ? 28 : 34 + next() * 110;
          const start = x;
          x += width + 12;
          return (
            <rect
              key={`${row}-${index}`}
              x={start.toFixed(0)}
              y={row * 25}
              width={width.toFixed(0)}
              height="13"
              rx="6.5"
              opacity={[1, 0.65, 0.85, 0.5][index]}
            />
          );
        });
      })}
    </svg>
  );
};

/** Distant points of light, sized and spread by depth. */
export const Lights = ({
  seed,
  count,
  size,
  color,
  y,
}: {
  seed: number;
  count: number;
  size: number;
  color: string;
  y: number;
}) => {
  const next = random(seed);
  return (
    <svg
      aria-hidden="true"
      className="scenery -inset-y-1/4 h-[150%] w-full"
      fill={color}
      data-y={y}
    >
      {Array.from({ length: count }, (_, index) => (
        <circle
          key={index}
          cx={`${(next() * 100).toFixed(2)}%`}
          cy={`${(next() * 100).toFixed(2)}%`}
          r={(size * (0.5 + next() * 0.5)).toFixed(2)}
          opacity={(0.35 + next() * 0.65).toFixed(2)}
        />
      ))}
    </svg>
  );
};

/** Constellations as a network: each node links to its nearest neighbours. */
export const Network = ({
  seed,
  count,
  color,
  size,
  y,
}: {
  seed: number;
  count: number;
  color: string;
  size: number;
  y: number;
}) => {
  const next = random(seed);
  const nodes = Array.from({ length: count }, () => ({
    x: next() * 100,
    y: next() * 100,
  }));
  // The section is several times taller than wide, so vertical percentages
  // count for more when looking for neighbours.
  const distance = (a: (typeof nodes)[number], b: (typeof nodes)[number]) =>
    Math.hypot(a.x - b.x, (a.y - b.y) * 4);
  const links = nodes.flatMap((node, index) =>
    nodes
      .slice(index + 1)
      .sort((a, b) => distance(node, a) - distance(node, b))
      .slice(0, 2)
      .filter((other) => distance(node, other) < 34)
      .map((other) => [node, other]),
  );
  const at = (value: number) => `${value.toFixed(2)}%`;

  return (
    <svg
      aria-hidden="true"
      className="scenery -inset-y-1/4 h-[150%] w-full"
      data-y={y}
    >
      <g stroke={color} strokeOpacity="0.3">
        {links.map(([a, b], index) => (
          <line key={index} x1={at(a.x)} y1={at(a.y)} x2={at(b.x)} y2={at(b.y)} />
        ))}
      </g>
      <g fill={color}>
        {nodes.map((node, index) => (
          <circle key={index} cx={at(node.x)} cy={at(node.y)} r={size} />
        ))}
      </g>
    </svg>
  );
};

/** Circuit board traces: parallel buses with 45 degree bends, tiled. */
export const Circuit = ({
  seed,
  color,
  buses,
  y,
}: {
  seed: number;
  color: string;
  buses: number;
  y: number;
}) => {
  const next = random(seed);
  const tile = 1200;
  let traces = "";
  let pads = "";
  const pad = (x: number, top: number) => {
    pads += `M${x - 5} ${top}a5 5 0 1 0 10 0a5 5 0 1 0-10 0`;
  };

  for (let bus = 0; bus < buses; bus++) {
    const lines = 2 + Math.floor(next() * 4);
    const x = ((bus + next()) / buses) * 1300 + 40;
    const top = 40 + next() * 420;
    const straight = 90 + next() * 200;
    const shift = (60 + next() * 160) * (next() < 0.5 ? -1 : 1);
    const rest = 90 + next() * 220;
    for (let line = 0; line < lines; line++) {
      const left = Math.round(x + line * 16);
      // Bends are staggered so the lines keep their distance on the diagonal.
      const bend = top + straight + line * 7 * -Math.sign(shift);
      const start = Math.round(top + (line % 2) * 18);
      const end = Math.round(bend + Math.abs(shift) + rest - (line % 2) * 18);
      traces += `M${left} ${start + 5}V${bend.toFixed(0)}l${shift.toFixed(0)} ${Math.abs(shift).toFixed(0)}V${end - 5}`;
      pad(left, start);
      pad(Math.round(left + shift), end);
    }
  }

  const id = `circuit-${seed}`;
  return (
    <svg
      aria-hidden="true"
      className="scenery -inset-y-1/4 h-[150%] w-full"
      data-y={y}
    >
      <pattern id={id} width="1440" height={tile} patternUnits="userSpaceOnUse">
        <path d={traces + pads} fill="none" stroke={color} strokeWidth="2" />
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
};

/** One lit trace beside a job. Scrolling pushes the signal along it. */
export const Signal = ({ className }: { className: string }) => {
  const trace = "M150 12V190L60 280V420L190 550V788";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 800"
      preserveAspectRatio="xMidYMid meet"
      className={`pointer-events-none absolute ${className}`}
      fill="none"
      strokeLinejoin="round"
    >
      <path d={trace} stroke="#2b5468" strokeWidth="3" />
      <path
        d={trace}
        stroke="var(--color-sun)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="130 770"
        strokeDashoffset="-380"
        data-flow={0.9}
      />
      <g fill="var(--color-ground)" stroke="var(--color-sun)" strokeWidth="3">
        <circle cx="150" cy="10" r="8" />
        <circle cx="190" cy="790" r="8" />
      </g>
    </svg>
  );
};

const POSTS = [40, 330, 640, 930, 1240];
const sag = (height: number, t: number) => height + 32 * t * (1 - t);
const wire = (height: number) =>
  `M-250 ${height}` +
  [...POSTS, 1530]
    .map((post, index, all) => {
      const from = index === 0 ? -250 : all[index - 1];
      return `Q${(from + post) / 2} ${height + 16} ${post} ${height}`;
    })
    .join("");

/** What the barbs became, each drawn around its own centre. */
const BARBS = [
  "M5 -9L-5 0L5 9",
  "M5 -10L-5 10",
  "M-5 -9L5 0L-5 9",
  "M5 -11Q0 -11 0 -6V-3Q0 0 -4 0Q0 0 0 3V6Q0 11 5 11",
  "M-5 -11Q0 -11 0 -6V-3Q0 0 4 0Q0 0 0 3V6Q0 11 -5 11",
];

type WireProps = Layer & { strands?: number[]; posts?: boolean };

/** The first portfolio's barbed wire, with code for barbs. */
export const CodeWire = ({
  className,
  y,
  strands = [52, 104, 156],
  posts = true,
}: WireProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 1440 240"
    preserveAspectRatio="xMidYMax slice"
    className={`scenery w-full ${className}`}
    data-y={y}
  >
    {posts &&
      POSTS.map((post) => (
        <g key={post}>
          <rect x={post - 7} y="20" width="14" height="220" fill="currentColor" />
          <rect x={post - 3} y="28" width="6" height="6" fill="var(--color-sun)" />
        </g>
      ))}
    {strands.map((height, strand) => (
      <g key={height} stroke="currentColor" strokeWidth="2.5" fill="none">
        <path d={wire(height)} />
        {[-250, ...POSTS].flatMap((post, index) => {
          const span = (POSTS[index] ?? 1530) - post;
          return [0.18, 0.34, 0.5, 0.66, 0.82].map((t, barb) => (
            <path
              key={`${post}-${t}`}
              d={BARBS[(barb + strand * 2) % BARBS.length]}
              strokeWidth="3"
              strokeLinecap="round"
              transform={`translate(${(post + span * t).toFixed(0)} ${sag(height, t).toFixed(1)})`}
            />
          ));
        })}
      </g>
    ))}
  </svg>
);
