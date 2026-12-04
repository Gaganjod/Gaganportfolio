"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, Line } from "@react-three/drei";
import * as THREE from "three";

interface EquilibriumProps {
  reducedMotion: boolean;
}

function SystemsSculpture({ reducedMotion }: EquilibriumProps) {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const cobaltArcRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const barsRef = useRef<Array<THREE.Mesh | null>>([]);

  const pillarSpecs = useMemo(
    () => [
      { x: 1.48, y: -1.35, z: -0.35, baseHeight: 0.45, phase: 0.0 },
      { x: 1.72, y: -1.35, z: -0.25, baseHeight: 0.85, phase: 0.8 },
      { x: 1.96, y: -1.35, z: -0.15, baseHeight: 1.35, phase: 1.6 },
      { x: 2.2, y: -1.35, z: -0.05, baseHeight: 1.95, phase: 2.4 },
    ],
    []
  );

  const trajectoryPoints = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.15, -1.25, -0.35),
      new THREE.Vector3(-1.35, -0.55, 0.05),
      new THREE.Vector3(-0.35, 0.15, 0.35),
      new THREE.Vector3(0.95, 0.85, 0.2),
      new THREE.Vector3(2.15, 1.55, -0.2),
    ]);
    return curve.getPoints(56);
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const elapsed = state.clock.elapsedTime;
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        pointerX * 0.28 + Math.sin(elapsed * 0.25) * 0.1,
        0.045
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -pointerY * 0.2 + 0.08,
        0.045
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.14;
      coreRef.current.rotation.x += delta * 0.06;
    }

    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.08;
      wireRef.current.rotation.z += delta * 0.05;
    }

    if (cobaltArcRef.current) {
      cobaltArcRef.current.rotation.z += delta * 0.24;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= delta * 0.09;
    }

    barsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const spec = pillarSpecs[idx];
      const wave = 1 + Math.sin(elapsed * 1.15 + spec.phase) * 0.12;
      mesh.scale.y = wave;
    });
  });

  const sculptureContent = (
    <group ref={rootRef} position={[0, 0, -0.25]}>
      {/* Central Obsidian Metallic Icosahedron Core */}
      <mesh ref={coreRef} rotation={[0.32, 0.45, 0.1]}>
        <icosahedronGeometry args={[1.38, 0]} />
        <meshStandardMaterial
          color="#131312"
          metalness={0.86}
          roughness={0.22}
          flatShading
        />
      </mesh>

      {/* Outer champagne architectural wireframe cage */}
      <mesh ref={wireRef} rotation={[0.18, 0.28, 0]}>
        <icosahedronGeometry args={[1.68, 0]} />
        <meshStandardMaterial
          color="#b8b2a6"
          wireframe
          transparent
          opacity={0.28}
          roughness={0.3}
          metalness={0.9}
        />
      </mesh>

      {/* Primary brushed champagne precision orbital ring */}
      <mesh ref={outerRingRef} rotation={[-0.48, 0.28, 0.18]}>
        <torusGeometry args={[2.38, 0.018, 18, 140]} />
        <meshStandardMaterial color="#b8b2a6" metalness={0.92} roughness={0.22} />
      </mesh>

      {/* Secondary slate structural ring */}
      <mesh rotation={[0.68, -0.42, 0.12]}>
        <torusGeometry args={[2.08, 0.016, 18, 140]} />
        <meshStandardMaterial color="#2f2e2b" metalness={0.84} roughness={0.3} />
      </mesh>

      {/* Selective electric blue kinetic orbital arc */}
      <mesh ref={cobaltArcRef} rotation={[0.38, 0.45, 0.35]}>
        <torusGeometry args={[1.95, 0.02, 16, 128, Math.PI * 1.38]} />
        <meshStandardMaterial
          color="#1f5eff"
          emissive="#1f5eff"
          emissiveIntensity={1.15}
          metalness={0.5}
          roughness={0.2}
        />
      </mesh>

      {/* Stepped architectural telemetry bars */}
      {pillarSpecs.map((spec, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            barsRef.current[idx] = el;
          }}
          position={[spec.x, spec.y + spec.baseHeight * 0.5, spec.z]}
        >
          <boxGeometry args={[0.16, spec.baseHeight, 0.16]} />
          <meshStandardMaterial
            color={idx === 3 ? "#1f5eff" : idx % 2 === 0 ? "#b8b2a6" : "#222220"}
            emissive={idx === 3 ? "#1f5eff" : "#000000"}
            emissiveIntensity={idx === 3 ? 0.65 : 0}
            metalness={0.88}
            roughness={0.24}
          />
        </mesh>
      ))}

      {/* Ascending trajectory spline */}
      <Line
        points={trajectoryPoints}
        color="#1f5eff"
        lineWidth={1.5}
        transparent
        opacity={0.78}
      />

      {/* Calibrated orbital nodes */}
      {[
        [-2.15, -1.25, -0.35],
        [2.15, 1.55, -0.2],
        [-1.85, 1.15, 0.25],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <sphereGeometry args={[0.06, 18, 18]} />
          <meshStandardMaterial
            color={i === 1 ? "#1f5eff" : "#f5f3ee"}
            emissive={i === 1 ? "#1f5eff" : "#000000"}
            emissiveIntensity={i === 1 ? 1.3 : 0}
            metalness={0.78}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );

  if (reducedMotion) {
    return sculptureContent;
  }

  return (
    <Float speed={1.25} rotationIntensity={0.14} floatIntensity={0.24}>
      {sculptureContent}
    </Float>
  );
}

export default function HeroCanvas({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.05, 6.4], fov: 38 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 6, 4]} intensity={2.1} color="#f5f3ee" />
      <directionalLight position={[-4, -2, -3]} intensity={1.0} color="#1f5eff" />
      <pointLight position={[2.4, 1.8, 3.2]} intensity={1.25} color="#b8b2a6" />

      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#f5f3ee"
          position={[0, 4, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.7}
          color="#b8b2a6"
          position={[-5, 1, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[6, 3, 1]}
        />
        <Lightformer
          form="ring"
          intensity={2.9}
          color="#1f5eff"
          position={[4, -1.5, -2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={3.5}
        />
      </Environment>

      <SystemsSculpture reducedMotion={reducedMotion} />
    </Canvas>
  );
}
