"use client";

import { Suspense, memo, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import type { MotionValue } from "framer-motion";

/* D Cakes · Live 3D cake atelier
   A real WebGL cake rendered with physically-based materials:
   sheened ivory frosting, clearcoat Belgian ganache, metallic gold,
   glass-like berries and studio lightformers. Layer placement is
   driven by the hero's scroll progress, so the cake is built in 3D
   as the guest scrolls. */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/* Material recipes */
const IVORY = {
  color: "#fff8ea",
  roughness: 0.52,
  clearcoat: 0.4,
  clearcoatRoughness: 0.42,
  sheen: 0.75,
  sheenColor: "#ffe7c4",
  sheenRoughness: 0.6,
} as const;

const CREAM = {
  color: "#fffcf4",
  roughness: 0.42,
  clearcoat: 0.5,
  clearcoatRoughness: 0.35,
  sheen: 0.6,
  sheenColor: "#fff1d8",
} as const;

const GANACHE = {
  color: "#3a2118",
  roughness: 0.16,
  clearcoat: 1,
  clearcoatRoughness: 0.07,
  metalness: 0.06,
} as const;

const GOLD = {
  color: "#d9b47f",
  metalness: 1,
  roughness: 0.26,
  envMapIntensity: 1.5,
} as const;

const BERRY = {
  color: "#7a2437",
  roughness: 0.22,
  clearcoat: 1,
  clearcoatRoughness: 0.1,
} as const;

const PISTACHIO = {
  color: "#a9b87c",
  roughness: 0.72,
} as const;


/* Procedural surface textures (crumb, frosting grain) */
function makeNoiseTexture(
  size: number,
  base: string,
  speckle: string,
  density: number
): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < density; i += 1) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 0.35 + Math.random() * 1.9;
    ctx.fillStyle =
      Math.random() > 0.45 ? speckle : "rgba(90,58,34,0.07)";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 2);
  texture.colorSpace = THREE.NoColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/* Assembly helper */

interface AssembleProps {
  progress: MotionValue<number>;
  start: number;
  end: number;
  rise?: number;
  position?: readonly [number, number, number];
  rotation?: readonly [number, number, number];
  scale?: number | readonly [number, number, number];
  children: ReactNode;
}

/**
 * Places a piece of the cake into the scene between `start` and `end`
 * of the craft timeline. Damping is frame-rate independent so the
 * motion stays buttery on 60Hz and 120Hz displays alike.
 */
function Assemble({
  progress,
  start,
  end,
  rise = 0.45,
  children,
  ...rest
}: AssembleProps) {
  const group = useRef<THREE.Group>(null);
  const smooth = useRef(0);

  useFrame((_, delta) => {
    if (!group.current) return;
    const dt = Math.min(delta, 0.1);
    smooth.current = THREE.MathUtils.damp(
      smooth.current,
      progress.get(),
      7,
      dt
    );
    const raw = clamp01((smooth.current - start) / Math.max(end - start, 0.0001));
    const eased = easeOut(raw);
    group.current.visible = raw > 0.001;
    group.current.scale.setScalar(0.68 + 0.32 * eased);
    group.current.position.y = (1 - eased) * rise;
  });

  return (
    <group ref={group} {...rest}>
      {children}
    </group>
  );
}

/* A hand-piped cream rosette */
function Rosette({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.115, 0.038, 12, 40]} />
        <meshPhysicalMaterial {...CREAM} />
      </mesh>
      <mesh position={[0, 0.045, 0]} rotation={[-Math.PI / 2, 0.6, 0]}>
        <torusGeometry args={[0.082, 0.033, 12, 36]} />
        <meshPhysicalMaterial {...CREAM} />
      </mesh>
      <mesh position={[0, 0.085, 0]} rotation={[-Math.PI / 2, 1.1, 0]}>
        <torusGeometry args={[0.05, 0.028, 10, 30]} />
        <meshPhysicalMaterial {...CREAM} />
      </mesh>
      <mesh position={[0, 0.118, 0]}>
        <sphereGeometry args={[0.042, 20, 20]} />
        <meshPhysicalMaterial {...CREAM} />
      </mesh>
    </group>
  );
}

/* The cake itself */
function CakeModel({ progress }: { progress: MotionValue<number> }) {
  const stage = useRef<THREE.Group>(null);

  /* Baked crumb & frosting micro-texture, generated once on the client. */
  const spongeMap = useMemo(
    () => makeNoiseTexture(256, "#e6c49a", "rgba(150,100,62,0.5)", 2400),
    []
  );
  const spongeBump = useMemo(
    () => makeNoiseTexture(256, "#8a8a8a", "rgba(255,255,255,0.65)", 2400),
    []
  );
  const ivoryBump = useMemo(
    () => makeNoiseTexture(256, "#8a8a8a", "rgba(255,255,255,0.4)", 800),
    []
  );

  const dripData = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => {
        const angle = (i / 16) * Math.PI * 2 + 0.22;
        return {
          angle,
          length: 0.1 + ((i * 37) % 100) / 100 * 0.3,
          radius: 0.042 + ((i * 17) % 100) / 100 * 0.02,
        };
      }),
    []
  );

  const rosetteData = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => {
        const angle = (i / 8) * Math.PI * 2 + 0.35;
        return {
          position: [Math.cos(angle) * 0.74, 1.335, Math.sin(angle) * 0.74] as const,
          scale: 0.92 + ((i * 13) % 100) / 100 * 0.16,
          rotation: ((i * 29) % 100) / 100 * Math.PI,
        };
      }),
    []
  );

  const berryData = useMemo(
    () =>
      Array.from({ length: 11 }, (_, i) => {
        const angle = (i / 11) * Math.PI * 2 + 0.9;
        const radius = 0.26 + ((i * 31) % 100) / 100 * 0.56;
        const size = 0.062 + ((i * 23) % 100) / 100 * 0.026;
        return {
          position: [Math.cos(angle) * radius, 1.35 + size * 0.75, Math.sin(angle) * radius] as const,
          size,
        };
      }),
    []
  );

  const leafData = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const angle = (i / 18) * Math.PI * 2 + 0.4;
        const radius = 0.34 + ((i * 41) % 100) / 100 * 0.66;
        return {
          position: [Math.cos(angle) * radius, 1.375, Math.sin(angle) * radius] as const,
          rotation: [((i * 17) % 100) / 100, ((i * 53) % 100) / 100 * Math.PI, ((i * 7) % 100) / 100] as const,
          scale: 0.7 + ((i * 19) % 100) / 100 * 0.7,
        };
      }),
    []
  );

  /* Gentle drift + pointer-reactive turntable */
  useFrame((state, delta) => {
    if (!stage.current) return;
    const dt = Math.min(delta, 0.1);
    const t = state.clock.elapsedTime;
    const px = state.pointer.x;
    stage.current.rotation.y = THREE.MathUtils.damp(
      stage.current.rotation.y,
      -0.2 + px * 0.26 + Math.sin(t * 0.22) * 0.055,
      3.2,
      dt
    );
    stage.current.rotation.x = THREE.MathUtils.damp(
      stage.current.rotation.x,
      state.pointer.y * 0.045 - 0.02,
      3,
      dt
    );
  });

  return (
    <group ref={stage}>
      {/* Gold cake stand */}
      <Assemble progress={progress} start={0} end={0.08} rise={0.5}>
        <mesh position={[0, -0.03, 0]}>
          <cylinderGeometry args={[1.85, 1.85, 0.055, 96]} />
          <meshPhysicalMaterial {...GOLD} roughness={0.32} />
        </mesh>
        <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.85, 0.022, 10, 96]} />
          <meshPhysicalMaterial {...GOLD} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.26, 0]}>
          <cylinderGeometry args={[0.13, 0.16, 0.42, 40]} />
          <meshPhysicalMaterial {...GOLD} />
        </mesh>
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[0.55, 0.6, 0.06, 64]} />
          <meshPhysicalMaterial {...GOLD} roughness={0.35} />
        </mesh>
      </Assemble>

      {/* Naked layers */}
      <Assemble progress={progress} start={0.04} end={0.14}>
        <mesh position={[0, 0.18, 0]}>
          <cylinderGeometry args={[1.02, 1.02, 0.32, 96]} />
          <meshPhysicalMaterial
            color="#ffffff"
            map={spongeMap}
            bumpMap={spongeBump}
            bumpScale={0.045}
            roughness={0.94}
          />
        </mesh>
      </Assemble>
      <Assemble progress={progress} start={0.1} end={0.19}>
        <mesh position={[0, 0.41, 0]}>
          <cylinderGeometry args={[1.05, 1.05, 0.14, 96]} />
          <meshPhysicalMaterial {...CREAM} />
        </mesh>
      </Assemble>
      <Assemble progress={progress} start={0.15} end={0.25}>
        <mesh position={[0, 0.64, 0]}>
          <cylinderGeometry args={[1.02, 1.02, 0.32, 96]} />
          <meshPhysicalMaterial
            color="#ffffff"
            map={spongeMap}
            bumpMap={spongeBump}
            bumpScale={0.045}
            roughness={0.94}
          />
        </mesh>
      </Assemble>
      <Assemble progress={progress} start={0.21} end={0.3}>
        <mesh position={[0, 0.87, 0]}>
          <cylinderGeometry args={[1.05, 1.05, 0.14, 96]} />
          <meshPhysicalMaterial {...CREAM} />
        </mesh>
      </Assemble>
      <Assemble progress={progress} start={0.26} end={0.35}>
        <mesh position={[0, 1.09, 0]}>
          <cylinderGeometry args={[0.98, 0.98, 0.3, 96]} />
          <meshPhysicalMaterial
            color="#ffffff"
            map={spongeMap}
            bumpMap={spongeBump}
            bumpScale={0.045}
            roughness={0.94}
          />
        </mesh>
      </Assemble>

      {/* Ivory frosting shell */}
      <Assemble progress={progress} start={0.35} end={0.47} rise={0.6}>
        <mesh position={[0, 0.66, 0]}>
          <cylinderGeometry args={[1.15, 1.16, 1.24, 128, 1, false]} />
          <meshPhysicalMaterial {...IVORY} bumpMap={ivoryBump} bumpScale={0.014} />
        </mesh>
        <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.155, 0.02, 8, 128]} />
          <meshPhysicalMaterial {...IVORY} roughness={0.7} />
        </mesh>
      </Assemble>

      {/* Belgian ganache crown */}
      <Assemble progress={progress} start={0.44} end={0.54} rise={0.35}>
        <mesh position={[0, 1.32, 0]}>
          <cylinderGeometry args={[1.17, 1.16, 0.1, 128]} />
          <meshPhysicalMaterial {...GANACHE} />
        </mesh>
        <mesh position={[0, 1.365, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.1, 0.035, 12, 128]} />
          <meshPhysicalMaterial {...GANACHE} roughness={0.1} />
        </mesh>
      </Assemble>

      {/* Ganache drips */}
      <Assemble progress={progress} start={0.48} end={0.6} rise={0}>
        {dripData.map((drip, i) => (
          <mesh
            key={i}
            position={[
              Math.cos(drip.angle) * 1.135,
              1.29 - drip.length / 2,
              Math.sin(drip.angle) * 1.135,
            ]}
            castShadow
          >
            <capsuleGeometry args={[drip.radius, drip.length, 6, 14]} />
            <meshPhysicalMaterial {...GANACHE} />
          </mesh>
        ))}
      </Assemble>

      {/* Embossed gold seal */}
      <Assemble progress={progress} start={0.52} end={0.62} rise={0.2}>
        <group position={[0, 0.74, 1.148]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.17, 0.17, 0.022, 48]} />
            <meshPhysicalMaterial {...GOLD} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0, 0.014]} rotation={[0, 0, 0]}>
            <torusGeometry args={[0.125, 0.006, 8, 48]} />
            <meshPhysicalMaterial {...GOLD} roughness={0.18} />
          </mesh>
          <mesh position={[-0.052, 0, 0.016]}>
            <boxGeometry args={[0.024, 0.15, 0.016]} />
            <meshPhysicalMaterial {...GOLD} roughness={0.18} />
          </mesh>
          <mesh position={[0.0, 0, 0.016]} rotation={[0, 0, -Math.PI / 2]}>
            <torusGeometry args={[0.057, 0.012, 10, 28, Math.PI]} />
            <meshPhysicalMaterial {...GOLD} roughness={0.18} />
          </mesh>
        </group>
      </Assemble>

      {/* Hand-piped rosettes */}
      {rosetteData.map((rose, i) => (
        <Assemble
          key={`rose-${i}`}
          progress={progress}
          start={0.58 + i * 0.012}
          end={0.7 + i * 0.012}
          rise={0.28}
          position={rose.position}
          rotation={[0, rose.rotation, 0]}
        >
          <Rosette scale={rose.scale} />
        </Assemble>
      ))}
      <Assemble progress={progress} start={0.64} end={0.76} rise={0.3} position={[0, 1.34, 0]}>
        <Rosette scale={1.12} />
      </Assemble>

      {/* Berries, pistachios & gold leaf */}
      {berryData.map((berry, i) => (
        <Assemble
          key={`berry-${i}`}
          progress={progress}
          start={0.7 + i * 0.008}
          end={0.8 + i * 0.008}
          rise={0.16}
          position={berry.position}
        >
          <mesh>
            <sphereGeometry args={[berry.size, 24, 24]} />
            <meshPhysicalMaterial {...BERRY} />
          </mesh>
        </Assemble>
      ))}

      <Assemble progress={progress} start={0.76} end={0.86} rise={0.14}>
        {leafData.map((leaf, i) => (
          <mesh
            key={`leaf-${i}`}
            position={leaf.position}
            rotation={leaf.rotation}
            scale={[leaf.scale, leaf.scale * 0.28, leaf.scale]}
          >
            <icosahedronGeometry args={[0.05, 0]} />
            <meshPhysicalMaterial {...PISTACHIO} />
          </mesh>
        ))}
      </Assemble>

      <Assemble progress={progress} start={0.78} end={0.88} rise={0.1}>
        {leafData.slice(0, 14).map((leaf, i) => (
          <mesh
            key={`gold-${i}`}
            position={[
              leaf.position[0] * 0.94,
              leaf.position[1] + 0.03 + (i % 3) * 0.012,
              leaf.position[2] * 0.94,
            ]}
            rotation={[leaf.rotation[0] * 2, leaf.rotation[1], leaf.rotation[2]]}
            scale={[1, 0.18, 1]}
          >
            <icosahedronGeometry args={[0.036 + (i % 4) * 0.011, 0]} />
            <meshPhysicalMaterial {...GOLD} roughness={0.16} />
          </mesh>
        ))}
      </Assemble>

      {/* Candle & flame */}
      <Assemble progress={progress} start={0.84} end={0.92} rise={0.4}>
        <mesh position={[0, 1.62, 0]}>
          <cylinderGeometry args={[0.045, 0.05, 0.5, 24]} />
          <meshPhysicalMaterial {...CREAM} roughness={0.5} />
        </mesh>
        <mesh position={[0, 1.73, 0]}>
          <cylinderGeometry args={[0.047, 0.047, 0.028, 24]} />
          <meshPhysicalMaterial {...GOLD} />
        </mesh>
        <mesh position={[0, 1.79, 0]}>
          <cylinderGeometry args={[0.047, 0.047, 0.028, 24]} />
          <meshPhysicalMaterial {...GOLD} />
        </mesh>
        <mesh position={[0, 1.9, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 0.06, 8]} />
          <meshStandardMaterial color="#2a1a12" roughness={1} />
        </mesh>
      </Assemble>

      <Flame progress={progress} />
    </group>
  );
}

/* Flickering candle flame + its light */
function Flame({ progress }: { progress: MotionValue<number> }) {
  const flame = useRef<THREE.Mesh>(null);
  const glow = useRef<THREE.PointLight>(null);
  const halo = useRef<THREE.Mesh>(null);
  const smooth = useRef(0);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    smooth.current = THREE.MathUtils.damp(smooth.current, progress.get(), 7, dt);
    const raw = clamp01((smooth.current - 0.9) / 0.07);
    const t = state.clock.elapsedTime;
    const flicker = 1 + Math.sin(t * 11) * 0.07 + Math.sin(t * 6.3) * 0.05;
    if (flame.current) {
      flame.current.visible = raw > 0.01;
      flame.current.scale.setScalar(raw * flicker);
      flame.current.rotation.z = Math.sin(t * 8.2) * 0.06;
    }
    if (halo.current) {
      halo.current.visible = raw > 0.01;
      const s = raw * (1 + Math.sin(t * 5) * 0.06);
      halo.current.scale.setScalar(s);
    }
    if (glow.current) {
      glow.current.intensity = raw * (5.5 + Math.sin(t * 12) * 0.9);
    }
  });

  return (
    <group position={[0, 1.955, 0]}>
      <mesh ref={flame} visible={false} position={[0, 0.07, 0]}>
        <coneGeometry args={[0.045, 0.17, 20]} />
        <meshStandardMaterial
          color="#ffb347"
          emissive="#ff9b2f"
          emissiveIntensity={3.2}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={halo} visible={false}>
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshBasicMaterial color="#ffca7a" transparent opacity={0.16} depthWrite={false} />
      </mesh>
      <pointLight ref={glow} color="#ffb761" distance={3.4} decay={2} intensity={0} />
    </group>
  );
}

/* Ambient gold dust */
function GoldDust({ progress }: { progress: MotionValue<number> }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const array = new Float32Array(110 * 3);
    for (let i = 0; i < 110; i += 1) {
      const angle = (i / 110) * Math.PI * 2 + i * 0.37;
      const radius = 0.7 + ((i * 29) % 100) / 100 * 2.1;
      array[i * 3] = Math.cos(angle) * radius;
      array[i * 3 + 1] = ((i * 53) % 100) / 100 * 2.8 - 0.3;
      array[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return array;
  }, []);

  useFrame((state) => {
    if (!points.current) return;
    const raw = clamp01((progress.get() - 0.6) / 0.35);
    const material = points.current.material as THREE.PointsMaterial;
    material.opacity = raw * 0.75;
    points.current.rotation.y = state.clock.elapsedTime * 0.045;
    points.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.05;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#e8c894"
        size={0.022}
        sizeAttenuation
        transparent
        opacity={0}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* Responsive framing */
function Rig() {
  const { camera, size } = useThree();
  const target = useRef(new THREE.Vector3(0, 0.92, 0));

  useFrame((_, delta) => {
    const aspect = size.width / Math.max(size.height, 1);
    const z = aspect < 1 ? 7.6 : aspect < 1.3 ? 6.6 : 6.0;
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      z,
      4,
      Math.min(delta, 0.1)
    );
    camera.position.y = 1.15;
    camera.lookAt(target.current);
  });

  return null;
}

/* Studio lighting */
function Studio() {
  return (
    <>
      <ambientLight intensity={0.5} color="#fff2df" />
      <spotLight
        position={[-3.4, 5.2, 3.2]}
        angle={0.62}
        penumbra={1}
        intensity={42}
        color="#fff4e2"
      />
      <pointLight position={[3.6, 2.4, 2.4]} intensity={16} color="#ffd9a8" />
      <pointLight position={[-3.2, 1.6, -2.6]} intensity={12} color="#c69c6d" />
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={3.4}
          color="#fff4e4"
          position={[0, 4, 2]}
          scale={[7, 5, 1]}
          target={[0, 0.9, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#f4cf9d"
          position={[-4, 2, 1]}
          scale={[4, 6, 1]}
          target={[0, 0.9, 0]}
        />
        <Lightformer
          form="ring"
          intensity={2.2}
          color="#ffe6bd"
          position={[4, 1.6, 2]}
          scale={[3, 3, 1]}
          target={[0, 1, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.8}
          color="#8a5a3b"
          position={[0, -2, 3]}
          scale={[6, 3, 1]}
          target={[0, 0.6, 0]}
        />
      </Environment>
    </>
  );
}

/* Public scene */
function CakeScene3D({
  progress,
  active = true,
}: {
  progress: MotionValue<number>;
  active?: boolean;
}) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.8]}
      camera={{ position: [0, 1.15, 6.2], fov: 32, near: 0.1, far: 60 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.08;
      }}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <Studio />
        <CakeModel progress={progress} />
        <GoldDust progress={progress} />
        <ContactShadows
          position={[0, -0.55, 0]}
          scale={9}
          blur={2.8}
          far={3.2}
          opacity={0.62}
          resolution={512}
          color="#100906"
        />
        <Rig />
      </Suspense>
    </Canvas>
  );
}

export default memo(CakeScene3D);
