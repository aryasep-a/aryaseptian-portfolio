"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, useGLTF } from "@react-three/drei";
import { useEffect, useState } from "react";

const MODEL = "/models/sandflow-seat.glb";

function Model() {
  const { scene } = useGLTF(MODEL);
  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 4, 2]} intensity={1.2} />
      <Stage adjustCamera intensity={0.4}>
        <primitive object={scene} />
      </Stage>
      <OrbitControls enablePan={false} />
    </>
  );
}

export function SandflowModel() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <Canvas
      camera={{ position: [2, 2, 3], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{ alpha: true }}
    >
      <Model />
    </Canvas>
  );
}