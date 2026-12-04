import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
  Sparkles,
} from "@react-three/drei";
import { useTheme } from "../hooks/useTheme";

function Sculpture({ accentColor }) {
  const groupRef = useRef(null);
  const meshRef = useRef(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.14;
      meshRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.35) * 0.14;
    }

    if (groupRef.current) {
      const targetX = state.pointer.x * 0.25;
      const targetY = state.pointer.y * 0.2;
      groupRef.current.rotation.y +=
        (targetX - groupRef.current.rotation.y) * 0.05;
      groupRef.current.rotation.x +=
        (-targetY - groupRef.current.rotation.x) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.45}>
        <mesh ref={meshRef} scale={1.25}>
          <torusKnotGeometry args={[0.8, 0.24, 180, 24, 2, 3]} />

          <MeshTransmissionMaterial
            backside
            samples={4}
            resolution={512}
            thickness={0.65}
            roughness={0.12}
            chromaticAberration={0.07}
            anisotropy={0.4}
            distortion={0.15}
            distortionScale={0.3}
            temporalDistortion={0.08}
            color="#e3ebd9"
            transmission={0.92}
            ior={1.36}
          />
        </mesh>
      </Float>

      <Sparkles
        count={55}
        scale={5}
        size={2.2}
        speed={0.3}
        opacity={0.55}
        color={accentColor}
      />
    </group>
  );
}

export default function HeroScene() {
  const { theme } = useTheme();
  const accentColor = theme === "dark" ? "#c8ff55" : "#74a611";

  return (
    <div className="hero-canvas">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.4} />

        <directionalLight position={[3, 4, 5]} intensity={3} color="#ffffff" />

        <pointLight
          position={[-3, -2, 2]}
          intensity={24}
          color={accentColor}
        />

        <pointLight position={[3, 1, -2]} intensity={12} color="#b8c8ff" />

        <Suspense fallback={null}>
          <Sculpture accentColor={accentColor} />

          <Environment resolution={256} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#ffffff"
              position={[0, 5, -5]}
              scale={[10, 4, 1]}
            />
            <Lightformer
              form="circle"
              intensity={3}
              color={accentColor}
              position={[-5, -2, 2]}
              scale={4}
            />
            <Lightformer
              form="rect"
              intensity={1.8}
              color="#9db8ff"
              position={[5, 2, 2]}
              scale={[6, 6, 1]}
            />
          </Environment>
        </Suspense>
      </Canvas>
    </div>
  );
}
