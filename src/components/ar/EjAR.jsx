import { Canvas } from "@react-three/fiber";
import XrDodecaedro from './XrDodecaedro'; 
import { ARButton, XR } from "@react-three/xr";

function EjAR() {
  return (
    <>
      <ARButton />
      <Canvas>
        <XR>
          <XrDodecaedro />
        </XR>
      </Canvas>
    </>
  );
}

export default EjAR;