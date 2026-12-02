import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

// The WebGL scene needs concrete colors; these mirror the electric-blue brand tokens.
const PALETTE = { core: "#1f5fe0", edge: "#7cc8ff", node: "#cfe0ff", violet: "#7d6bff" } as const;
const pointer = { x: 0, y: 0 };

function buildNetwork(count: number) {
  const points: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    points.push(new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r).multiplyScalar(2.35));
  }
  const positions = new Float32Array(points.flatMap((p) => [p.x, p.y, p.z]));
  const lines: number[] = [];
  points.forEach((p, i) => {
    points
      .map((q, j) => ({ j, d: p.distanceTo(q) }))
      .filter((item) => item.j > i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)
      .forEach(({ j }) => {
        const q = points[j];
        if (q) lines.push(p.x, p.y, p.z, q.x, q.y, q.z);
      });
  });
  return { positions, lines: new Float32Array(lines) };
}

function Structure({ reduced, compact }: { reduced: boolean; compact: boolean }) {
  const spin = useRef<THREE.Group>(null);
  const tilt = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const network = useMemo(() => buildNetwork(compact ? 46 : 78), [compact]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const ease = 1 - Math.exp(-3 * dt);
    if (spin.current && !reduced) spin.current.rotation.y += dt * 0.12;
    if (ring.current && !reduced) ring.current.rotation.z -= dt * 0.18;
    const group = tilt.current;
    if (!group) return;
    const scroll = Math.min(window.scrollY / window.innerHeight, 1);
    group.rotation.x += (pointer.y * 0.25 + scroll * 0.35 - group.rotation.x) * ease;
    group.rotation.y += (pointer.x * 0.35 - group.rotation.y) * ease;
    group.position.y += (-scroll * 0.8 - group.position.y) * ease;
  });

  return (
    <group ref={tilt}>
      <group ref={spin}>
        <mesh>
          <icosahedronGeometry args={[1.18, 1]} />
          <meshStandardMaterial color={PALETTE.core} metalness={0.75} roughness={0.22} flatShading />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.55, 1]} />
          <meshBasicMaterial color={PALETTE.edge} wireframe transparent opacity={0.22} />
        </mesh>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[network.positions, 3]} />
          </bufferGeometry>
          <pointsMaterial color={PALETTE.node} size={0.055} sizeAttenuation />
        </points>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[network.lines, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color={PALETTE.edge} transparent opacity={0.2} />
        </lineSegments>
      </group>
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[2.9, 0.008, 8, 160]} />
        <meshBasicMaterial color={PALETTE.violet} transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

export default function Scene3D({ compact, reduced, onReady }: { compact: boolean; reduced: boolean; onReady: () => void }) {
  useEffect(() => {
    const move = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <Canvas
      dpr={[1, compact ? 1.25 : 1.75]}
      camera={{ position: [0, 0, compact ? 7.2 : 6.4], fov: 45 }}
      gl={{ antialias: !compact, alpha: true, powerPreference: "high-performance" }}
      onCreated={onReady}
      aria-hidden
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} color={PALETTE.edge} />
      <pointLight position={[-4, -2, 2]} intensity={20} color={PALETTE.violet} />
      <Environment resolution={64}>
        <Lightformer intensity={2} position={[0, 5, 0]} scale={[10, 10, 1]} />
        <Lightformer intensity={1.2} color={PALETTE.edge} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[20, 1, 1]} />
      </Environment>
      <Structure reduced={reduced} compact={compact} />
    </Canvas>
  );
}