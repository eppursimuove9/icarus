"use client";

import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { flavors, type FlavorId } from "@/data/flavors";
import { gsap } from "@/lib/gsap";
import { drawLabel } from "./labelTexture";

const R = 0.62;
const H = 2.6;

function Environment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    // R3F scenes are mutable three.js objects by design.
    // eslint-disable-next-line react-hooks/immutability
    scene.environment = env;
    return () => {
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

function useLabels(ready: (ok: boolean) => void) {
  const [textures, setTextures] = useState<Record<string, THREE.CanvasTexture> | null>(null);
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    let cancelled = false;
    const styles = getComputedStyle(document.documentElement);
    const display = styles.getPropertyValue("--font-anton").trim() || "Impact, sans-serif";
    const sans = styles.getPropertyValue("--font-dm-sans").trim() || "sans-serif";
    Promise.all([
      document.fonts.load(`80px ${display}`),
      document.fonts.load(`700 40px ${sans}`),
    ])
      .catch(() => null)
      .then(() => {
        if (cancelled) return;
        const out: Record<string, THREE.CanvasTexture> = {};
        for (const f of flavors) {
          const tex = new THREE.CanvasTexture(drawLabel(f.id, false, display, sans));
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
          out[f.id] = tex;
        }
        setTextures(out);
        ready(true);
      });
    return () => {
      cancelled = true;
    };
  }, [gl, ready]);
  useEffect(() => () => Object.values(textures ?? {}).forEach((t) => t.dispose()), [textures]);
  return textures;
}

type SceneProps = {
  flavor: FlavorId;
  progress: MutableRefObject<number>;
  onReady: () => void;
};

function CanModel({ flavor, progress, onReady }: SceneProps) {
  const group = useRef<THREE.Group>(null);
  const labelMat = useRef<THREE.MeshStandardMaterial>(null);
  const spin = useRef({ value: 0 });
  const pointer = useRef({ x: 0, y: 0 });
  const shown = useRef(flavor);
  const [initialFlavor] = useState(flavor);
  const readyCb = useMemo(() => () => onReady(), [onReady]);
  const textures = useLabels(readyCb);

  const shoulder = useMemo(() => {
    const pts = [
      new THREE.Vector2(R, H / 2 - 0.001),
      new THREE.Vector2(R * 0.97, H / 2 + 0.08),
      new THREE.Vector2(R * 0.86, H / 2 + 0.2),
      new THREE.Vector2(R * 0.84, H / 2 + 0.26),
      new THREE.Vector2(R * 0.8, H / 2 + 0.25),
      new THREE.Vector2(R * 0.78, H / 2 + 0.2),
      new THREE.Vector2(0, H / 2 + 0.19),
    ];
    return new THREE.LatheGeometry(pts, 96);
  }, []);
  const base = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, -H / 2 - 0.1),
      new THREE.Vector2(R * 0.72, -H / 2 - 0.17),
      new THREE.Vector2(R * 0.9, -H / 2 - 0.12),
      new THREE.Vector2(R, -H / 2 + 0.001),
    ];
    return new THREE.LatheGeometry(pts, 96);
  }, []);

  // Swap label mid-spin when the flavor changes.
  useEffect(() => {
    if (!textures || flavor === shown.current) return;
    const target = spin.current.value + Math.PI * 2;
    let swapped = false;
    const tween = gsap.to(spin.current, {
      value: target,
      duration: 1.2,
      ease: "expo.inOut",
      onUpdate() {
        if (!swapped && this.progress() > 0.45 && labelMat.current) {
          swapped = true;
          labelMat.current.map = textures[flavor];
          labelMat.current.emissiveMap = textures[flavor];
          labelMat.current.needsUpdate = true;
          shown.current = flavor;
        }
      },
    });
    return () => {
      tween.progress(1).kill();
    };
  }, [flavor, textures]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const p = progress.current;
    const targetY = Math.sin(t * 0.45) * 0.55 + spin.current.value + p * Math.PI * 1.5 + pointer.current.x * 0.35;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 6, delta);
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, -0.22 + pointer.current.x * 0.08 + p * 0.5, 4, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pointer.current.y * 0.12, 4, delta);
    g.position.y = Math.sin(t * 1.2) * 0.08 - p * 0.6;
  });

  if (!textures) return null;

  return (
    <group ref={group} scale={1.12}>
      <mesh>
        <cylinderGeometry args={[R, R, H, 128, 1, true, Math.PI, Math.PI * 2]} />
        <meshStandardMaterial
          ref={labelMat}
          map={textures[initialFlavor]}
          color="#7a7a7a"
          emissive="#ffffff"
          emissiveMap={textures[initialFlavor]}
          emissiveIntensity={0.62}
          metalness={0.25}
          roughness={0.3}
          envMapIntensity={0.6}
        />
      </mesh>
      <mesh geometry={shoulder}>
        <meshStandardMaterial color="#e6e6e6" metalness={1} roughness={0.22} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={base}>
        <meshStandardMaterial color="#cfcfcf" metalness={1} roughness={0.3} side={THREE.DoubleSide} />
      </mesh>
      {/* pull tab */}
      <mesh position={[0, H / 2 + 0.215, 0.12]} rotation={[-Math.PI / 2 + 0.06, 0, 0]}>
        <boxGeometry args={[0.2, 0.34, 0.02]} />
        <meshStandardMaterial color="#d9d9d9" metalness={1} roughness={0.25} />
      </mesh>
    </group>
  );
}

export default function Can3D(props: SceneProps & { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  // Pause rendering while off-screen.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className={props.className} aria-hidden="true">
      <Canvas
        frameloop={visible ? "always" : "never"}
        resize={{ offsetSize: true, debounce: 100 }}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 8.4], fov: 32 }}
        flat
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 4, 5]} intensity={0.9} />
        <directionalLight position={[-4, -1, -3]} intensity={0.4} color="#ffd7a8" />
        <Environment />
        <CanModel {...props} />
      </Canvas>
    </div>
  );
}
