import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export default function SceneLighting() {
    const get = useThree(state => state.get);
    useEffect(() => {
        const { gl, scene } = get();
        const room = new RoomEnvironment();
        const pmrem = new THREE.PMREMGenerator(gl);
        const target = pmrem.fromScene(room, .04);
        const old = scene.environment;
        scene.environment = target.texture;
        scene.environmentIntensity = 1;
        return () => { scene.environment = old; target.dispose(); room.dispose(); pmrem.dispose(); };
    }, [get]);
    return <>
        <ambientLight intensity={.6} color="#f1f3ff" />
        <directionalLight position={[3,6,5]} intensity={2.8} color="#ffffff" />
        <directionalLight position={[-5,2,4]} intensity={1.4} color="#c3d8ff" />
        <directionalLight position={[2,2,-5]} intensity={2.5} color="#ffc6a5" />
        <directionalLight position={[0,-3,3]} intensity={.45} color="#ffffff" />
    </>;
}
