import { OrbitControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

function XrDodecaedro() {
    // useRef para tener acceso directo al objeto 3D
    const dodecahedronRef = useRef();

    // useFrame para que la figura rote en cada frame (eje Y)
    useFrame((state, delta) => {
        if (dodecahedronRef.current) {
            dodecahedronRef.current.rotation.y += delta;
        }
    });

    return (
        <>
            {/*<OrbitControls /> permite mover los objetos con el ratón. 
            Sólo sirve para la web, pero no cuando estemos en RA*/}
            <OrbitControls />
            {/*<ambientLight es para poner luz a la escena*/}
            <ambientLight intensity={0.5} />

            <mesh ref={dodecahedronRef} position={[0, 0, -5]}>
                <dodecahedronGeometry args={[1.5, 0]} />
                <meshBasicMaterial color={0xffff00} />
            </mesh>
        </>
    );
}

export default XrDodecaedro;