import { makeRandom } from "@/lib/random";

const BLOCKS = 160;
const FOLLOWED = 14;

/** Group widths in columns; each list adds up to 16. Shapes are made up: this is a drawing, not data. */
const groupings = [
  Array<number>(16).fill(1),
  Array<number>(8).fill(2),
  [8, 8],
  [5, 6, 5],
];

const random = makeRandom(23);

function layout(groups: number[]) {
  const gap = 96 / (groups.length + 1);
  const weights = groups.map((columns) => columns * (0.55 + random()));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  const slots: { x: number; y: number }[] = [];
  let column = 0;
  groups.forEach((columns, group) => {
    const last = group === groups.length - 1;
    const count = last ? BLOCKS - slots.length : Math.round((weights[group] / total) * BLOCKS);
    for (let i = 0; i < count; i++) {
      slots.push({
        x: Math.round((column + (i % columns)) * 34 + gap * (group + 1)),
        y: 362 - Math.floor(i / columns) * 14,
      });
    }
    column += columns;
  });
  // Shuffle, so the same block lands in a different group each time.
  for (let i = slots.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [slots[i], slots[j]] = [slots[j], slots[i]];
  }
  return slots;
}

const layouts = groupings.map(layout);

/** The same blocks stacked into different groups. */
export function Regroup({ by }: { by: number }) {
  return (
    <svg viewBox="0 0 640 376" aria-hidden="true" className="block w-full overflow-visible">
      {layouts[by].map((slot, index) => (
        <rect
          key={index}
          width={30}
          height={9}
          className={`transition-transform duration-600 ease-out ${index < FOLLOWED ? "fill-accent" : "fill-ink"}`}
          style={{ transform: `translate(${slot.x}px, ${slot.y}px)`, transitionDelay: `${index % 20 * 10}ms` }}
        />
      ))}
      <rect y={375} width={640} height={1} className="fill-line-strong" />
    </svg>
  );
}
