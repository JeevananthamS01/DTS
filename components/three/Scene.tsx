
"use client";

import { Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function createParticlePositions(count: number) {
  const positions = new Float32Array(count * 3);

  for (let index = 0; index < count; index += 1) {
    const y = 1 - (index / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const angle = Math.PI * (3 - Math.sqrt(5)) * index;
    const distance = 4 + Math.random() * 5;

    positions[index * 3] = Math.cos(angle) * radius * distance;
    positions[index * 3 + 1] = y * distance;
    positions[index * 3 + 2] = Math.sin(angle) * radius * distance;
  }

  return positions;
}

export function Scene() {
  const crystalRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(
    () => createParticlePositions(900),
    [],
  );

  useFrame(({ pointer, clock }, delta) => {
    if (crystalRef.current) {
      crystalRef.current.rotation.y += delta * 0.22;

      crystalRef.current.rotation.x = THREE.MathUtils.lerp(
        crystalRef.current.rotation.x,
        -pointer.y * 0.3,
        0.05,
      );

      crystalRef.current.position.x = THREE.MathUtils.lerp(
        crystalRef.current.position.x,
        1.8 + pointer.x * 0.35,
        0.05,
      );

      crystalRef.current.scale.setScalar(
        1 + Math.sin(clock.elapsedTime) * 0.025,
      );
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y -= delta * 0.018;
    }
  });

  return (
    <>
      <ambientLight intensity={0.65} />

      <pointLight
        position={[4, 3, 4]}
        intensity={75}
        color="#ff1760"
      />

      <pointLight
        position={[-4, -2, 3]}
        intensity={55}
        color="#7b4dff"
      />

      <group ref={crystalRef} position={[1.8, 0, 0]}>
        {/* Outer wireframe */}
        <mesh>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshBasicMaterial
            wireframe
            color="#ff1760"
            transparent
            opacity={0.3}
          />
        </mesh>

        {/* Inner wireframe detail */}
        <mesh>
          <icosahedronGeometry args={[1.48, 0]} />
          <meshBasicMaterial
            wireframe
            color="#7b4dff"
            transparent
            opacity={0.18}
          />
        </mesh>

        {/* DTS 3D text */}
        <group position={[0, 0, 0.1]}>
          <Text
            fontSize={0.9}
            anchorX="center"
            anchorY="middle"
            textAlign="center"
            position={[0, 0, -0.12]}
            color="#7b164b"
            letterSpacing={-0.06}
            fontWeight={900}
          >
            DTS
          </Text>

          <Text
            fontSize={0.9}
            anchorX="center"
            anchorY="middle"
            textAlign="center"
            color="#ff1760"
            letterSpacing={-0.06}
            fontWeight={900}
            outlineWidth={0.012}
            outlineColor="#ffd1df"
          >
            DTS
          </Text>
        </group>
      </group>

      {/* Floating particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>

        <pointsMaterial
          size={0.018}
          color="#ffd1df"
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>
    </>
  );
}
