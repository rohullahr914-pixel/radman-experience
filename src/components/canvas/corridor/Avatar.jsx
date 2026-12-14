import { useRef, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Avatar Component - Hand-drawn sketch style character
 * 
 * New sketchy avatar with WOW effects:
 * - Parallax depth effect on scroll
 * - Hand-drawn line style matching entrance
 * - Dodges when camera approaches
 * - Frame-by-frame animation (Boomerang effect: 1-6-1)
 */
const Avatar = ({ position = [10, -20, 30] }) => {
    const meshRef = useRef();
    const groupRef = useRef();
    const [dimensions, setDimensions] = useState({ width: 1.2, height: 2.4 });
    const { camera } = useThree();

    // Dodge state
    const dodgeX = useRef(0);
    const targetDodgeX = useRef(0);
    const worldPosVec = useRef(new THREE.Vector3());

    const portrait = useTexture('/media/radman-illustration.webp');
    const wave = useRef({ value: 0 });
    useEffect(() => {
        portrait.colorSpace = THREE.SRGBColorSpace;
        setDimensions({width: 2.3, height: 2.3});
    }, [portrait]);

    // Rotate the raised forearm around its elbow, fading the joint into the sleeve.
    const bindElbow = shader => {
        shader.uniforms.wave = wave.current;
        shader.vertexShader = 'uniform float wave;\n' + shader.vertexShader.replace('#include <begin_vertex>', `
            #include <begin_vertex>
            float weight = smoothstep(.61, .71, uv.y) * (1.0 - smoothstep(.365, .41, uv.x));
            float a = wave * weight;
            vec2 elbow = (vec2(.32, .65) - .5) * 2.3;
            transformed.xy = elbow + mat2(cos(a), sin(a), -sin(a), cos(a)) * (position.xy - elbow);
        `);
    };

    // Main animation loop
    useFrame((state) => {
        if (!groupRef.current || !meshRef.current) return;

        // === DODGE LOGIC ===
        groupRef.current.getWorldPosition(worldPosVec.current);
        const distance = camera.position.z - worldPosVec.current.z;

        const DODGE_START = 3;
        const DODGE_PEAK = 0;
        const DODGE_END = -2;
        const DODGE_AMOUNT = -1.5;

        if (distance > DODGE_PEAK && distance < DODGE_START) {
            const t = (DODGE_START - distance) / (DODGE_START - DODGE_PEAK);
            targetDodgeX.current = DODGE_AMOUNT * easeOutQuad(t);
        } else if (distance <= DODGE_PEAK && distance > DODGE_END) {
            const t = (distance - DODGE_END) / (DODGE_PEAK - DODGE_END);
            targetDodgeX.current = DODGE_AMOUNT * easeOutQuad(t);
        } else {
            targetDodgeX.current = 0;
        }

        dodgeX.current = THREE.MathUtils.lerp(dodgeX.current, targetDodgeX.current, 0.08);

        groupRef.current.position.x = position[0] + dodgeX.current;
        groupRef.current.position.y = position[1];

        const frame = Math.floor(state.clock.elapsedTime * 20) % 16;
        wave.current.value = 0.16 * Math.cos(frame * Math.PI / 8);
    });

    return (
        <group ref={groupRef} position={position}>
            <mesh ref={meshRef}>
                <planeGeometry args={[dimensions.width, dimensions.height, 64, 64]} />
                <meshBasicMaterial map={portrait} onBeforeCompile={bindElbow} color="#ffffff"
                    transparent={true}
                    side={THREE.DoubleSide}
                    depthWrite={false}
                />
            </mesh>
        </group>
    );
};

// Easing function
const easeOutQuad = (t) => t * (2 - t);

export default Avatar;
