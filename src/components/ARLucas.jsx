import { Canvas, useLoader } from "@react-three/fiber";
import { ARButton, XR } from "@react-three/xr";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { Suspense } from "react";
import Dashboard from './Dashboard'

function Model() {
  const gltf = useLoader(GLTFLoader, '/Rubber_Duck.glb'); 
  return <primitive object={gltf.scene} scale={7} position={[0, 0, -1]} />;
}

function ARTunombre() {
  return (
    <>
    <Dashboard />

      <div style={{ textAlign: 'center', padding: '10px' }}>
        <h1>Realidad Aumentada - Mi Modelo 3D</h1>
      </div>

      <ARButton />
      <Canvas style={{ height: '80vh' }}>
        <XR>
          <ambientLight intensity={1} />
          <pointLight position={[10, 10, 10]} />
          <Suspense fallback={null}>
            <Model />
          </Suspense>
        </XR>
      </Canvas>
    </>
  );
}

export default ARTunombre;