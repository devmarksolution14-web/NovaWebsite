/**
 * Studio-style product renders: a single piece, front elevation, centred on a
 * soft backdrop with a floor shadow. Stand-ins until Nova Decor's own product
 * photography is ready (set `image` on a product to use a photo instead).
 *
 * Pure SVG with no gradient/filter ids, so any number can render on one page.
 * Canvas: 600 × 390, floor line at y = 300.
 */

const F = 300;

const C = {
  oak: "#D8B47F",
  oakMid: "#C69C64",
  oakDark: "#A77C47",
  sand: "#D6C7AA",
  sandDark: "#BFAE8C",
  sage: "#A6BCAF",
  sageDark: "#8EA597",
  grey: "#B9BDBA",
  greyDark: "#A1A6A3",
  cream: "#F1EEE7",
  creamDark: "#DCD6CA",
  glass: "#DCE7E9",
  glassDark: "#C5D5D8",
  metal: "#5E6462",
  teal: "#117577",
  leaf: "#8FAE9E",
  leafDark: "#6F917F",
};

type N = number;

function Shadow({ cx = 300, w }: { cx?: N; w: N }) {
  return (
    <g fill="#0B3F40">
      <ellipse cx={cx} cy={F + 1} rx={w / 2 + 34} ry={11} opacity={0.035} />
      <ellipse cx={cx} cy={F} rx={w / 2 + 12} ry={6.5} opacity={0.05} />
      <ellipse cx={cx} cy={F} rx={Math.max(10, w / 2 - 8)} ry={3.2} opacity={0.08} />
    </g>
  );
}

function Scale({ s, children }: { s: N; children: React.ReactNode }) {
  return <g transform={`translate(300 ${F}) scale(${s}) translate(-300 -${F})`}>{children}</g>;
}

/* ───────────── Seating ───────────── */

function Sofa({
  cx = 300,
  w = 300,
  seats = 3,
  fab = C.sand,
  dark = C.sandDark,
  backRx = 14,
  chaise = false,
  shadow = true,
}: {
  cx?: N;
  w?: N;
  seats?: N;
  fab?: string;
  dark?: string;
  backRx?: N;
  chaise?: boolean;
  shadow?: boolean;
}) {
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const armW = 30;
  const inner0 = x0 + armW - 4;
  const innerW = w - 2 * (armW - 4);
  const cw = innerW / seats;
  const backSeats = chaise ? seats - 1 : seats;
  return (
    <g>
      {shadow && <Shadow cx={cx} w={w} />}
      <rect x={x0 + 12} y={F - 14} width={6} height={14} rx={1.5} fill={C.oakDark} />
      <rect x={x1 - 18} y={F - 14} width={6} height={14} rx={1.5} fill={C.oakDark} />
      <rect x={x0 + 10} y={F - 112} width={chaise ? backSeats * cw + armW : w - 20} height={80} rx={backRx} fill={dark} />
      {Array.from({ length: backSeats }).map((_, i) => (
        <rect key={i} x={inner0 + i * cw + 3} y={F - 104} width={cw - 6} height={58} rx={12} fill={fab} />
      ))}
      <rect x={x0 + armW - 6} y={F - 52} width={w - 2 * (armW - 6)} height={38} rx={5} fill={dark} />
      {Array.from({ length: seats }).map((_, i) => (
        <rect key={i} x={inner0 + i * cw + 2} y={F - 60} width={cw - 4} height={24} rx={8} fill={fab} />
      ))}
      <rect x={x0} y={F - 80} width={armW} height={66} rx={11} fill={fab} />
      <rect x={x1 - armW} y={chaise ? F - 62 : F - 80} width={armW} height={chaise ? 48 : 66} rx={11} fill={fab} />
      <rect x={x0 + 4} y={F - 78} width={armW - 8} height={6} rx={3} fill="#fff" opacity={0.16} />
    </g>
  );
}

function LoungeChair() {
  return (
    <g>
      <Shadow w={150} />
      <path d="M250 300 l8 -44 M350 300 l-8 -44" stroke={C.oakDark} strokeWidth={6} strokeLinecap="round" />
      <path d="M232 250 C226 170 252 118 300 116 C348 118 374 170 368 250 Z" fill={C.greyDark} />
      <path d="M248 238 C246 180 266 140 300 138 C334 140 354 180 352 238 Z" fill={C.grey} />
      <rect x={236} y={232} width={128} height={30} rx={14} fill={C.grey} />
      <rect x={244} y={226} width={112} height={18} rx={9} fill="#C6CAC7" />
    </g>
  );
}

function PetalChair() {
  return (
    <g>
      <Shadow w={120} />
      <ellipse cx={300} cy={297} rx={42} ry={5} fill={C.oakMid} />
      <rect x={293} y={252} width={14} height={45} rx={3} fill={C.oakDark} />
      <g fill={C.cream} stroke={C.creamDark} strokeWidth={2}>
        <ellipse cx={258} cy={206} rx={30} ry={42} transform="rotate(-18 258 206)" />
        <ellipse cx={342} cy={206} rx={30} ry={42} transform="rotate(18 342 206)" />
        <ellipse cx={284} cy={184} rx={30} ry={44} transform="rotate(-6 284 184)" />
        <ellipse cx={316} cy={184} rx={30} ry={44} transform="rotate(6 316 184)" />
        <ellipse cx={300} cy={248} rx={72} ry={20} />
      </g>
    </g>
  );
}

function BarStool({ cx = 300, h = 150, back = true, shadow = true }: { cx?: N; h?: N; back?: boolean; shadow?: boolean }) {
  const seatY = F - h * 0.72;
  return (
    <g>
      {shadow && <Shadow cx={cx} w={56} />}
      <rect x={cx - 33} y={seatY + 8} width={5} height={F - seatY - 8} fill={C.oakMid} />
      <rect x={cx + 28} y={seatY + 8} width={5} height={F - seatY - 8} fill={C.oakMid} />
      <rect x={cx - 30} y={F - 40} width={60} height={2.5} fill={C.metal} />
      <rect x={cx - 37} y={seatY} width={74} height={12} rx={4} fill={C.oakDark} />
      <rect x={cx - 35} y={seatY - 5} width={70} height={9} rx={4} fill={C.sandDark} />
      <rect x={cx - 8} y={back ? seatY - h * 0.3 : seatY + 6} width={16} height={back ? F - seatY + h * 0.3 : F - seatY - 6} fill={C.oak} />
      {back && <rect x={cx - 32} y={seatY - h * 0.33} width={64} height={18} rx={4} fill={C.oak} />}
    </g>
  );
}

/* ───────────── Storage ───────────── */

function Cabinet({
  x,
  w,
  h,
  bottom = F,
  doors = 2,
  body = C.cream,
  line = C.creamDark,
  top = true,
  plinth = true,
  handlesLow = false,
}: {
  x: N;
  w: N;
  h: N;
  bottom?: N;
  doors?: N;
  body?: string;
  line?: string;
  top?: boolean;
  plinth?: boolean;
  handlesLow?: boolean;
}) {
  const y = bottom - h;
  const plH = plinth ? 10 : 0;
  const dw = w / doors;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h - plH} fill={body} />
      {plinth && <rect x={x + 6} y={bottom - plH} width={w - 12} height={plH} fill={line} />}
      {Array.from({ length: doors - 1 }).map((_, i) => (
        <rect key={i} x={x + (i + 1) * dw - 1} y={y + 3} width={2} height={h - plH - 6} fill={line} />
      ))}
      {Array.from({ length: doors }).map((_, i) => (
        <rect
          key={i}
          x={x + i * dw + dw / 2 - 9}
          y={handlesLow ? bottom - plH - 14 : y + 12}
          width={18}
          height={3}
          rx={1.5}
          fill={C.metal}
        />
      ))}
      {top && (
        <>
          <rect x={x - 6} y={y - 10} width={w + 12} height={10} fill={C.oak} />
          <rect x={x - 6} y={y - 2} width={w + 12} height={2} fill={C.oakDark} opacity={0.45} />
        </>
      )}
    </g>
  );
}

function Pendant({ cx, y = 150, shade = C.cream }: { cx: N; y?: N; shade?: string }) {
  return (
    <g>
      <line x1={cx} y1={0} x2={cx} y2={y - 26} stroke={C.metal} strokeWidth={1.5} />
      <path d={`M${cx - 26} ${y} C${cx - 24} ${y - 26} ${cx + 24} ${y - 26} ${cx + 26} ${y} Z`} fill={shade} stroke={C.creamDark} strokeWidth={1.5} />
    </g>
  );
}

/* ───────────── Decor pieces ───────────── */

function Vase({ cx, base, kind = "bottle", fill = C.cream, h = 60 }: { cx: N; base: N; kind?: "bottle" | "round" | "cyl"; fill?: string; h?: N }) {
  const t = base - h;
  if (kind === "round")
    return <path d={`M${cx - 6} ${t} h12 v6 C${cx + 34} ${t + 16} ${cx + 30} ${base} ${cx + 14} ${base} h-28 C${cx - 30} ${base} ${cx - 34} ${t + 16} ${cx - 6} ${t + 6} Z`} fill={fill} />;
  if (kind === "cyl") return <rect x={cx - 15} y={t} width={30} height={h} rx={5} fill={fill} />;
  return <path d={`M${cx - 5} ${t} h10 v${h * 0.3} C${cx + 22} ${t + h * 0.45} ${cx + 20} ${base} ${cx + 12} ${base} h-24 C${cx - 20} ${base} ${cx - 22} ${t + h * 0.45} ${cx - 5} ${t + h * 0.3} Z`} fill={fill} />;
}

function Stems({ cx, top }: { cx: N; top: N }) {
  return (
    <g stroke={C.leafDark} strokeWidth={1.6} fill="none" strokeLinecap="round">
      <path d={`M${cx} ${top} C${cx - 4} ${top - 30} ${cx - 16} ${top - 52} ${cx - 26} ${top - 64}`} />
      <path d={`M${cx} ${top} C${cx + 6} ${top - 34} ${cx + 14} ${top - 58} ${cx + 22} ${top - 72}`} />
      <path d={`M${cx} ${top} C${cx} ${top - 28} ${cx + 2} ${top - 50} ${cx} ${top - 80}`} />
      <g fill={C.leaf} stroke="none">
        <ellipse cx={cx - 22} cy={top - 58} rx={6} ry={3} transform={`rotate(-40 ${cx - 22} ${top - 58})`} />
        <ellipse cx={cx + 18} cy={top - 62} rx={6} ry={3} transform={`rotate(40 ${cx + 18} ${top - 62})`} />
        <ellipse cx={cx + 1} cy={top - 74} rx={3} ry={6} />
      </g>
    </g>
  );
}

function Plant({ cx, base, s = 1 }: { cx: N; base: N; s?: N }) {
  return (
    <g transform={`translate(${cx} ${base}) scale(${s}) translate(${-cx} ${-base})`}>
      <g fill={C.leaf}>
        <ellipse cx={cx - 16} cy={base - 52} rx={9} ry={22} transform={`rotate(-30 ${cx - 16} ${base - 52})`} />
        <ellipse cx={cx + 16} cy={base - 54} rx={9} ry={22} transform={`rotate(30 ${cx + 16} ${base - 54})`} />
      </g>
      <ellipse cx={cx} cy={base - 64} rx={9} ry={26} fill={C.leafDark} />
      <path d={`M${cx - 18} ${base - 34} h36 l-5 34 h-26 Z`} fill={C.cream} />
    </g>
  );
}

function Books({ x, base }: { x: N; base: N }) {
  return (
    <g>
      <rect x={x} y={base - 34} width={9} height={34} fill={C.teal} />
      <rect x={x + 10} y={base - 30} width={8} height={30} fill={C.sand} />
      <rect x={x + 19} y={base - 36} width={10} height={36} fill={C.sageDark} />
    </g>
  );
}

function FloorLamp({ cx }: { cx: N }) {
  return (
    <g>
      <ellipse cx={cx} cy={F - 2} rx={20} ry={4} fill={C.metal} />
      <rect x={cx - 1.5} y={F - 190} width={3} height={188} fill={C.metal} />
      <path d={`M${cx - 26} ${F - 170} L${cx - 18} ${F - 214} H${cx + 18} L${cx + 26} ${F - 170} Z`} fill={C.cream} stroke={C.creamDark} strokeWidth={1.5} />
    </g>
  );
}

function TableLamp({ cx, base }: { cx: N; base: N }) {
  return (
    <g>
      <rect x={cx - 7} y={base - 26} width={14} height={26} rx={6} fill={C.sage} />
      <path d={`M${cx - 18} ${base - 26} L${cx - 12} ${base - 50} H${cx + 12} L${cx + 18} ${base - 26} Z`} fill={C.cream} stroke={C.creamDark} strokeWidth={1.5} />
    </g>
  );
}

function SideTable({ cx = 300, top = F - 72, w = 120 }: { cx?: N; top?: N; w?: N }) {
  return (
    <g>
      <rect x={cx - w / 2} y={top} width={w} height={10} rx={3} fill={C.oak} />
      <rect x={cx - 9} y={top + 10} width={18} height={F - top - 18} fill={C.oakMid} />
      <rect x={cx - w * 0.3} y={F - 8} width={w * 0.6} height={8} rx={3} fill={C.oakDark} />
    </g>
  );
}

/* ───────────── Products ───────────── */

const art: Record<string, () => JSX.Element> = {
  /* Nova Kitchen */
  "modular-base-cabinet": () => (
    <Scale s={1}>
      <Shadow w={200} />
      <Cabinet x={200} w={200} h={120} body={C.sage} line={C.sageDark} />
      <Vase cx={360} base={F - 130} kind="cyl" fill={C.cream} h={34} />
    </Scale>
  ),
  "wall-kitchen-cabinet": () => (
    <g>
      <rect x={196} y={128} width={220} height={104} fill="#0B3F40" opacity={0.06} />
      <Cabinet x={190} w={220} h={104} bottom={226} plinth={false} top={false} handlesLow body={C.cream} line={C.creamDark} />
    </g>
  ),
  "tall-pantry-unit": () => (
    <Scale s={0.92}>
      <Shadow w={96} />
      <rect x={252} y={F - 250} width={96} height={240} fill={C.cream} />
      <rect x={258} y={F - 10} width={84} height={10} fill={C.creamDark} />
      <rect x={252} y={F - 92} width={96} height={2} fill={C.creamDark} />
      <rect x={260} y={F - 166} width={3} height={18} rx={1.5} fill={C.metal} />
      <rect x={260} y={F - 84} width={3} height={18} rx={1.5} fill={C.metal} />
    </Scale>
  ),
  "kitchen-island-storage": () => (
    <Scale s={0.95}>
      <Shadow cx={304} w={320} />
      <Cabinet x={150} w={210} h={118} doors={3} body={C.sage} line={C.sageDark} top={false} />
      <rect x={144} y={F - 128} width={320} height={10} fill={C.oak} />
      <rect x={144} y={F - 120} width={320} height={2} fill={C.oakDark} opacity={0.45} />
      <BarStool cx={414} h={150} back={false} shadow={false} />
    </Scale>
  ),
  "corner-kitchen-cabinet": () => (
    <Scale s={1}>
      <Shadow w={230} />
      <Cabinet x={180} w={150} h={120} doors={2} body={C.cream} line={C.creamDark} top={false} />
      <polygon points={`330,${F - 120} 410,${F - 140} 410,${F - 22} 330,${F - 10}`} fill={C.creamDark} />
      <polygon points={`334,${F} 406,${F - 14} 406,${F - 22} 330,${F - 10}`} fill="#CFC8BA" />
      <polygon points={`174,${F - 120} 330,${F - 120} 416,${F - 142} 416,${F - 150} 330,${F - 130} 174,${F - 130}`} fill={C.oak} />
    </Scale>
  ),

  /* Sofa */
  "three-seater-sofa": () => <Sofa w={330} seats={3} />,
  "two-seater-sofa": () => <Sofa w={240} seats={2} fab={C.sage} dark={C.sageDark} />,
  "l-shaped-sectional": () => (
    <Scale s={0.92}>
      <Sofa w={420} seats={4} fab={C.grey} dark={C.greyDark} chaise />
    </Scale>
  ),
  "lounge-armchair": () => <LoungeChair />,
  "petal-accent-chair": () => <PetalChair />,

  /* Mirror */
  "round-wall-mirror": () => (
    <g>
      <circle cx={305} cy={168} r={78} fill="#0B3F40" opacity={0.06} />
      <circle cx={300} cy={162} r={78} fill={C.oak} />
      <circle cx={300} cy={162} r={68} fill={C.glass} />
      <path d="M252 140 A54 54 0 0 1 290 106" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.8} />
      <polygon points="320,100 350,110 290,228 262,214" fill="#fff" opacity={0.22} />
    </g>
  ),
  "arch-mirror": () => (
    <Scale s={1}>
      <Shadow w={130} />
      <path d={`M232 ${F} V140 A68 68 0 0 1 368 140 V${F} Z`} fill={C.oak} />
      <path d={`M242 ${F - 6} V140 A58 58 0 0 1 358 140 V${F - 6} Z`} fill={C.glass} />
      <polygon points={`318,96 346,112 270,${F - 6} 246,${F - 6}`} fill="#fff" opacity={0.22} />
    </Scale>
  ),
  "organic-vanity-mirror": () => (
    <g>
      <path d="M262 72 C318 52 366 96 352 154 C342 196 370 232 336 262 C300 292 244 270 238 222 C232 180 214 160 226 120 C234 94 244 80 262 72 Z" fill="#0B3F40" opacity={0.06} transform="translate(5 7)" />
      <path d="M262 72 C318 52 366 96 352 154 C342 196 370 232 336 262 C300 292 244 270 238 222 C232 180 214 160 226 120 C234 94 244 80 262 72 Z" fill={C.glass} stroke={C.glassDark} strokeWidth={3} />
      <path d="M250 110 C262 88 284 80 304 82" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.8} />
    </g>
  ),
  "full-length-mirror": () => (
    <Scale s={1}>
      <Shadow w={100} />
      <line x1={300} y1={F - 120} x2={322} y2={F} stroke={C.oakDark} strokeWidth={5} />
      <rect x={256} y={F - 252} width={88} height={252} rx={4} fill={C.oak} />
      <rect x={264} y={F - 244} width={72} height={236} rx={2} fill={C.glass} />
      <polygon points={`310,${F - 244} 330,${F - 244} 278,${F - 8} 264,${F - 8} 264,${F - 40}`} fill="#fff" opacity={0.2} />
    </Scale>
  ),
  "entryway-mirror-shelf": () => (
    <g>
      <rect x={245} y={70} width={120} height={170} rx={60} fill="#0B3F40" opacity={0.06} />
      <rect x={240} y={64} width={120} height={170} rx={60} fill={C.oak} />
      <rect x={248} y={72} width={104} height={154} rx={52} fill={C.glass} />
      <path d="M262 112 A44 44 0 0 1 292 82" stroke="#fff" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.8} />
      <rect x={214} y={262} width={172} height={4} fill="#0B3F40" opacity={0.06} />
      <rect x={210} y={250} width={180} height={10} rx={2} fill={C.oakMid} />
      <Vase cx={240} base={250} kind="round" fill={C.sage} h={30} />
      <Books x={340} base={250} />
    </g>
  ),

  /* Decors */
  "round-side-table": () => (
    <g>
      <Shadow w={120} />
      <SideTable />
      <Vase cx={300} base={F - 72} kind="bottle" fill={C.cream} h={46} />
      <Stems cx={300} top={F - 118} />
    </g>
  ),
  "console-table": () => (
    <Scale s={1}>
      <Shadow w={250} />
      <rect x={175} y={F - 104} width={250} height={10} rx={2} fill={C.oak} />
      <rect x={184} y={F - 94} width={7} height={94} fill={C.oakMid} />
      <rect x={409} y={F - 94} width={7} height={94} fill={C.oakMid} />
      <rect x={184} y={F - 36} width={232} height={6} fill={C.oakMid} />
      <Vase cx={220} base={F - 104} kind="bottle" fill={C.cream} h={56} />
      <Stems cx={220} top={F - 160} />
      <Books x={370} base={F - 104} />
      <rect x={250} y={F - 64} width={60} height={28} rx={8} fill={C.sand} />
    </Scale>
  ),
  "floating-wall-shelves": () => (
    <g>
      {[
        [196, 112],
        [286, 178],
        [196, 244],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x + 4} y={y + 6} width={120} height={8} fill="#0B3F40" opacity={0.06} />
          <rect x={x} y={y} width={120} height={8} rx={1.5} fill={C.oak} />
        </g>
      ))}
      <Books x={206} base={112} />
      <Vase cx={290} base={112} kind="round" fill={C.cream} h={34} />
      <Plant cx={330} base={178} s={0.7} />
      <Vase cx={378} base={178} kind="cyl" fill={C.sage} h={28} />
      <Books x={270} base={244} />
      <Vase cx={226} base={244} kind="bottle" fill={C.sand} h={40} />
    </g>
  ),
  "ceramic-vase-set": () => (
    <g>
      <Shadow w={170} />
      <Vase cx={248} base={F} kind="bottle" fill={C.cream} h={110} />
      <Stems cx={248} top={F - 110} />
      <Vase cx={312} base={F} kind="round" fill={C.sage} h={62} />
      <Vase cx={364} base={F} kind="cyl" fill={C.sand} h={78} />
    </g>
  ),
  "woven-storage-baskets": () => (
    <g>
      <Shadow w={200} />
      {[
        [254, 92, 86],
        [350, 76, 64],
      ].map(([cx, w, h]) => (
        <g key={cx}>
          <path d={`M${cx - w / 2} ${F - h} H${cx + w / 2} L${cx + w / 2 - 8} ${F} H${cx - w / 2 + 8} Z`} fill={C.oak} />
          {Array.from({ length: Math.floor(h / 12) }).map((_, i) => (
            <line key={i} x1={cx - w / 2 + 3} x2={cx + w / 2 - 3} y1={F - h + 10 + i * 12} y2={F - h + 10 + i * 12} stroke={C.oakDark} strokeWidth={1.4} opacity={0.55} />
          ))}
          <rect x={cx - w / 2 - 2} y={F - h - 4} width={w + 4} height={7} rx={3} fill={C.oakMid} />
        </g>
      ))}
      <path d="M216 214 h74 v16 c-20 6 -54 6 -74 0 Z" fill={C.sage} />
    </g>
  ),

  /* Interiors (room vignettes) */
  "design-consultation": () => (
    <Scale s={0.95}>
      <Shadow w={240} />
      <Pendant cx={300} y={118} />
      <rect x={220} y={F - 86} width={160} height={9} rx={3} fill={C.oak} />
      <rect x={296} y={F - 77} width={8} height={77} fill={C.oakMid} />
      <rect x={268} y={F - 6} width={64} height={6} rx={2} fill={C.oakDark} />
      <rect x={250} y={F - 92} width={54} height={6} fill="#fff" stroke={C.creamDark} />
      <line x1={258} y1={F - 89} x2={296} y2={F - 89} stroke={C.teal} strokeWidth={1} />
      {[180, 420].map((cx) => (
        <g key={cx}>
          <rect x={cx - 24} y={F - 66} width={48} height={8} rx={3} fill={C.sand} />
          <rect x={cx - 22} y={F - 58} width={4} height={58} fill={C.oakMid} />
          <rect x={cx + 18} y={F - 58} width={4} height={58} fill={C.oakMid} />
          <rect x={cx < 300 ? cx - 26 : cx + 20} y={F - 130} width={6} height={72} fill={C.oak} />
        </g>
      ))}
    </Scale>
  ),
  "living-room-design": () => (
    <Scale s={0.86}>
      <ellipse cx={300} cy={F + 4} rx={230} ry={16} fill={C.sand} opacity={0.35} />
      <FloorLamp cx={120} />
      <Sofa cx={290} w={280} seats={3} fab={C.sage} dark={C.sageDark} />
      <SideTable cx={478} top={F - 60} w={80} />
      <Plant cx={478} base={F - 60} s={0.7} />
    </Scale>
  ),
  "bedroom-design": () => (
    <Scale s={0.86}>
      <Shadow w={380} />
      <rect x={180} y={F - 160} width={240} height={120} rx={12} fill={C.sandDark} />
      <rect x={170} y={F - 64} width={260} height={50} rx={8} fill={C.cream} />
      <rect x={170} y={F - 50} width={260} height={36} rx={6} fill={C.sage} />
      <rect x={196} y={F - 92} width={92} height={30} rx={12} fill={C.cream} stroke={C.creamDark} />
      <rect x={312} y={F - 92} width={92} height={30} rx={12} fill={C.cream} stroke={C.creamDark} />
      <rect x={180} y={F - 14} width={8} height={14} fill={C.oakDark} />
      <rect x={412} y={F - 14} width={8} height={14} fill={C.oakDark} />
      {[110, 490].map((cx) => (
        <g key={cx}>
          <rect x={cx - 34} y={F - 60} width={68} height={60} rx={3} fill={C.oak} />
          <rect x={cx - 34} y={F - 32} width={68} height={2} fill={C.oakDark} opacity={0.5} />
          <TableLamp cx={cx} base={F - 60} />
        </g>
      ))}
    </Scale>
  ),
  "kitchen-layout-planning": () => (
    <Scale s={0.86}>
      <Shadow w={380} />
      <Cabinet x={110} w={380} h={118} doors={4} body={C.cream} line={C.creamDark} />
      <Cabinet x={110} w={150} h={80} bottom={110} doors={2} plinth={false} top={false} handlesLow body={C.cream} line={C.creamDark} />
      <Cabinet x={340} w={150} h={80} bottom={110} doors={2} plinth={false} top={false} handlesLow body={C.cream} line={C.creamDark} />
      <Vase cx={160} base={F - 128} kind="cyl" fill={C.sage} h={30} />
      <Plant cx={440} base={F - 128} s={0.6} />
    </Scale>
  ),
  "full-home-interior-design": () => (
    <Scale s={0.84}>
      <ellipse cx={300} cy={F + 4} rx={240} ry={16} fill={C.sand} opacity={0.3} />
      <g transform="translate(-170 0)">
        <path d={`M232 ${F} V140 A68 68 0 0 1 368 140 V${F} Z`} fill={C.oak} />
        <path d={`M242 ${F - 6} V140 A58 58 0 0 1 358 140 V${F - 6} Z`} fill={C.glass} />
      </g>
      <g transform="translate(20 0)">
        <LoungeChair />
      </g>
      <SideTable cx={450} top={F - 64} w={80} />
      <TableLamp cx={450} base={F - 64} />
      <Plant cx={530} base={F} s={1.3} />
    </Scale>
  ),
};

export function hasProductArt(slug: string) {
  return slug in art;
}

/** Soft studio backdrop + the product render, scaled to cover its box. */
export function ProductArt({ slug, className }: { slug: string; className?: string }) {
  const Render = art[slug];
  return (
    <div
      className={className}
      style={{
        background:
          "radial-gradient(120% 90% at 50% 38%, #F8F9F8 0%, #F0F2F1 55%, #E7EBEA 100%)",
      }}
    >
      {Render && (
        <svg viewBox="0 0 600 390" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
          <Render />
        </svg>
      )}
    </div>
  );
}
