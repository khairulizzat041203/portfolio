import { makeRandom } from "@/lib/random";

const FOLDS = 5;
const CELL = 116;
const PITCH = 131;
const ROW = 80;

const random = makeRandom(11);
const cells = Array.from({ length: FOLDS * FOLDS }, (_, index) => ({
  row: Math.floor(index / FOLDS),
  column: index % FOLDS,
  bars: Array.from({ length: 4 }, () => Math.round(CELL * (0.45 + random() * 0.55))),
}));

/** The held-out fold steps along the diagonal. */
const isHeldOut = (cell: { row: number; column: number }) => cell.row === cell.column;

function Folds({ leaking }: { leaking: boolean }) {
  return (
    <>
      {cells.map((cell) => (
        <g key={`${cell.row}-${cell.column}`} transform={`translate(${cell.column * PITCH} ${cell.row * ROW})`}>
          {cell.bars.map((width, index) =>
            isHeldOut(cell) && !leaking ? (
              <rect key={index} x={0.75} y={index * 11 + 0.75} width={width - 1.5} height={5.5} className="fill-none stroke-ink" strokeWidth={1.5} />
            ) : (
              <rect key={index} y={index * 11} width={width} height={7} className={isHeldOut(cell) ? "fill-accent" : "fill-ink"} />
            ),
          )}
          {(leaking || !isHeldOut(cell)) && (
            <rect y={50} width={leaking && cell.column < FOLDS - 1 ? PITCH : CELL} height={3} className="fill-muted" />
          )}
        </g>
      ))}
    </>
  );
}

/** Cross-validation folds. Left of `position` (0-100) leaks; right of it does not. */
export function Leakage({ position }: { position: number }) {
  const layer = "absolute inset-0 size-full transition-[clip-path] duration-(--slide,0ms) ease-out";
  return (
    <div aria-hidden="true" className="relative aspect-[640/376]">
      <svg viewBox="0 0 640 376" className={layer} style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Folds leaking />
      </svg>
      <svg viewBox="0 0 640 376" className={layer} style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
        <Folds leaking={false} />
      </svg>
    </div>
  );
}
