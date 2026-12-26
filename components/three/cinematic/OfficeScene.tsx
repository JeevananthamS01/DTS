"use client";

import { useFrame, useLoader } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

type SceneRef = React.MutableRefObject<{ value: number }>;
type GateRef = React.MutableRefObject<boolean>;

function Material({
  color,
  metalness = 0.2,
  roughness = 0.55,
  emissive,
  emissiveIntensity = 0,
}: {
  color: string;
  metalness?: number;
  roughness?: number;
  emissive?: string;
  emissiveIntensity?: number;
}) {
  return (
    <meshStandardMaterial
      color={color}
      metalness={metalness}
      roughness={roughness}
      emissive={emissive}
      emissiveIntensity={emissiveIntensity}
    />
  );
}

function LightLine({
  position,
  rotation,
  length = 4,
  color = "#f4f2ef",
  intensity = 1.5,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  length?: number;
  color?: string;
  intensity?: number;
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={[0.035, 0.025, length]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <pointLight
        position={[0, -0.08, 0]}
        color={color}
        intensity={intensity}
        distance={5}
      />
    </group>
  );
}

function WallPatterns() {
  return (
    <group>
      {Array.from({ length: 7 }, (_, index) => (
        <group key={index} position={[-4.1 + index * 1.36, 2.65, 7.15]}>
          <mesh rotation={[0, 0, index % 2 ? 0.55 : -0.55]}>
            <boxGeometry args={[0.035, 4.6, 0.035]} />
            <meshBasicMaterial color="#d9dce5" />
          </mesh>
          <mesh
            position={[0.27, 0, 0]}
            rotation={[0, 0, index % 2 ? -0.55 : 0.55]}
          >
            <boxGeometry args={[0.025, 4.6, 0.025]} />
            <meshBasicMaterial color="#777e8b" />
          </mesh>
          <pointLight
            position={[0, 0, 0.18]}
            color="#dce3f4"
            intensity={0.22}
            distance={2.2}
          />
        </group>
      ))}
      <LightLine position={[-4.7, 5.25, 7.1]} length={2.2} />
      <LightLine position={[4.7, 5.25, 7.1]} length={2.2} />
    </group>
  );
}

function EntryDoor({
  progressRef,
  gateOpenRef,
}: {
  progressRef: SceneRef;
  gateOpenRef: GateRef;
}) {
  const leaf = useRef<THREE.Group>(null);
  const frameGlow = useRef<THREE.MeshBasicMaterial>(null);
  useFrame(() => {
    const target = gateOpenRef.current ? 1 : 0;
    const open =
      THREE.MathUtils.smoothstep(target, 0, 1) *
      THREE.MathUtils.smoothstep(progressRef.current.value, 0, 0.045);
    if (leaf.current)
      leaf.current.rotation.y = THREE.MathUtils.damp(
        leaf.current.rotation.y,
        open * 1.48,
        4.5,
        0.016,
      );
    if (frameGlow.current)
      frameGlow.current.opacity = gateOpenRef.current ? 0.8 : 0.28;
  });
  return (
    <group>
      <mesh position={[-3.55, 1.7, 7.55]}>
        <boxGeometry args={[4.7, 3.4, 0.42]} />
        <Material color="#17191f" metalness={0.48} roughness={0.32} />
      </mesh>
      <mesh position={[3.55, 1.7, 7.55]}>
        <boxGeometry args={[4.7, 3.4, 0.42]} />
        <Material color="#17191f" metalness={0.48} roughness={0.32} />
      </mesh>
      <mesh position={[0, 3.35, 7.55]}>
        <boxGeometry args={[2.45, 0.22, 0.42]} />
        <Material color="#17191f" metalness={0.48} roughness={0.32} />
      </mesh>
      <mesh position={[-1.22, 1.62, 7.28]}>
        <boxGeometry args={[0.07, 3.25, 0.1]} />
        <meshBasicMaterial
          ref={frameGlow}
          color="#f4f2ef"
          transparent
          opacity={0.28}
        />
      </mesh>
      <mesh position={[1.22, 1.62, 7.28]}>
        <boxGeometry args={[0.07, 3.25, 0.1]} />
        <meshBasicMaterial color="#f4f2ef" />
      </mesh>
      <group ref={leaf} position={[-1.16, 0, 7.25]}>
        <mesh position={[1.16, 1.55, 0]} castShadow>
          <boxGeometry args={[2.32, 3.1, 0.18]} />
          <Material color="#101116" metalness={0.62} roughness={0.28} />
        </mesh>
        <mesh position={[1.16, 1.55, 0.105]}>
          <boxGeometry args={[1.94, 2.72, 0.035]} />
          <Material color="#1c1e25" metalness={0.45} roughness={0.3} />
        </mesh>
        {[0.55, 1.55, 2.55].map((y) => (
          <mesh key={y} position={[1.16, y, 0.13]}>
            <boxGeometry args={[1.72, 0.018, 0.018]} />
            <meshBasicMaterial color="#5d626d" />
          </mesh>
        ))}
        <mesh position={[1.92, 1.48, 0.19]}>
          <boxGeometry args={[0.045, 0.42, 0.06]} />
          <Material color="#c7cbd2" metalness={0.92} roughness={0.18} />
        </mesh>
      </group>
    </group>
  );
}

function DeskSetup({
  position,
  accent = "#f50a58",
}: {
  position: [number, number, number];
  accent?: string;
}) {
  return (
    <group position={position}>
      <mesh position={[0, 0.92, 0]} castShadow>
        <boxGeometry args={[2.25, 0.12, 0.95]} />
        <Material color="#171a21" metalness={0.7} roughness={0.28} />
      </mesh>
      {[-0.94, 0.94].map((x) => (
        <mesh key={x} position={[x, 0.46, 0]}>
          <boxGeometry args={[0.075, 0.9, 0.78]} />
          <Material color="#717783" metalness={0.82} roughness={0.22} />
        </mesh>
      ))}
      <mesh position={[0, 1.56, -0.28]}>
        <boxGeometry args={[1.08, 0.64, 0.075]} />
        <Material color="#080a0f" metalness={0.55} roughness={0.2} />
      </mesh>
      <mesh position={[0, 1.56, -0.235]}>
        <boxGeometry args={[0.96, 0.51, 0.012]} />
        <meshBasicMaterial color="#17202b" />
      </mesh>
      <mesh position={[0, 1.56, -0.225]}>
        <boxGeometry args={[0.035, 0.035, 0.01]} />
        <meshBasicMaterial color={accent} />
      </mesh>
      <mesh position={[0, 0.48, 0.9]}>
        <boxGeometry args={[0.72, 0.12, 0.72]} />
        <Material color="#171a21" />
      </mesh>
      <mesh position={[0, 0.9, 1.22]}>
        <boxGeometry args={[0.72, 0.72, 0.12]} />
        <Material color="#20242d" />
      </mesh>
      <mesh position={[0, 0.06, 0.25]}>
        <boxGeometry args={[0.12, 0.12, 0.12]} />
        <meshBasicMaterial color={accent} />
      </mesh>
    </group>
  );
}

function Cabin({
  position,
  index,
  progressRef,
}: {
  position: [number, number, number];
  index: number;
  progressRef: SceneRef;
}) {
  const glow = useRef<THREE.PointLight>(null);
  const accent = index % 2 === 0 ? "#f50a58" : "#d6e0f5";
  useFrame(() => {
    const start = 0.06 + index * 0.155;
    const visible = THREE.MathUtils.smoothstep(
      progressRef.current.value,
      start,
      start + 0.075,
    );
    if (glow.current) glow.current.intensity = visible * 2.1;
  });
  return (
    <group position={position}>
      <mesh position={[0, 2.45, 0]}>
        <boxGeometry args={[3.55, 4.8, 3.25]} />
        <meshPhysicalMaterial
          color="#10141d"
          roughness={0.16}
          metalness={0.25}
          transmission={0.34}
          transparent
          opacity={0.23}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, 0.035, 0]}>
        <boxGeometry args={[3.6, 0.07, 3.3]} />
        <Material color="#252a34" metalness={0.72} roughness={0.28} />
      </mesh>
      <mesh position={[0, 4.8, 0]}>
        <boxGeometry args={[3.6, 0.055, 3.3]} />
        <meshBasicMaterial color="#cbd2df" />
      </mesh>
      <mesh position={[-1.72, 2.4, 0]}>
        <boxGeometry args={[0.045, 4.8, 3.25]} />
        <meshBasicMaterial color="#d5dce8" />
      </mesh>
      <mesh position={[1.72, 2.4, 0]}>
        <boxGeometry args={[0.045, 4.8, 3.25]} />
        <meshBasicMaterial color="#d5dce8" />
      </mesh>
      <mesh position={[0, 4.65, 0]}>
        <boxGeometry args={[3.2, 0.025, 0.035]} />
        <meshBasicMaterial color={accent} />
      </mesh>
      <DeskSetup position={[0, 0, -0.35]} accent={accent} />
      <pointLight
        ref={glow}
        position={[0, 3.9, 0]}
        color={accent}
        intensity={0}
        distance={6}
      />
      <mesh position={[0, 0.1, 1.55]}>
        <boxGeometry args={[0.5, 0.12, 0.06]} />
        <meshBasicMaterial color="#dce3ed" />
      </mesh>
    </group>
  );
}

function GlassStudioDoor({ progressRef }: { progressRef: SceneRef }) {
  const door = useRef<THREE.Group>(null);
  useFrame(() => {
    const open = THREE.MathUtils.smoothstep(
      progressRef.current.value,
      0.79,
      0.88,
    );
    if (door.current)
      door.current.rotation.y = THREE.MathUtils.damp(
        door.current.rotation.y,
        open * -1.22,
        3.5,
        0.016,
      );
  });
  return (
    <group position={[0, 0, -18]}>
      <mesh position={[-3.6, 2.6, 0]}>
        <boxGeometry args={[0.08, 5.2, 0.12]} />
        <meshBasicMaterial color="#c9d3e2" />
      </mesh>
      <mesh position={[3.6, 2.6, 0]}>
        <boxGeometry args={[0.08, 5.2, 0.12]} />
        <meshBasicMaterial color="#c9d3e2" />
      </mesh>
      <mesh position={[0, 5.2, 0]}>
        <boxGeometry args={[7.2, 0.07, 0.12]} />
        <meshBasicMaterial color="#c9d3e2" />
      </mesh>
      <group ref={door} position={[-1.7, 0, 0.04]}>
        <mesh position={[1.7, 2.55, 0]}>
          <boxGeometry args={[3.4, 5.1, 0.055]} />
          <meshPhysicalMaterial
            color="#9ba8bc"
            roughness={0.08}
            metalness={0.12}
            transmission={0.78}
            transparent
            opacity={0.34}
          />
        </mesh>
        <mesh position={[3.05, 2.5, 0.06]}>
          <boxGeometry args={[0.035, 0.8, 0.06]} />
          <Material color="#d5dce8" metalness={0.9} roughness={0.16} />
        </mesh>
      </group>
      <LightLine
        position={[-3.45, 4.95, 0.15]}
        length={4.9}
        color="#f2f4fa"
        intensity={1.1}
      />
      <LightLine
        position={[3.45, 4.95, 0.15]}
        length={4.9}
        color="#f2f4fa"
        intensity={1.1}
      />
    </group>
  );
}

function GraniteLogoWall({ logoRevealRef }: { logoRevealRef: SceneRef }) {
  const texture = useLoader(THREE.TextureLoader, "/dts-logo.webp");
  const logoMaterial = useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    return new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      toneMapped: false,
      opacity: 0,
    });
  }, [texture]);
  const wallGlow = useRef<THREE.PointLight>(null);
  const edgeMaterial = useRef<THREE.MeshStandardMaterial>(null);
  useFrame(() => {
    const reveal = THREE.MathUtils.smoothstep(
      logoRevealRef.current.value,
      0,
      1,
    );
    logoMaterial.opacity = reveal;
    if (wallGlow.current) wallGlow.current.intensity = reveal * 8;
    if (edgeMaterial.current)
      edgeMaterial.current.emissiveIntensity = reveal * 0.55;
  });
  return (
    <group position={[0, 3.1, -27.2]}>
      <mesh position={[0, 0, -0.18]}>
        <boxGeometry args={[10.5, 6.2, 0.45]} />
        <meshStandardMaterial
          color="#24252b"
          metalness={0.38}
          roughness={0.3}
        />
      </mesh>
      {Array.from({ length: 11 }, (_, i) => (
        <mesh key={i} position={[-4.8 + i * 0.96, 0, 0.055]}>
          <boxGeometry args={[0.018, 5.8, 0.018]} />
          <meshBasicMaterial color="#555861" />
        </mesh>
      ))}
      <mesh position={[0, 0, 0.09]}>
        <boxGeometry args={[6.9, 2.9, 0.12]} />
        <meshStandardMaterial
          ref={edgeMaterial}
          color="#17191f"
          metalness={0.8}
          roughness={0.2}
          emissive="#f50a58"
          emissiveIntensity={0}
        />
      </mesh>
      <mesh position={[0, 0, 0.17]}>
        <planeGeometry args={[5.6, 2.02]} />
        <primitive object={logoMaterial} attach="material" />
      </mesh>
      <mesh position={[0, -1.85, 0.08]}>
        <boxGeometry args={[7.4, 0.035, 0.04]} />
        <meshBasicMaterial color="#f50a58" />
      </mesh>
      <pointLight
        ref={wallGlow}
        position={[0, 0, 1.1]}
        color="#f50a58"
        intensity={0}
        distance={11}
      />
      <LightLine
        position={[-4.1, 2.45, 0.2]}
        length={5.4}
        color="#f4f2ef"
        intensity={1.6}
      />
      <LightLine
        position={[4.1, 2.45, 0.2]}
        length={5.4}
        color="#f4f2ef"
        intensity={1.6}
      />
    </group>
  );
}

function RoomArchitecture({
  progressRef,
  gateOpenRef,
  logoRevealRef,
}: {
  progressRef: SceneRef;
  gateOpenRef: GateRef;
  logoRevealRef: SceneRef;
}) {
  const ceilingLight = useRef<THREE.PointLight>(null);
  useFrame(() => {
    const p = progressRef.current.value;
    if (ceilingLight.current)
      ceilingLight.current.intensity =
        1.2 + THREE.MathUtils.smoothstep(p, 0.05, 0.7) * 2.2;
  });
  const cabins: [number, number, number][] = [
    [-2.55, 0, 2.2],
    [2.55, 0, -2.4],
    [-2.55, 0, -7.1],
    [2.55, 0, -11.8],
  ];
  return (
    <group>
      <mesh position={[0, -0.18, -8]} receiveShadow>
        <boxGeometry args={[13.5, 0.35, 36]} />
        <Material color="#15171e" metalness={0.55} roughness={0.25} />
      </mesh>
      <mesh position={[0, 5.9, -8]}>
        <boxGeometry args={[13.5, 0.25, 36]} />
        <Material color="#101116" metalness={0.32} roughness={0.5} />
      </mesh>
      <mesh position={[-6.75, 2.8, -8]}>
        <boxGeometry args={[0.22, 5.8, 36]} />
        <Material color="#20232b" metalness={0.45} roughness={0.34} />
      </mesh>
      <mesh position={[6.75, 2.8, -8]}>
        <boxGeometry args={[0.22, 5.8, 36]} />
        <Material color="#20232b" metalness={0.45} roughness={0.34} />
      </mesh>
      <mesh position={[0, 2.8, -26]}>
        <boxGeometry args={[13.5, 5.8, 0.35]} />
        <Material color="#22242b" metalness={0.58} roughness={0.32} />
      </mesh>
      <LightLine
        position={[-5.9, 5.45, -7]}
        length={29}
        color="#f1eee9"
        intensity={2.4}
      />
      <LightLine
        position={[5.9, 5.45, -7]}
        length={29}
        color="#f1eee9"
        intensity={2.4}
      />
      {[-3.7, 0, 3.7].map((x, i) => (
        <LightLine
          key={x}
          position={[x, 5.5, -6]}
          length={22}
          color={i === 1 ? "#f50a58" : "#dce3ed"}
          intensity={1.5}
        />
      ))}
      {[-4.8, 4.8].map((x) => (
        <mesh key={x} position={[x, 2.7, -7]}>
          <boxGeometry args={[0.045, 5.3, 29]} />
          <meshBasicMaterial color="#5d6470" />
        </mesh>
      ))}
      <EntryDoor progressRef={progressRef} gateOpenRef={gateOpenRef} />
      <WallPatterns />
      {cabins.map((position, index) => (
        <Cabin
          key={index}
          position={position}
          index={index}
          progressRef={progressRef}
        />
      ))}
      <GlassStudioDoor progressRef={progressRef} />
      <mesh position={[0, 2.7, -22.2]}>
        <boxGeometry args={[10.5, 5.3, 0.08]} />
        <meshPhysicalMaterial
          color="#141923"
          roughness={0.12}
          metalness={0.15}
          transmission={0.55}
          transparent
          opacity={0.2}
        />
      </mesh>
      <GraniteLogoWall logoRevealRef={logoRevealRef} />
      <pointLight
        ref={ceilingLight}
        position={[0, 5.2, -6]}
        color="#e9e6e2"
        intensity={1.2}
        distance={28}
      />
      <pointLight
        position={[0, 3.7, 7]}
        color="#f50a58"
        intensity={0.45}
        distance={8}
      />
    </group>
  );
}

export function OfficeScene({
  progressRef,
  gateOpenRef,
  logoRevealRef,
}: {
  progressRef: SceneRef;
  gateOpenRef: GateRef;
  logoRevealRef: SceneRef;
}) {
  const cameraTarget = useRef(new THREE.Vector3());
  const lookTarget = useRef(new THREE.Vector3());
  useFrame(({ camera }, delta) => {
    const p = THREE.MathUtils.clamp(progressRef.current.value, 0, 1);
    const points = [
      { z: 13.5, x: 0, y: 1.7, lookZ: 6.4 },
      { z: 4.5, x: 0, y: 1.75, lookZ: -1.2 },
      { z: 0.2, x: -2.1, y: 1.72, lookZ: -3.2 },
      { z: -4.1, x: 2.0, y: 1.72, lookZ: -7.5 },
      { z: -8.7, x: -2.0, y: 1.72, lookZ: -12 },
      { z: -13.1, x: 2.0, y: 1.72, lookZ: -16 },
      { z: -17.1, x: 0, y: 1.78, lookZ: -19.8 },
      { z: -21.2, x: 0, y: 1.82, lookZ: -25.8 },
      { z: -23.2, x: 0, y: 1.82, lookZ: -27.1 },
    ];
    const scaled = p * (points.length - 1);
    const index = Math.min(Math.floor(scaled), points.length - 2);
    const blend = THREE.MathUtils.smoothstep(scaled - index, 0, 1);
    const a = points[index];
    const b = points[index + 1];
    const x = THREE.MathUtils.lerp(a.x, b.x, blend);
    const y = THREE.MathUtils.lerp(a.y, b.y, blend);
    const z = THREE.MathUtils.lerp(a.z, b.z, blend);
    const lookZ = THREE.MathUtils.lerp(a.lookZ, b.lookZ, blend);
    camera.position.lerp(
      cameraTarget.current.set(x, y, z),
      1 - Math.exp(-delta * 4.5),
    );
    camera.lookAt(lookTarget.current.set(x * 0.25, 2.35, lookZ));
  });
  return (
    <>
      <color attach="background" args={["#08090d"]} />
      <fog attach="fog" args={["#08090d", 20, 43]} />
      <ambientLight intensity={0.42} color="#cbd0dc" />
      <directionalLight
        position={[-5, 8, 8]}
        intensity={1.35}
        color="#f0e9e1"
        castShadow
      />
      <RoomArchitecture
        progressRef={progressRef}
        gateOpenRef={gateOpenRef}
        logoRevealRef={logoRevealRef}
      />
    </>
  );
}
