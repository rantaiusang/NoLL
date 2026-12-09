
import { nearestEdges, spherePoints } from "@/lib/geometry";

const size = 400;
const centre = size / 2;

const points = spherePoints(34, 150);
const edges = nearestEdges(points, 3);

const project = (value: number) =>
  Number((centre + value).toFixed(2));

/**
 * Static SVG version of the hybrid core.
 *
 * Used as a visual fallback while the 3D scene loads,
 * when WebGL is unavailable, or when reduced motion is preferred.
 */
export function HybridCoreFallback() {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${size} ${size}`}
      className="size-full"
      fill="none"
    >
      {/* Spherical network */}
      <g className="spin-reverse">
        {edges.map(([a, b], index) => {
          const isDataFlow = index % 7 === 0;

          return (
            <line
              key={`${a}-${b}`}
              className={isDataFlow ? "data-flow" : undefined}
              x1={project(points[a][0])}
              y1={project(points[a][1])}
              x2={project(points[b][0])}
              y2={project(points[b][1])}
              stroke={isDataFlow ? "#64d8e8" : "#5b96ff"}
              strokeOpacity={isDataFlow ? 0.9 : 0.22}
            />
          );
        })}

        {points.map(([x, y, z], index) => {
          const isFront = z > 0;

          return (
            <circle
              key={index}
              cx={project(x)}
              cy={project(y)}
              r={isFront ? 2.8 : 1.6}
              fill={isFront ? "#64d8e8" : "#858c98"}
            />
          );
        })}
      </g>

      {/* Orbital rings */}
      <g className="spin-slow">
        <ellipse
          cx={centre}
          cy={centre}
          rx="172"
          ry="62"
          stroke="#5b96ff"
          strokeOpacity="0.55"
          transform="rotate(-24 200 200)"
        />

        <ellipse
          cx={centre}
          cy={centre}
          rx="158"
          ry="52"
          stroke="#64d8e8"
          strokeOpacity="0.4"
          transform="rotate(48 200 200)"
        />

        <circle
          cx="357"
          cy="130"
          r="4"
          fill="#edeef0"
        />
      </g>

      {/* Geometric core structure */}
      <g stroke="#5b96ff">
        <path
          d="M200 122 268 161v78l-68 39-68-39v-78z"
          strokeWidth="1.5"
        />

        <path
          d="M200 148 245 226h-90z"
          stroke="#64d8e8"
        />

        <path
          d="M200 252 155 174h90z"
          stroke="#64d8e8"
        />

        <path
          d="M200 122v156M132 161l136 78M268 161l-136 78"
          strokeOpacity="0.35"
        />
      </g>

      {/* Central energy point */}
      <circle
        cx={centre}
        cy={centre}
        r="18"
        fill="#5b96ff"
        fillOpacity="0.2"
      />

      <circle
        cx={centre}
        cy={centre}
        r="8"
        fill="#64d8e8"
      />
    </svg>
  );
}
