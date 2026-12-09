
type Point = [number, number];
type Edge = [number, number];

const nodes: Point[] = [
  [24, 120],
  [96, 52],
  [150, 150],
  [212, 90],
  [276, 30],
  [300, 160],
  [372, 100],
  [420, 44],
  [430, 176],
];

const edges: Edge[] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [3, 4],
  [3, 5],
  [4, 6],
  [5, 6],
  [6, 7],
  [6, 8],
  [5, 8],
  [4, 7],
];

type NetworkArtProps = {
  className?: string;
};

/**
 * Lightweight decorative node network.
 *
 * Uses SVG and CSS only.
 * No WebGL or additional animation dependencies.
 */
export function NetworkArt({
  className,
}: NetworkArtProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 450 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Network connections */}
      {edges.map(([a, b], index) => {
        const [x1, y1] = nodes[a];
        const [x2, y2] = nodes[b];

        return (
          <g key={`${a}-${b}`}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#262a31"
              strokeWidth="1"
            />

            {index % 2 === 0 && (
              <line
                className="data-flow"
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#64d8e8"
                strokeWidth="1.5"
              />
            )}
          </g>
        );
      })}

      {/* Network nodes */}
      {nodes.map(([x, y], index) => {
        const highlighted = index % 3 === 0;

        return (
          <circle
            key={index}
            cx={x}
            cy={y}
            r={highlighted ? 4 : 2.5}
            fill={highlighted ? "#5b96ff" : "#858c98"}
          />
        );
      })}
    </svg>
  );
}
