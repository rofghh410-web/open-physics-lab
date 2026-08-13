// Instrumented Observatory direction: the 3D viewport is the experiment theatre, with observable vectors and measured depth.

import { Html, Line, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import {
  ExperimentId,
  PhysicsParams,
  getCollisionPositions,
  getFieldProbe,
  getOrbitPosition,
  getProjectilePosition,
} from "@/lib/physics";

type SimulationCanvasProps = {
  experiment: ExperimentId;
  params: PhysicsParams;
  time: number;
  paused: boolean;
  onStep: (delta: number) => void;
};

function BootClock({ paused, onStep }: Pick<SimulationCanvasProps, "paused" | "onStep">) {
  useFrame((_, delta) => {
    if (!paused) onStep(Math.min(delta, 0.045));
  });
  return null;
}

function LabFloor() {
  return (
    <>
      <gridHelper args={[16, 16, "#1d4264", "#0f2036"]} position={[0, -1.05, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.07, 0]}>
        <planeGeometry args={[18, 18]} />
        <meshBasicMaterial color="#07101e" transparent opacity={0.65} />
      </mesh>
      <Line points={[[-6, -1, 0], [6, -1, 0]]} color="#F6B84A" transparent opacity={0.32} lineWidth={1} />
    </>
  );
}

function AxisLegend() {
  return (
    <group position={[-5.1, -0.62, 2.4]}>
      <Line points={[[0, 0, 0], [0.65, 0, 0]]} color="#F6B84A" lineWidth={2} />
      <Line points={[[0, 0, 0], [0, 0.65, 0]]} color="#58D8C2" lineWidth={2} />
      <Line points={[[0, 0, 0], [0, 0, 0.65]]} color="#6E9BFF" lineWidth={2} />
      <Html distanceFactor={9} position={[0.75, 0, 0]}><span className="scene-label scene-label-amber">x</span></Html>
      <Html distanceFactor={9} position={[0, 0.75, 0]}><span className="scene-label scene-label-teal">y</span></Html>
      <Html distanceFactor={9} position={[0, 0, 0.75]}><span className="scene-label scene-label-blue">z</span></Html>
    </group>
  );
}

function Vector({ start, end, color, label }: { start: [number, number, number]; end: [number, number, number]; color: string; label?: string }) {
  const direction = new THREE.Vector3(...end).sub(new THREE.Vector3(...start));
  const length = direction.length();
  const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  return (
    <group position={start} quaternion={quaternion}>
      <mesh position={[0, length / 2, 0]}>
        <cylinderGeometry args={[0.018, 0.018, length, 8]} />
        <meshBasicMaterial color={color} transparent opacity={0.82} />
      </mesh>
      <mesh position={[0, length, 0]} rotation={[0, 0, Math.PI]}>
        <coneGeometry args={[0.08, 0.18, 8]} />
        <meshBasicMaterial color={color} />
      </mesh>
      {label && <Html distanceFactor={8} position={[0.12, length * 0.62, 0]}><span className="scene-label" style={{ color }}>{label}</span></Html>}
    </group>
  );
}

function OrbitScene({ time, params }: { time: number; params: PhysicsParams }) {
  const orbit = getOrbitPosition(time, params);
  const path = useMemo(() => Array.from({ length: 96 }, (_, i) => {
    const theta = (i / 95) * Math.PI * 2;
    const radius = 2.7 + params.mass * 0.08;
    return [Math.cos(theta) * radius, Math.sin(theta) * radius * 0.7, Math.sin(theta) * radius * 0.65] as [number, number, number];
  }), [params.mass]);
  return (
    <group>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.72, 48, 48]} />
        <meshStandardMaterial color="#294d88" emissive="#122848" emissiveIntensity={1.4} roughness={0.28} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0]} scale={1.13}>
        <sphereGeometry args={[0.72, 32, 32]} />
        <meshBasicMaterial color="#5e8ff0" transparent opacity={0.12} wireframe />
      </mesh>
      <Line points={path} color="#F6B84A" transparent opacity={0.66} lineWidth={1.2} />
      <mesh position={[orbit.x, orbit.y, orbit.z]}>
        <sphereGeometry args={[0.28, 32, 32]} />
        <meshStandardMaterial color="#F6B84A" emissive="#8f5c16" emissiveIntensity={1.3} roughness={0.22} metalness={0.45} />
      </mesh>
      <Vector start={[orbit.x, orbit.y, orbit.z]} end={[orbit.x - Math.sin(time * 0.42) * 0.8, orbit.y + Math.cos(time * 0.42) * 0.8, orbit.z]} color="#58D8C2" label="v" />
      <Vector start={[orbit.x, orbit.y, orbit.z]} end={[orbit.x * 0.72, orbit.y * 0.72, orbit.z * 0.72]} color="#F6B84A" label="Fᵍ" />
      <Html distanceFactor={7} position={[-0.4, 1.05, 0]}><span className="scene-label scene-label-muted">M = 5.97 × 10²⁴ kg</span></Html>
      <Html distanceFactor={7} position={[orbit.x + 0.3, orbit.y + 0.35, orbit.z]}><span className="scene-label scene-label-amber">satellite</span></Html>
    </group>
  );
}

function ProjectileScene({ time, params }: { time: number; params: PhysicsParams }) {
  const projectile = getProjectilePosition(time, params);
  const path = useMemo(() => Array.from({ length: 52 }, (_, i) => {
    const angle = (params.angle * Math.PI) / 180;
    const t = (i / 51) * projectile.flightTime;
    const x = -4.5 + params.velocity * Math.cos(angle) * t * 0.48;
    const y = Math.max(-0.8, -0.8 + params.velocity * Math.sin(angle) * t * 0.48 - 0.5 * params.gravity * t * t * 0.12);
    return [x, y, 0] as [number, number, number];
  }), [params.angle, params.gravity, params.velocity, projectile.flightTime]);
  return (
    <group>
      <mesh position={[-4.6, -0.72, 0]} rotation={[0, 0, Math.PI / 2 - (params.angle * Math.PI) / 180]}>
        <cylinderGeometry args={[0.18, 0.18, 1.2, 24]} />
        <meshStandardMaterial color="#354f78" metalness={0.5} roughness={0.24} />
      </mesh>
      <Line points={path} color="#58D8C2" transparent opacity={0.7} lineWidth={1.4} />
      <mesh position={[projectile.x, projectile.y, projectile.z]}>
        <sphereGeometry args={[0.23, 32, 32]} />
        <meshStandardMaterial color="#F6B84A" emissive="#6e4914" emissiveIntensity={1.1} roughness={0.22} metalness={0.45} />
      </mesh>
      <Vector start={[projectile.x, projectile.y, 0]} end={[projectile.x + projectile.vx * 0.12, projectile.y + projectile.vy * 0.12, 0]} color="#F6B84A" label="v" />
      <Vector start={[projectile.x, projectile.y, 0]} end={[projectile.x, projectile.y - 0.65, 0]} color="#E97668" label="g" />
      <Html distanceFactor={7} position={[-4.3, -0.2, 0]}><span className="scene-label scene-label-muted">θ = {params.angle.toFixed(0)}°</span></Html>
      <Html distanceFactor={7} position={[projectile.x + 0.25, projectile.y + 0.35, 0]}><span className="scene-label scene-label-teal">probe</span></Html>
    </group>
  );
}

function CollisionScene({ time, params }: { time: number; params: PhysicsParams }) {
  const collision = getCollisionPositions(time, params);
  return (
    <group>
      <mesh position={[collision.left, -0.58, 0]}>
        <sphereGeometry args={[0.5, 40, 40]} />
        <meshStandardMaterial color="#5e8ff0" emissive="#1c3e7e" emissiveIntensity={1.2} metalness={0.5} roughness={0.2} />
      </mesh>
      <mesh position={[collision.right, -0.58, 0]}>
        <sphereGeometry args={[0.5, 40, 40]} />
        <meshStandardMaterial color="#F6B84A" emissive="#7a4e15" emissiveIntensity={1.2} metalness={0.5} roughness={0.2} />
      </mesh>
      <Line points={[[collision.left, -0.58, 0], [collision.left - 1.3, -0.58, 0]]} color="#6E9BFF" transparent opacity={0.55} lineWidth={1.8} />
      <Line points={[[collision.right, -0.58, 0], [collision.right + 1.2, -0.58, 0]]} color="#F6B84A" transparent opacity={0.55} lineWidth={1.8} />
      <Vector start={[collision.left, -0.58, 0]} end={[collision.left - 1.0, -0.58, 0]} color="#6E9BFF" label="p₁" />
      <Vector start={[collision.right, -0.58, 0]} end={[collision.right + 0.85, -0.58, 0]} color="#F6B84A" label="p₂" />
      <Html distanceFactor={7} position={[-0.55, 0.5, 0]}><span className="scene-label scene-label-muted">CONTACT / Δt = 0.018 s</span></Html>
    </group>
  );
}

function FieldsScene({ time, params }: { time: number; params: PhysicsParams }) {
  const probe = getFieldProbe(time, params);
  const fieldLines = useMemo(() => Array.from({ length: 10 }, (_, lineIndex) => {
    const y = -0.65 + lineIndex * 0.16;
    return Array.from({ length: 24 }, (_, i) => {
      const x = -3.2 + i * 0.28;
      const z = Math.sin(i * 0.32 + lineIndex * 0.44) * 0.5 + y * 0.1;
      return [x, y, z] as [number, number, number];
    });
  }), []);
  return (
    <group>
      <mesh position={[-1.2, -0.1, 0]}>
        <sphereGeometry args={[0.46, 32, 32]} />
        <meshStandardMaterial color="#E97668" emissive="#6d251e" emissiveIntensity={1.5} roughness={0.18} />
      </mesh>
      <mesh position={[1.5, 0.2, 0]}>
        <sphereGeometry args={[0.42, 32, 32]} />
        <meshStandardMaterial color="#6E9BFF" emissive="#1f3e82" emissiveIntensity={1.25} roughness={0.2} />
      </mesh>
      {fieldLines.map((line, index) => <Line key={index} points={line} color={index % 2 ? "#58D8C2" : "#6E9BFF"} transparent opacity={0.38} lineWidth={1} />)}
      <mesh position={[probe.x, probe.y, probe.z]}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial color="#F6B84A" emissive="#B16C10" emissiveIntensity={1.6} metalness={0.3} roughness={0.18} />
      </mesh>
      <Vector start={[probe.x, probe.y, probe.z]} end={[probe.x + 0.55, probe.y + 0.1, probe.z + 0.2]} color="#F6B84A" label="E" />
      <Html distanceFactor={7} position={[-1.55, 0.7, 0]}><span className="scene-label scene-label-muted">+q</span></Html>
      <Html distanceFactor={7} position={[1.2, 0.82, 0]}><span className="scene-label scene-label-muted">−q</span></Html>
    </group>
  );
}

function SceneContent({ experiment, params, time }: Omit<SimulationCanvasProps, "paused" | "onStep">) {
  return (
    <>
      <color attach="background" args={["#07101e"]} />
      <fog attach="fog" args={["#07101e", 8, 22]} />
      <ambientLight intensity={0.55} color="#8fa9ce" />
      <directionalLight position={[3, 5, 4]} intensity={2.2} color="#dfe8ff" />
      <pointLight position={[-3, 2, 3]} intensity={8} distance={10} color="#F6B84A" />
      <LabFloor />
      <AxisLegend />
      {experiment === "orbit" && <OrbitScene time={time} params={params} />}
      {experiment === "projectile" && <ProjectileScene time={time} params={params} />}
      {experiment === "collision" && <CollisionScene time={time} params={params} />}
      {experiment === "fields" && <FieldsScene time={time} params={params} />}
    </>
  );
}

export default function SimulationCanvas({ experiment, params, time, paused, onStep }: SimulationCanvasProps) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 2.2, 9.2], fov: 38 }} gl={{ antialias: true }}>
      <BootClock paused={paused} onStep={onStep} />
      <SceneContent experiment={experiment} params={params} time={time} />
      <OrbitControls enablePan={false} minDistance={5.2} maxDistance={12} minPolarAngle={Math.PI * 0.26} maxPolarAngle={Math.PI * 0.7} target={[0, -0.1, 0]} />
    </Canvas>
  );
}
