import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function SceneLighting({ progressRef, reducedMotion }) {
    const key = useRef(null);
    const rim = useRef(null);
    useFrame((_, delta) => {
        const p = reducedMotion ? 0 : progressRef?.current ?? 0;
        const dt = Math.min(delta,.05);
        if (key.current) {
            key.current.position.x = THREE.MathUtils.damp(key.current.position.x, 4 - 2.7*p, 5, dt);
            key.current.intensity = THREE.MathUtils.damp(key.current.intensity, 2.5 + .6*p, 5, dt);
        }
        if (rim.current) rim.current.intensity = THREE.MathUtils.damp(rim.current.intensity, 4 + 3*p, 5, dt);
    });
    return (
        <>
            <ambientLight intensity={.64} color="#F5F1E8" />
            <directionalLight ref={key} position={[4,6,5]} intensity={2.5} color="#FFFFFF" castShadow
                shadow-mapSize={[1024,1024]} shadow-camera-left={-4} shadow-camera-right={4}
                shadow-camera-top={4} shadow-camera-bottom={-4} shadow-camera-near={.5}
                shadow-camera-far={15} shadow-bias={-.0002} shadow-normalBias={.035} />
            <directionalLight position={[-4,2,3]} intensity={.95} color="#C9DFFF" />
            <pointLight ref={rim} position={[-3,2.5,-2]} intensity={4} distance={12} decay={2} color="#FF4F2B" />
            <directionalLight position={[0,4,6]} intensity={.5} color="#FFFFFF" />
            <mesh position={[0,-2.05,0]} rotation={[-Math.PI/2,0,0]} receiveShadow>
                <planeGeometry args={[9,9]} />
                <shadowMaterial transparent opacity={.33} depthWrite={false} />
            </mesh>
        </>
    );
}
