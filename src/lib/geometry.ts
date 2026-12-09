
export type Vec3 = [number, number, number];

/**
 * Small deterministic random generator.
 * Produces repeatable values for consistent server/client output.
 */
export function seededRandom(seed: number): () => number {
  let state = seed >>> 0;

  return () => {
    state = (state + 0x6d2b79f5) >>> 0;

    let t = state;

    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates evenly distributed points on a sphere
 * using a Fibonacci lattice.
 */
export function spherePoints(
  count: number,
  radius: number
): Vec3[] {
  if (!Number.isInteger(count) || count <= 0) {
    return [];
  }

  if (!Number.isFinite(radius) || radius < 0) {
    return [];
  }

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  return Array.from({ length: count }, (_, index) => {
    const y = 1 - ((index + 0.5) / count) * 2;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * index;

    return [
      Math.cos(theta) * ring * radius,
      y * radius,
      Math.sin(theta) * ring * radius,
    ];
  });
}

/**
 * Connects each point to its nearest neighbours.
 *
 * Duplicate undirected edges are removed.
 * The original point indices are preserved.
 */
export function nearestEdges(
  points: Vec3[],
  neighbours: number
): Array<[number, number]> {
  const pointCount = points.length;

  if (
    pointCount < 2 ||
    !Number.isInteger(neighbours) ||
    neighbours <= 0
  ) {
    return [];
  }

  const neighbourCount = Math.min(
    neighbours,
    pointCount - 1
  );

  const seen = new Set<string>();
  const edges: Array<[number, number]> = [];

  for (let i = 0; i < pointCount; i++) {
    const [ax, ay, az] = points[i];

    const closest: Array<{
      index: number;
      distance: number;
    }> = [];

    for (let j = 0; j < pointCount; j++) {
      if (i === j) continue;

      const [bx, by, bz] = points[j];

      const dx = ax - bx;
      const dy = ay - by;
      const dz = az - bz;

      const distance =
        dx * dx +
        dy * dy +
        dz * dz;

      closest.push({
        index: j,
        distance,
      });
    }

    closest.sort(
      (a, b) => a.distance - b.distance
    );

    for (const item of closest.slice(0, neighbourCount)) {
      const j = item.index;

      const first = Math.min(i, j);
      const second = Math.max(i, j);

      const key = `${first}-${second}`;

      if (seen.has(key)) continue;

      seen.add(key);
      edges.push([first, second]);
    }
  }

  return edges;
}
