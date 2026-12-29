const layers = [5, 7, 5, 1];
const X = [20, 215, 410, 596];

const nodeY = (layer: number, index: number) => 188 + (index - (layers[layer] - 1) / 2) * 56;

const edges = layers.slice(0, -1).flatMap((count, layer) =>
  Array.from({ length: count }, (_, from) =>
    Array.from({ length: layers[layer + 1] }, (_, to) => ({ layer, from, to })),
  ).flat(),
);

export type Phase = "idle" | "forward" | "back";

/** A signal runs forward through the layers, then the error runs back. */
export function Network({ phase }: { phase: Phase }) {
  return (
    <svg viewBox="0 0 640 376" aria-hidden="true" className="block w-full">
      {edges.map(({ layer, from, to }) => {
        const x1 = X[layer] + 12;
        const y1 = nodeY(layer, from);
        const x2 = X[layer + 1] - 12;
        const y2 = nodeY(layer + 1, to);
        const ahead = `${layer * 350}ms`;
        const behind = `${(layers.length - 2 - layer) * 350}ms`;
        return (
          <g key={`${layer}-${from}-${to}`} strokeWidth={1.25}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-line-strong" opacity={0.55} />
            <line
              x1={x1} y1={y1} x2={x2} y2={y2}
              pathLength={1}
              strokeDasharray="1 1"
              className="stroke-ink"
              style={{
                strokeDashoffset: phase === "forward" ? 0 : 1.02,
                opacity: phase === "forward" ? 1 : 0,
                transition: phase === "forward" ? `stroke-dashoffset 350ms linear ${ahead}` : "opacity 200ms",
              }}
            />
            <line
              x1={x2} y1={y2} x2={x1} y2={y1}
              pathLength={1}
              strokeDasharray="1 1"
              className="stroke-accent"
              style={{
                strokeDashoffset: phase === "back" ? 0 : 1.02,
                opacity: phase === "back" ? 1 : 0,
                transition: phase === "back" ? `stroke-dashoffset 350ms linear ${behind}` : "opacity 200ms",
              }}
            />
          </g>
        );
      })}
      {layers.flatMap((count, layer) =>
        Array.from({ length: count }, (_, index) => (
          <rect
            key={`${layer}-${index}`}
            x={X[layer] - 12}
            y={nodeY(layer, index) - 5}
            width={24}
            height={10}
            className={layer === layers.length - 1 ? "fill-accent" : "fill-ink"}
          />
        )),
      )}
    </svg>
  );
}
