import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { Suspense, memo, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const BLUE = "#2F66F0";
const BLUE_LIGHT = "#8FB3FF";
const BLUE_DEEP = "#0F2252";

/** Soft round glow texture, drawn once. */
function useGlowTexture() {
  return useMemo(() => {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d")!;
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(255,255,255,0.45)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
}

/* 1. The Z: rocks gently instead of spinning so it always reads as a Z */
function CoreLogo({ hovered }: { hovered: boolean }) {
  const ref = useRef<THREE.Group>(null);

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    const w = 0.78;
    const h = 0.92;
    const barH = 0.32;
    const diagW = 0.46;
    shape.moveTo(-w, h);
    shape.lineTo(w, h);
    shape.lineTo(w, h - barH);
    shape.lineTo(-w + diagW, -h + barH);
    shape.lineTo(w, -h + barH);
    shape.lineTo(w, -h);
    shape.lineTo(-w, -h);
    shape.lineTo(-w, -h + barH);
    shape.lineTo(w - diagW, h - barH);
    shape.lineTo(-w, h - barH);
    shape.closePath();
    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.42,
      bevelEnabled: true,
      bevelSegments: 8,
      steps: 1,
      bevelSize: 0.05,
      bevelThickness: 0.05,
    });
    geom.center();
    geom.computeVertexNormals();
    return geom;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const targetY = Math.sin(t * 0.6) * 0.45 + state.pointer.x * 0.35;
    const targetX = -state.pointer.y * 0.25 + Math.sin(t * 0.4) * 0.06;
    ref.current.rotation.y += (targetY - ref.current.rotation.y) * 0.06;
    ref.current.rotation.x += (targetX - ref.current.rotation.x) * 0.06;
    const s = hovered ? 1.08 : 1;
    ref.current.scale.lerp(new THREE.Vector3(s, s, s), 0.08);
  });

  return (
    <group ref={ref} position={[0, 0, 1.9]}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color={BLUE}
          emissive={BLUE}
          emissiveIntensity={hovered ? 0.55 : 0.3}
          metalness={0.35}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.08}
          envMapIntensity={1.4}
        />
      </mesh>
    </group>
  );
}

/* 2. Glassy morphing sphere behind the Z */
function LiquidCore({ hovered }: { hovered: boolean }) {
  const inner = useRef<any>(null);
  const wire = useRef<any>(null);

  useFrame(() => {
    const d = hovered ? 0.42 : 0.24;
    const sp = hovered ? 3 : 1.4;
    for (const m of [inner.current, wire.current]) {
      if (!m) continue;
      m.distort = THREE.MathUtils.lerp(m.distort, d, 0.05);
      m.speed = THREE.MathUtils.lerp(m.speed, sp, 0.05);
    }
  });

  return (
    <group>
      <mesh>
        <sphereGeometry args={[1.75, 64, 64]} />
        <MeshDistortMaterial
          ref={inner}
          color={BLUE_DEEP}
          emissive={BLUE}
          emissiveIntensity={0.08}
          metalness={0.6}
          roughness={0.15}
          distort={0.24}
          speed={1.4}
          transparent
          opacity={0.92}
          envMapIntensity={1.2}
        />
      </mesh>
      <mesh scale={1.03}>
        <sphereGeometry args={[1.75, 28, 28]} />
        <MeshDistortMaterial ref={wire} color={BLUE_LIGHT} wireframe distort={0.24} speed={1.4} transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

/* 3. Orbit ring with a glowing moon travelling along it */
function Orbit({
  radius,
  tilt,
  speed,
  opacity,
  glow,
  hovered,
}: {
  radius: number;
  tilt: [number, number, number];
  speed: number;
  opacity: number;
  glow: THREE.Texture;
  hovered: boolean;
}) {
  const moon = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (moon.current) moon.current.rotation.z += dt * speed * (hovered ? 2.2 : 1);
  });
  return (
    <group rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.012, 12, 200]} />
        <meshBasicMaterial color={BLUE_LIGHT} transparent opacity={hovered ? opacity * 1.6 : opacity} />
      </mesh>
      <group ref={moon}>
        <group position={[radius, 0, 0]}>
          <mesh>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshBasicMaterial color="#DCE7FF" />
          </mesh>
          <sprite scale={0.7}>
            <spriteMaterial map={glow} color={BLUE_LIGHT} transparent opacity={0.9} blending={THREE.AdditiveBlending} depthWrite={false} />
          </sprite>
        </group>
      </group>
    </group>
  );
}

function Orbits({ hovered, glow }: { hovered: boolean; glow: THREE.Texture }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.06;
  });
  return (
    <group ref={ref}>
      <Orbit radius={2.7} tilt={[Math.PI / 2.4, 0, 0.2]} speed={0.5} opacity={0.35} glow={glow} hovered={hovered} />
      <Orbit radius={3.1} tilt={[Math.PI / 3, Math.PI / 4, 0]} speed={-0.35} opacity={0.18} glow={glow} hovered={hovered} />
      <Orbit radius={3.45} tilt={[Math.PI / 1.8, -Math.PI / 5, 0.4]} speed={0.25} opacity={0.1} glow={glow} hovered={hovered} />
    </group>
  );
}

/* 4. Blue halo behind everything */
function Halo({ glow, hovered }: { glow: THREE.Texture; hovered: boolean }) {
  const ref = useRef<THREE.SpriteMaterial>(null);
  useFrame(() => {
    if (ref.current) ref.current.opacity = THREE.MathUtils.lerp(ref.current.opacity, hovered ? 0.55 : 0.35, 0.05);
  });
  return (
    <sprite position={[0, 0, -1.5]} scale={8}>
      <spriteMaterial ref={ref} map={glow} color={BLUE} transparent opacity={0.35} blending={THREE.AdditiveBlending} depthWrite={false} />
    </sprite>
  );
}

function ResponsiveScene({ hovered }: { hovered: boolean }) {
  const { viewport } = useThree();
  const glow = useGlowTexture();
  const scale = useMemo(() => {
    const minBound = Math.min(viewport.width, viewport.height);
    return Math.min(Math.max(minBound / 6.4, 0.5), 1.15);
  }, [viewport.width, viewport.height]);

  return (
    <group scale={scale}>
      <Halo glow={glow} hovered={hovered} />
      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.6}>
        <LiquidCore hovered={hovered} />
        <CoreLogo hovered={hovered} />
      </Float>
      <Orbits hovered={hovered} glow={glow} />
      <Sparkles count={70} scale={[9, 9, 4]} size={2.2} speed={0.25} opacity={0.6} color={BLUE_LIGHT} />
    </group>
  );
}

interface HeroSceneProps {
  onReady?: () => void;
}

const HeroScene = ({ onReady }: HeroSceneProps) => {
  const [hovered, setHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isTabActive, setIsTabActive] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onReady?.();
  }, [onReady]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      threshold: 0,
      rootMargin: "300px 0px",
    });
    observer.observe(el);
    const onVisibility = () => setIsTabActive(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility, { passive: true });
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative h-full w-full" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 7.4], fov: 45 }}
        dpr={[1, 1.75]}
        performance={{ min: 0.5 }}
        frameloop={isVisible && isTabActive ? "always" : "never"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.35} />
          <directionalLight position={[4, 6, 6]} intensity={2.2} color="#ffffff" />
          <pointLight position={[-5, 2, -3]} intensity={40} color={BLUE_LIGHT} />

          {/* Studio reflections built from light panels, no external files */}
          <Environment resolution={256} frames={1}>
            <Lightformer intensity={2.5} position={[0, 4, 4]} scale={[8, 2, 1]} color="#ffffff" />
            <Lightformer intensity={1.5} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} color={BLUE_LIGHT} />
            <Lightformer intensity={1} position={[5, -2, 1]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} color={BLUE} />
          </Environment>

          <mesh onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
            <sphereGeometry args={[3.2, 24, 24]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>

          <ResponsiveScene hovered={hovered} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default memo(HeroScene);
