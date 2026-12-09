const nodes: Array<[number, number]> = [
  [24, 120], [96, 52], [150, 150], [212, 90], [276, 30], [300, 160], [372, 100], [420, 44], [430, 176],
];

const edges: Array<[number, number]> = [
  [0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [6, 7], [6, 8], [5, 8], [4, 7],
];

/** Lightweight animated node network (SVG and CSS only). Decorative. */
export function NetworkArt({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 450 200" className={className} fill="none">
      {edges.map(([a, b], i) => (
        <g key={`${a}-${b}`}>
          <line x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#262a31" />
          {i % 2 === 0 && (
            <line className="data-flow" x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#64d8e8" strokeWidth="1.5" />
          )}
        </g>
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4 : 2.5} fill={i % 3 === 0 ? "#5b96ff" : "#858c98"} />
      ))}
    </svg>
  );
}
