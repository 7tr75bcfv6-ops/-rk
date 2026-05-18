'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Stars, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

function FloatingGeometry() {
  const meshRef = useRef<THREE.Mesh>(null)
  const torusRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
    if (torusRef.current) {
      torusRef.current.rotation.x = state.clock.elapsedTime * 0.15
      torusRef.current.rotation.z = state.clock.elapsedTime * 0.25
    }
  })

  return (
    <>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
        <mesh ref={meshRef} position={[-1.5, 0, 0]}>
          <icosahedronGeometry args={[1, 1]} />
          <MeshDistortMaterial
            color="#00FF87"
            attach="material"
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={0.8}
            transparent
            opacity={0.8}
          />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1}>
        <mesh ref={torusRef} position={[2, 0.5, -1]}>
          <torusKnotGeometry args={[0.6, 0.2, 100, 16]} />
          <MeshDistortMaterial
            color="#60EFFF"
            attach="material"
            distort={0.3}
            speed={3}
            roughness={0.3}
            metalness={0.7}
            transparent
            opacity={0.7}
          />
        </mesh>
      </Float>

      <Float speed={1} rotationIntensity={0.3} floatIntensity={2}>
        <mesh position={[0, -1.5, 1]}>
          <octahedronGeometry args={[0.8, 0]} />
          <MeshDistortMaterial
            color="#7B2FBE"
            attach="material"
            distort={0.5}
            speed={1.5}
            roughness={0.4}
            metalness={0.6}
            transparent
            opacity={0.6}
          />
        </mesh>
      </Float>
    </>
  )
}

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null)
  const count = 500

  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20
  }

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.01
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#00FF87"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
      performance={{ min: 0.5 }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} color="#ffffff" />
      <pointLight position={[-5, 5, 5]} intensity={0.5} color="#00FF87" />
      <pointLight position={[5, -5, -5]} intensity={0.3} color="#7B2FBE" />

      <FloatingGeometry />
      <ParticleField />
      <Stars radius={50} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.3}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
      />
    </Canvas>
  )
}
