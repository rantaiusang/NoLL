
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

import {
  nearestEdges,
  seededRandom,
  spherePoints,
  type Vec3,
} from "@/lib/geometry";

export type Quality = "low" | "high";

const BLUE = "#5b96ff";
const CYAN = "#64d8e8";
const WHITE = "#edeef0";

const settings = {
  low: {
    nodes: 36,
    pulses: 10,
    shell: 220,
    dust: 80,
    dpr: 1.5,
    segments: 96,
  },
  high: {
    nodes: 70,
    pulses: 24,
    shell: 600,
    dust: 220,
    dpr: 1.75,
    segments: 160,
  },
};

type PointerState = {
  x: number;
  y: number;
  boost: number;
};

type PointerRef = {
  current: PointerState;
};

/**
 * Creates an edge geometry and releases its source geometry.
 */
function createEdges(
  geometry: THREE.BufferGeometry
): THREE.EdgesGeometry {
  const edges = new THREE.EdgesGeometry(geometry);
  geometry.dispose();

  return edges;
}

/**
 * Cyber core: layered wireframe solids around a lit centre.
 */
function Core() {
  const outer = useRef<THREE.LineSegments>(null);
  const middle = useRef<THREE.LineSegments>(null);
  const heart = useRef<THREE.Mesh>(null);

  const [outerEdges, middleEdges] = useMemo(
    () => [
      createEdges(
        new THREE.IcosahedronGeometry(1.05, 0)
      ),
      createEdges(
        new THREE.OctahedronGeometry(0.74, 0)
      ),
    ],
    []
  );

  useEffect(() => {
    return () => {
      outerEdges.dispose();
      middleEdges.dispose();
    };
  }, [outerEdges, middleEdges]);

  useFrame((state, delta) => {
    if (outer.current) {
      outer.current.rotation.y += delta * 0.14;
      outer.current.rotation.x += delta * 0.05;
    }

    if (middle.current) {
      middle.current.rotation.y -= delta * 0.24;
      middle.current.rotation.z += delta * 0.08;
    }

    if (heart.current) {
      heart.current.rotation.y += delta * 0.4;

      const pulse =
        1 +
        Math.sin(state.clock.elapsedTime * 1.4) * 0.05;

      heart.current.scale.setScalar(pulse);
    }
  });

  return (
    <group>
      <lineSegments
        ref={outer}
        geometry={outerEdges}
      >
        <lineBasicMaterial
          color={BLUE}
          transparent
          opacity={0.9}
        />
      </lineSegments>

      <lineSegments
        ref={middle}
        geometry={middleEdges}
      >
        <lineBasicMaterial
          color={CYAN}
          transparent
          opacity={0.8}
        />
      </lineSegments>

      <mesh ref={heart}>
        <octahedronGeometry args={[0.36, 0]} />

        <meshStandardMaterial
          color="#1c3d73"
          emissive={BLUE}
          emissiveIntensity={0.55}
          metalness={0.6}
          roughness={0.25}
          flatShading
        />
      </mesh>

      <mesh>
        <icosahedronGeometry args={[1.04, 0]} />

        <meshStandardMaterial
          color={BLUE}
          transparent
          opacity={0.07}
          metalness={0.9}
          roughness={0.15}
          depthWrite={false}
          flatShading
        />
      </mesh>
    </group>
  );
}

/**
 * One tilted orbit with a satellite travelling along it.
 */
function Orbit({
  radius,
  tilt,
  speed,
  color,
  segments,
}: {
  radius: number;
  tilt: Vec3;
  speed: number;
  color: string;
  segments: number;
}) {
  const spinner = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (spinner.current) {
      spinner.current.rotation.z += delta * speed;
    }
  });

  return (
    <group rotation={tilt}>
      <group ref={spinner}>
        <mesh>
          <torusGeometry
            args={[radius, 0.006, 4, segments]}
          />

          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.5}
          />
        </mesh>

        <mesh position={[radius, 0, 0]}>
          <sphereGeometry args={[0.045, 10, 10]} />

          <meshBasicMaterial color={WHITE} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Neural network with data pulses travelling along its links.
 */
function Network({
  quality,
  pointerRef,
}: {
  quality: Quality;
  pointerRef: PointerRef;
}) {
  const {
    nodes: count,
    pulses: pulseCount,
  } = settings[quality];

  const pulses = useRef<THREE.Points>(null);

  const {
    nodes,
    edges,
    nodePositions,
    linePositions,
    pulseStart,
    routes,
  } = useMemo(() => {
    const random = seededRandom(7);

    const nodes = spherePoints(count, 2.05).map(
      ([x, y, z]): Vec3 => {
        const scale = 0.92 + random() * 0.2;

        return [
          x * scale,
          y * scale,
          z * scale,
        ];
      }
    );

    const edges = nearestEdges(nodes, 3);

    return {
      nodes,
      edges,

      nodePositions: new Float32Array(
        nodes.flat()
      ),

      linePositions: new Float32Array(
        edges.flatMap(([a, b]) => [
          ...nodes[a],
          ...nodes[b],
        ])
      ),

      pulseStart: new Float32Array(
        pulseCount * 3
      ),

      routes: Array.from(
        { length: pulseCount },
        () => ({
          edge: Math.floor(
            random() * edges.length
          ),
          offset: random(),
          speed: 0.18 + random() * 0.3,
        })
      ),
    };
  }, [count, pulseCount]);

  const travelled = useRef(0);

  useFrame((_, delta) => {
    const points = pulses.current;

    if (!points || edges.length === 0) {
      return;
    }

    travelled.current +=
      delta * (1 + pointerRef.current.boost * 3);

    const attribute = points.geometry.getAttribute(
      "position"
    ) as THREE.BufferAttribute;

    routes.forEach((route, index) => {
      const [a, b] = edges[route.edge];

      const t =
        (route.offset +
          travelled.current * route.speed) %
        1;

      attribute.setXYZ(
        index,
        nodes[a][0] +
          (nodes[b][0] - nodes[a][0]) * t,

        nodes[a][1] +
          (nodes[b][1] - nodes[a][1]) * t,

        nodes[a][2] +
          (nodes[b][2] - nodes[a][2]) * t
      );
    });

    attribute.needsUpdate = true;
  });

  return (
    <group key={quality}>
      {/* Network connections */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>

        <lineBasicMaterial
          color={BLUE}
          transparent
          opacity={0.18}
        />
      </lineSegments>

      {/* Network nodes */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[nodePositions, 3]}
          />
        </bufferGeometry>

        <pointsMaterial
          color={CYAN}
          size={0.055}
          transparent
          opacity={0.9}
        />
      </points>

      {/* Moving data pulses */}
      <points
        ref={pulses}
        frustumCulled={false}
      >
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[pulseStart, 3]}
          />
        </bufferGeometry>

        <pointsMaterial
          color={WHITE}
          size={0.07}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

/**
 * Quantum sphere shell and floating dust particles.
 */
function Particles({
  quality,
}: {
  quality: Quality;
}) {
  const { shell, dust } = settings[quality];

  const dustRef = useRef<THREE.Points>(null);

  const [shellPositions, dustPositions] = useMemo(
    () => {
      const random = seededRandom(21);

      return [
        new Float32Array(
          spherePoints(shell, 1.55).flat()
        ),

        new Float32Array(
          Array.from(
            { length: dust * 3 },
            () => (random() - 0.5) * 7
          )
        ),
      ];
    },
    [shell, dust]
  );

  useFrame((_, delta) => {
    if (dustRef.current) {
      dustRef.current.rotation.y -= delta * 0.015;
    }
  });

  return (
    <group key={quality}>
      {/* Outer particle shell */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[shellPositions, 3]}
          />
        </bufferGeometry>

        <pointsMaterial
          color={BLUE}
          size={0.018}
          transparent
          opacity={0.55}
          depthWrite={false}
        />
      </points>

      {/* Floating dust */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dustPositions, 3]}
          />
        </bufferGeometry>

        <pointsMaterial
          color={WHITE}
          size={0.014}
          transparent
          opacity={0.35}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

/**
 * Main scene rig.
 *
 * Pointer movement controls the viewing angle.
 * The root group handles responsive visual scaling.
 */
function Rig({
  quality,
  pointerRef,
}: {
  quality: Quality;
  pointerRef: PointerRef;
}) {
  const root = useRef<THREE.Group>(null);
  const tilt = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);

  const { segments } = settings[quality];

  useFrame((state, delta) => {
    const step = Math.min(delta, 0.05);

    if (tilt.current) {
      tilt.current.rotation.y = THREE.MathUtils.damp(
        tilt.current.rotation.y,
        pointerRef.current.x * 0.35,
        2.5,
        step
      );

      tilt.current.rotation.x = THREE.MathUtils.damp(
        tilt.current.rotation.x,
        pointerRef.current.y * 0.2,
        2.5,
        step
      );

      tilt.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.6) * 0.07;
    }

    if (spin.current) {
      spin.current.rotation.y += step * 0.07;
    }

    pointerRef.current.boost = THREE.MathUtils.damp(
      pointerRef.current.boost,
      0,
      1.8,
      step
    );

    // Scale the visual object without modifying the entire scene.
    const fit = Math.min(
      1,
      state.viewport.width / 4.9,
      state.viewport.height / 4.9
    );

    root.current?.scale.setScalar(fit);
  });

  return (
    <group ref={root}>
      <group ref={tilt}>
        <Core />

        <Orbit
          radius={1.55}
          tilt={[1.25, 0.25, 0]}
          speed={0.22}
          color={BLUE}
          segments={segments}
        />

        <Orbit
          radius={1.8}
          tilt={[1.75, -0.55, 0]}
          speed={-0.16}
          color={CYAN}
          segments={segments}
        />

        <Orbit
          radius={2.32}
          tilt={[0.55, 0.9, 0]}
          speed={0.1}
          color={BLUE}
          segments={segments}
        />

        <group ref={spin}>
          <Network
            quality={quality}
            pointerRef={pointerRef}
          />

          <Particles quality={quality} />
        </group>
      </group>
    </group>
  );
}

/**
 * Main WebGL scene.
 *
 * The scene runs only while visible.
 * If the WebGL context is lost, the parent can show its fallback.
 */
export default function HybridScene({
  quality,
  running,
  onReady,
  onLost,
}: {
  quality: Quality;
  running: boolean;
  onReady: () => void;
  onLost: () => void;
}) {
  const pointerRef = useRef<PointerState>({
    x: 0,
    y: 0,
    boost: 0,
  });

  useEffect(() => {
    // Mouse movement controls the scene orientation.
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }

      pointerRef.current.x =
        (event.clientX / window.innerWidth) * 2 - 1;

      pointerRef.current.y =
        (event.clientY / window.innerHeight) * 2 - 1;
    };

    // Touch interaction briefly accelerates data pulses.
    const down = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        pointerRef.current.boost = 1;
      }
    };

    window.addEventListener(
      "pointermove",
      move,
      { passive: true }
    );

    window.addEventListener(
      "pointerdown",
      down,
      { passive: true }
    );

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
    };
  }, []);

  return (
    <Canvas
      aria-hidden="true"
      frameloop={running ? "always" : "never"}
      dpr={[1, settings[quality].dpr]}
      camera={{
        position: [0, 0, 6.4],
        fov: 45,
      }}
      gl={{
        alpha: true,
        antialias: quality === "high",
        powerPreference: "low-power",
      }}
      style={{
        pointerEvents: "none",
        touchAction: "pan-y",
      }}
      onCreated={({ gl }) => {
        const handleContextLost = (
          event: Event
        ) => {
          event.preventDefault();
          onLost();
        };

        gl.domElement.addEventListener(
          "webglcontextlost",
          handleContextLost,
          { once: true }
        );

        onReady();
      }}
    >
      <ambientLight intensity={0.5} />

      <pointLight
        position={[3, 3, 4]}
        intensity={30}
        color={BLUE}
      />

      <pointLight
        position={[-4, -2, 2]}
        intensity={20}
        color={CYAN}
      />

      <Rig
        quality={quality}
        pointerRef={pointerRef}
      />
    </Canvas>
  );
}
