import { useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import GUI from "lil-gui";
import React from "react";
import { useRef } from "react";
import * as Three from "three";
const Mesh = () => {

    




    const meshRef = useRef(null);


    const texture = useTexture("./kkkk.png")
      

    useFrame((state , delta)=>{
        meshRef.current.rotation.y += delta;
    })
  return (
    <group rotation={[0,1.4,0.5]}>
        <mesh ref={meshRef} >
      <cylinderGeometry args={[2, 2, 2, 60, 60, true]} />
      <meshStandardMaterial map={texture} side={Three.DoubleSide} />
    </mesh>
    </group>
  );
};

export default Mesh;
