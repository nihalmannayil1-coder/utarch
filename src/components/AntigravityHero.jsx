"use client";

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, MeshTransmissionMaterial, Float } from '@react-three/drei';

function LiquidGlassObject() {
    const mesh = useRef();

    useFrame((state, delta) => {
        if (mesh.current) {
            mesh.current.rotation.x += delta * 0.1;
            mesh.current.rotation.y += delta * 0.15;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <mesh ref={mesh} position={[0, 0, 0]} scale={2.5}>
                <torusKnotGeometry args={[1, 0.4, 200, 50]} />
                <MeshTransmissionMaterial 
                    backside
                    samples={16}
                    thickness={1}
                    roughness={0.1}
                    transmission={1}
                    ior={1.5}
                    chromaticAberration={0.06}
                    anisotropy={0.1}
                    distortion={0.5}
                    distortionScale={0.5}
                    temporalDistortion={0.1}
                    color="#F5F5F5"
                    attenuationDistance={0.5}
                    attenuationColor="#901A17"
                />
            </mesh>
        </Float>
    );
}

export default function AntigravityHero() {
    return (
        <div className="r3f-canvas-container">
            <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 10]} intensity={1} />
                <directionalLight position={[-10, -10, -10]} intensity={0.5} color="#FFFFFF" />
                <LiquidGlassObject />
                <Environment preset="city" />
            </Canvas>
        </div>
    );
}
