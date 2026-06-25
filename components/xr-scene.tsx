"use client";

import { ContactShadows, Float, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import { Color, MathUtils, type Group } from "three";

export type AuraScene = "overview" | "anatomy" | "configure" | "reserve";

export type AuraPalette = {
  accent: string;
  glow: string;
  metal: string;
};

type VisorProps = {
  palette: AuraPalette;
  scene: AuraScene;
  active: boolean;
};

type XRSceneProps = VisorProps & {
  onReady?: () => void;
  onContextLost?: () => void;
};

function SceneLifecycle({ onReady, onContextLost }: Pick<XRSceneProps, "onReady" | "onContextLost">) {
  const gl = useThree((state) => state.gl);
  const invalidate = useThree((state) => state.invalidate);
  const renderedFrames = useRef(0);
  const readySent = useRef(false);

  useEffect(() => {
    const canvas = gl.domElement;

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      renderedFrames.current = 0;
      readySent.current = false;
      onContextLost?.();
    };

    const handleContextRestored = () => {
      renderedFrames.current = 0;
      readySent.current = false;
      invalidate();
    };

    canvas.addEventListener("webglcontextlost", handleContextLost, false);
    canvas.addEventListener("webglcontextrestored", handleContextRestored, false);

    return () => {
      canvas.removeEventListener("webglcontextlost", handleContextLost, false);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored, false);
    };
  }, [gl, invalidate, onContextLost]);

  useFrame(() => {
    if (readySent.current) return;
    renderedFrames.current += 1;
    if (renderedFrames.current >= 3) {
      readySent.current = true;
      onReady?.();
    }
  });

  return null;
}

function Visor({ palette, scene, active }: VisorProps) {
  const product = useRef<Group>(null);
  const shell = useRef<Group>(null);
  const optics = useRef<Group>(null);
  const audio = useRef<Group>(null);
  const battery = useRef<Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (product.current) {
      const pointerX = active ? state.pointer.x : 0;
      const pointerY = active ? state.pointer.y : 0;
      const sceneYaw = scene === "anatomy" ? -0.16 : scene === "reserve" ? 0.14 : -0.06;
      product.current.rotation.x = MathUtils.damp(product.current.rotation.x, pointerY * 0.08 - 0.045, 4, delta);
      product.current.rotation.y = MathUtils.damp(product.current.rotation.y, pointerX * 0.14 + sceneYaw, 4, delta);
      product.current.rotation.z = MathUtils.damp(
        product.current.rotation.z,
        active ? Math.sin(t * 0.42) * 0.018 : 0,
        4,
        delta,
      );
      product.current.position.y = MathUtils.damp(
        product.current.position.y,
        active ? Math.sin(t * 0.72) * 0.065 : 0,
        3,
        delta,
      );
    }

    const exploded = scene === "anatomy";
    if (shell.current) {
      shell.current.position.z = MathUtils.damp(shell.current.position.z, exploded ? -0.38 : 0, 5, delta);
    }
    if (optics.current) {
      optics.current.position.z = MathUtils.damp(optics.current.position.z, exploded ? 0.72 : 0.16, 5, delta);
      optics.current.position.y = MathUtils.damp(optics.current.position.y, exploded ? 0.08 : 0.02, 5, delta);
    }
    if (audio.current) {
      audio.current.position.x = MathUtils.damp(audio.current.position.x, exploded ? 2.45 : 1.87, 5, delta);
      audio.current.position.z = MathUtils.damp(audio.current.position.z, exploded ? 0.25 : -0.02, 5, delta);
    }
    if (battery.current) {
      battery.current.position.x = MathUtils.damp(battery.current.position.x, exploded ? -2.42 : -1.83, 5, delta);
      battery.current.position.z = MathUtils.damp(battery.current.position.z, exploded ? 0.32 : -0.04, 5, delta);
    }
  });

  return (
    <group ref={product} scale={1.08}>
      <Float speed={active ? 1 : 0} floatIntensity={active ? 0.09 : 0} rotationIntensity={active ? 0.025 : 0}>
        <group ref={shell}>
          <RoundedBox args={[3.82, 1.48, 0.72]} radius={0.44} smoothness={7} castShadow>
            <meshPhysicalMaterial
              color="#080910"
              roughness={0.14}
              metalness={0.86}
              clearcoat={1}
              clearcoatRoughness={0.07}
            />
          </RoundedBox>

          <RoundedBox args={[3.52, 1.18, 0.12]} radius={0.36} smoothness={7} position={[0, 0.01, -0.39]}>
            <meshStandardMaterial color={palette.metal} roughness={0.34} metalness={0.78} />
          </RoundedBox>

          <mesh position={[0, -0.63, 0.21]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.52, 0.026, 12, 80, Math.PI]} />
            <meshStandardMaterial color={palette.glow} emissive={new Color(palette.glow)} emissiveIntensity={2.5} />
          </mesh>

          <RoundedBox args={[0.88, 0.16, 0.22]} radius={0.08} smoothness={5} position={[0, 0.72, -0.04]}>
            <meshStandardMaterial color="#1c1f2c" roughness={0.28} metalness={0.72} />
          </RoundedBox>
        </group>

        <group ref={optics} position={[0, 0.02, 0.16]}>
          <RoundedBox args={[3.42, 1.08, 0.68]} radius={0.38} smoothness={7}>
            <meshPhysicalMaterial
              color={palette.accent}
              emissive={new Color(palette.glow)}
              emissiveIntensity={0.62}
              transmission={0.08}
              opacity={0.94}
              transparent
              roughness={0.08}
              metalness={0.6}
              clearcoat={1}
              clearcoatRoughness={0.05}
            />
          </RoundedBox>
          <RoundedBox args={[2.65, 0.56, 0.7]} radius={0.26} smoothness={6} position={[0, -0.04, 0.05]}>
            <meshPhysicalMaterial
              color="#02030a"
              emissive={new Color(palette.glow)}
              emissiveIntensity={0.18}
              roughness={0.05}
              metalness={0.28}
              transmission={0.18}
              opacity={0.93}
              transparent
            />
          </RoundedBox>
          <mesh position={[-0.86, -0.02, 0.43]}>
            <circleGeometry args={[0.19, 48]} />
            <meshStandardMaterial color="#03040a" emissive={new Color(palette.glow)} emissiveIntensity={1.3} />
          </mesh>
          <mesh position={[0.86, -0.02, 0.43]}>
            <circleGeometry args={[0.19, 48]} />
            <meshStandardMaterial color="#03040a" emissive={new Color(palette.glow)} emissiveIntensity={1.3} />
          </mesh>
        </group>

        <group ref={audio} position={[1.87, -0.01, -0.02]}>
          <RoundedBox args={[0.54, 0.68, 0.78]} radius={0.2} smoothness={6}>
            <meshStandardMaterial color="#12141e" roughness={0.28} metalness={0.72} />
          </RoundedBox>
          {[0.2, 0, -0.2].map((y) => (
            <mesh key={y} position={[0.28, y, 0.12]} rotation={[0, Math.PI / 2, 0]}>
              <circleGeometry args={[0.045, 24]} />
              <meshStandardMaterial color={palette.glow} emissive={new Color(palette.glow)} emissiveIntensity={1.8} />
            </mesh>
          ))}
        </group>

        <group ref={battery} position={[-1.83, -0.04, -0.04]}>
          <RoundedBox args={[0.58, 0.74, 0.76]} radius={0.2} smoothness={6}>
            <meshStandardMaterial color="#12141e" roughness={0.28} metalness={0.72} />
          </RoundedBox>
          <RoundedBox args={[0.16, 0.42, 0.06]} radius={0.04} smoothness={4} position={[-0.3, 0, 0.2]}>
            <meshStandardMaterial color={palette.glow} emissive={new Color(palette.glow)} emissiveIntensity={1.8} />
          </RoundedBox>
        </group>

        <RoundedBox args={[1.7, 0.16, 0.2]} radius={0.08} smoothness={5} position={[-2.45, 0.12, -0.18]} rotation={[0, 0.28, -0.02]}>
          <meshStandardMaterial color="#171925" roughness={0.31} metalness={0.68} />
        </RoundedBox>
        <RoundedBox args={[1.7, 0.16, 0.2]} radius={0.08} smoothness={5} position={[2.45, 0.12, -0.18]} rotation={[0, -0.28, 0.02]}>
          <meshStandardMaterial color="#171925" roughness={0.31} metalness={0.68} />
        </RoundedBox>
      </Float>
    </group>
  );
}

export default function XRScene({ palette, scene, active, onReady, onContextLost }: XRSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.65]}
      camera={{ position: [0, 0.05, 7.1], fov: 37 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.78} />
      <directionalLight position={[4, 5, 5]} intensity={2.25} color="#d9ddff" />
      <spotLight position={[-4, 1, 5]} intensity={12} angle={0.42} penumbra={1} color={palette.glow} />
      <pointLight position={[0, -2, 3]} intensity={7} color={palette.accent} />
      <Suspense fallback={null}>
        <Visor palette={palette} scene={scene} active={active} />
        <ContactShadows position={[0, -1.72, 0]} opacity={0.36} scale={8.5} blur={2.8} far={4.2} />
        <SceneLifecycle onReady={onReady} onContextLost={onContextLost} />
      </Suspense>
    </Canvas>
  );
}
