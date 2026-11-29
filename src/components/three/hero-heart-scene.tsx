"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

function useHeartGeometry() {
  return useMemo(() => {
    const x = 0;
    const y = 0;
    const s = new THREE.Shape();
    s.moveTo(x + 0.25, y + 0.25);
    s.bezierCurveTo(x + 0.25, y + 0.25, x + 0.2, y, x, y);
    s.bezierCurveTo(x - 0.3, y, x - 0.3, y + 0.35, x - 0.3, y + 0.35);
    s.bezierCurveTo(x - 0.3, y + 0.55, x - 0.15, y + 0.77, x + 0.25, y + 0.95);
    s.bezierCurveTo(x + 0.6, y + 0.77, x + 0.8, y + 0.55, x + 0.8, y + 0.35);
    s.bezierCurveTo(x + 0.8, y + 0.35, x + 0.8, y, x + 0.5, y);
    s.bezierCurveTo(x + 0.35, y, x + 0.25, y + 0.25, x + 0.25, y + 0.25);

    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.4,
      bevelEnabled: true,
      bevelThickness: 0.2,
      bevelSize: 0.15,
      bevelSegments: 4,
      curveSegments: 32,
    });
    geo.center();
    geo.computeVertexNormals();
    return geo;
  }, []);
}

function Heart() {
  const mesh = useRef<THREE.Mesh>(null);
  const tilt = useRef<THREE.Group>(null);
  const float = useRef<THREE.Group>(null);
  const geometry = useHeartGeometry();

  useFrame((state, delta) => {
    if (mesh.current) mesh.current.rotation.y += delta * 0.35;
    if (float.current) float.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.15;
    if (tilt.current) {
      const tx = -state.pointer.y * 0.3;
      const ty = state.pointer.x * 0.3;
      tilt.current.rotation.x = THREE.MathUtils.lerp(tilt.current.rotation.x, tx, 0.08);
      tilt.current.rotation.y = THREE.MathUtils.lerp(tilt.current.rotation.y, ty, 0.08);
    }
  });

  return (
    <group ref={tilt}>
      <group ref={float}>
        <mesh ref={mesh} geometry={geometry} scale={1.15}>
          <MeshTransmissionMaterial
            thickness={0.6}
            roughness={0.1}
            transmission={1}
            ior={1.4}
            iridescence={1}
            iridescenceIOR={1.3}
            chromaticAberration={0.6}
            backside
            color="#ff2d6f"
          />
        </mesh>
      </group>
    </group>
  );
}

export default function HeroHeartScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      fallback={<div />}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} />
      <directionalLight position={[-3, -2, 2]} intensity={0.6} color="#8b5cf6" />
      <pointLight position={[-4, -2, 3]} intensity={0.9} color="#ff6b9a" />
      <Heart />
    </Canvas>
  );
}