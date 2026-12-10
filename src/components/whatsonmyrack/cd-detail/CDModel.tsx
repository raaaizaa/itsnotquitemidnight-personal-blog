import { CD } from '@/types/cd';
import React from 'react';
import { Environment, OrbitControls, useTexture } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';

const CD_WIDTH = 3;
const CD_HEIGHT = 3;
const CASE_DEPTH = 0.12;

const HALF_DEPTH = CASE_DEPTH / 2;
const SURFACE_OFFSET = 0.001;

function JewelCaseBody() {
  return (
    <mesh>
      <boxGeometry args={[CD_WIDTH, CD_HEIGHT, CASE_DEPTH]} />
      <meshPhysicalMaterial
        color="#363636"
        roughness={0.05}
        metalness={0}
        thickness={CASE_DEPTH}
        ior={1.45}
      />
    </mesh>
  );
}

function CDArtworkWithTextures({
  frontUrl,
  backUrl,
  spineUrl,
}: {
  frontUrl: string;
  backUrl: string;
  spineUrl: string;
}) {
  const [frontTexture, backTexture, spineTexture] = useTexture([
    frontUrl,
    backUrl,
    spineUrl,
  ]);

  return (
    <group>
      {/* Front artwork */}
      <mesh position={[0, 0, HALF_DEPTH + SURFACE_OFFSET]}>
        <planeGeometry args={[CD_WIDTH, CD_HEIGHT]} />
        <meshBasicMaterial map={frontTexture} />
      </mesh>

      {/* Back artwork */}
      <mesh
        position={[0, 0, -HALF_DEPTH - SURFACE_OFFSET]}
        rotation={[0, Math.PI, 0]}
      >
        <planeGeometry args={[CD_WIDTH, CD_HEIGHT]} />
        <meshBasicMaterial map={backTexture} />
      </mesh>

      {/* Spine */}
      <mesh
        position={[-CD_WIDTH / 2 - SURFACE_OFFSET, 0, 0]}
        rotation={[0, -Math.PI / 2, 0]}
      >
        <planeGeometry args={[CASE_DEPTH, CD_HEIGHT]} />
        <meshBasicMaterial map={spineTexture} />
      </mesh>
    </group>
  );
}

function CDArtwork({ data, type }: { data: CD; type: 'JEWEL' | 'DIGIPACK' }) {
  const front = data.assets.find((asset) => asset.type === 'FRONT');
  const back = data.assets.find((asset) => asset.type === 'BACK');
  const spine = data.assets.find((asset) => asset.type === 'SPINE');

  if (!front || !back || !spine) return null;

  return (
    <>
      <JewelCaseBody />
      <CDArtworkWithTextures
        frontUrl={front.url}
        backUrl={back.url}
        spineUrl={spine.url}
        type={type}
      />
    </>
  );
}

export default function CDModel({ data }: { data: CD }) {
  return (
    <div className="w-full h-[500px]">
      {/* Canvas is like a canvas (you don't say -_-), it's an area to render the 3D object */}
      <Canvas
        camera={{
          position: [0, 0, 5], // position of the camera use X, Y, Z.
          fov: 45, // field of view, the bigger the wider area we can see
        }}>
        <ambientLight intensity={1} />
        <Environment preset='studio'/>
        <CDArtwork data={data} type="JEWEL" />
        <OrbitControls enablePan={false} />
      </Canvas>
    </div>
  );
}
