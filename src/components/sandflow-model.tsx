"use client";

import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls, Stage } from "@react-three/drei";
import { useEffect, useState } from "react";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

const MODEL = "/models/sandflow-seat.glb";

const loader = new GLTFLoader().setDRACOLoader(new DRACOLoader());

function Model() {
  const gltf = useLoader(GLTFLoader, MODEL, loader);
  const scene = gltf.scene;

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