import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

/**
 * Refined, restrained 3D geometric composition in brushed metal, slate glass,
 * and champagne gold. Reuses materials and low-poly geometries for smooth 60fps.
 */
export default function FloatingObjects({ isMobile = false, reducedMotion = false }) {
  const rootGroupRef = useRef(null);
  const coreRef = useRef(null);
  const ringOneRef = useRef(null);
  const ringTwoRef = useRef(null);
  const particlesRef = useRef(null);

  // Shared materials to minimize GPU state switches
  const materials = useMemo(() => {
    const goldBrush = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#D4AF37"),
      metalness: 0.85,
      roughness: 0.24
    });

    const champagneWire = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#E8CE7A"),
      metalness: 0.72,
      roughness: 0.3,
      wireframe: true,
      transparent: true,
      opacity: 0.42
    });

    const navyMetal = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#1A2642"),
      metalness: 0.65,
      roughness: 0.28
    });

    const frostedGlass = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#94A3B8"),
      metalness: 0.15,
      roughness: 0.18,
      transmission: 0.45,
      transparent: true,
      opacity: 0.62,
      ior: 1.4
    });

    return { goldBrush, champagneWire, navyMetal, frostedGlass };
  }, []);

  // Minimal floating depth particles
  const particlePositions = useMemo(() => {
    const count = isMobile ? 32 : 64;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.sin(i * 12.9898) * 43758.5453 % 1) * 7.5 - 3.75;
      positions[i * 3 + 1] = (Math.sin(i * 78.233) * 19341.123 % 1) * 5.2 - 2.6;
      positions[i * 3 + 2] = (Math.sin(i * 37.719) * 29183.417 % 1) * 4.5 - 2.25;
    }
    return positions;
  }, [isMobile]);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const clampedDelta = Math.min(delta, 0.05);

    if (coreRef.current) {
      coreRef.current.rotation.y += clampedDelta * 0.22;
      coreRef.current.rotation.x += clampedDelta * 0.08;
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += clampedDelta * 0.14;
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= clampedDelta * 0.11;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y += clampedDelta * 0.03;
    }

    // Gentle cursor parallax on root sculpture group
    if (rootGroupRef.current && !isMobile) {
      const targetX = state.pointer.y * 0.16;
      const targetY = state.pointer.x * 0.22;
      rootGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.x,
        targetX,
        0.045
      );
      rootGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.y,
        targetY,
        0.045
      );
    }
  });

  const floatSpeed = reducedMotion ? 0 : 1.3;
  const floatIntensity = reducedMotion ? 0 : 0.35;

  return (
    <group ref={rootGroupRef}>
      {/* Central Architectural Sculpture */}
      <Float speed={floatSpeed} rotationIntensity={0.18} floatIntensity={floatIntensity}>
        <group position={[0, 0, 0]}>
          {/* Inner sculpted faceted polyhedron */}
          <mesh ref={coreRef} material={materials.navyMetal} castShadow receiveShadow>
            <icosahedronGeometry args={[1.02, 0]} />
          </mesh>

          {/* Outer delicate champagne-gold wireframe cage */}
          <mesh material={materials.champagneWire} scale={1.32}>
            <icosahedronGeometry args={[1.05, 1]} />
          </mesh>

          {/* Primary orbital brushed-gold ring */}
          <mesh
            ref={ringOneRef}
            material={materials.goldBrush}
            rotation={[Math.PI / 2.7, 0.35, 0]}
          >
            <torusGeometry args={[1.72, 0.028, 16, 72]} />
          </mesh>

          {/* Secondary orbital frosted-slate ring */}
          <mesh
            ref={ringTwoRef}
            material={materials.frostedGlass}
            rotation={[-Math.PI / 3.1, -0.45, 0.3]}
          >
            <torusGeometry args={[2.02, 0.022, 14, 72]} />
          </mesh>
        </group>
      </Float>

      {/* Sparse Floating Decorative Geometric Accents */}
      <Float speed={reducedMotion ? 0 : 1.1} floatIntensity={reducedMotion ? 0 : 0.45}>
        <mesh position={[-2.15, 1.35, -0.7]} material={materials.goldBrush}>
          <octahedronGeometry args={[0.2, 0]} />
        </mesh>
      </Float>

      <Float speed={reducedMotion ? 0 : 0.95} floatIntensity={reducedMotion ? 0 : 0.4}>
        <mesh
          position={[2.05, -1.2, -0.5]}
          rotation={[0.6, 0.4, 0.2]}
          material={materials.frostedGlass}
        >
          <torusGeometry args={[0.24, 0.065, 12, 32]} />
        </mesh>
      </Float>

      {!isMobile && (
        <>
          {/* Stylized subtle code-bracket geometric prism accents */}
          <Float speed={reducedMotion ? 0 : 1.05} floatIntensity={reducedMotion ? 0 : 0.35}>
            <group position={[2.2, 1.25, -0.9]} rotation={[0.2, -0.4, 0.15]}>
              <mesh material={materials.goldBrush} position={[0, 0.12, 0]} rotation={[0, 0, -0.6]}>
                <boxGeometry args={[0.07, 0.34, 0.07]} />
              </mesh>
              <mesh material={materials.goldBrush} position={[0, -0.12, 0]} rotation={[0, 0, 0.6]}>
                <boxGeometry args={[0.07, 0.34, 0.07]} />
              </mesh>
            </group>
          </Float>

          <Float speed={reducedMotion ? 0 : 1.2} floatIntensity={reducedMotion ? 0 : 0.3}>
            <mesh position={[-2.1, -1.35, -0.8]} material={materials.navyMetal}>
              <icosahedronGeometry args={[0.19, 0]} />
            </mesh>
          </Float>
        </>
      )}

      {/* Faint depth particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#E8CE7A"
          size={0.032}
          transparent
          opacity={0.45}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}
