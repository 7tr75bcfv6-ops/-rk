'use client'

import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Stars, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

function FloatingGeometry() {
  const groupRef = useRef<THREE.Group>(null)
  const meshRef = useRef<THREE.Mesh>(null)
  const torusRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const pointerX = state.pointer.x * 0.35
    const pointerY = state.pointer.y * 0.22
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, pointerX, 0.045)
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -pointerY, 0.045)
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, state.pointer.x * 0.35, 0.04)
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, state.pointer.y * 0.2, 0.04)
    }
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
    <group ref={groupRef} position={[1.1, 0, 0]}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
        <mesh ref={meshRef} position={[-1.2, 0.12, 0]} scale={1.18}>
          <icosahedronGeometry args={[1, 2]} />
          <MeshDistortMaterial
            color="#00FF87"
            attach="material"
            distort={0.26}
            speed={1.4}
            roughness={0.08}
            metalness={0.65}
            transparent
            opacity={0.74}
            emissive="#003d24"
            emissiveIntensity={0.18}
          />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1}>
        <mesh ref={torusRef} position={[1.8, 0.65, -0.8]}>
          <torusKnotGeometry args={[0.6, 0.2, 100, 16]} />
          <MeshDistortMaterial
            color="#60EFFF"
            attach="material"
            distort={0.22}
            speed={2}
            roughness={0.12}
            metalness={0.72}
            transparent
            opacity={0.72}
            emissive="#053b4a"
            emissiveIntensity={0.22}
          />
        </mesh>
      </Float>

      <Float speed={1} rotationIntensity={0.3} floatIntensity={2}>
        <mesh position={[0.2, -1.4, 1]} scale={0.9}>
          <octahedronGeometry args={[0.8, 0]} />
          <MeshDistortMaterial
            color="#7B2FBE"
            attach="material"
            distort={0.36}
            speed={1.5}
            roughness={0.16}
            metalness={0.6}
            transparent
            opacity={0.66}
            emissive="#1b0630"
            emissiveIntensity={0.18}
          />
        </mesh>
      </Float>

      <Float speed={1.2} rotationIntensity={0.8} floatIntensity={1.2}>
        <mesh position={[-2.25, 1.4, -1.2]} scale={0.45}>
          <torusGeometry args={[0.7, 0.08, 16, 72]} />
          <meshStandardMaterial color="#60EFFF" emissive="#0b7080" emissiveIntensity={0.45} roughness={0.18} metalness={0.8} transparent opacity={0.72} />
        </mesh>
      </Float>
    </group>
  )
}

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null)
  const count = 900

  const { positions, colors } = useMemo(() => {
    const positionArray = new Float32Array(count * 3)
    const colorArray = new Float32Array(count * 3)
    const palette = [
      new THREE.Color('#00FF87'),
      new THREE.Color('#60EFFF'),
      new THREE.Color('#7B2FBE'),
    ]

    for (let i = 0; i < count; i++) {
      const radius = 3 + Math.random() * 8
      const angle = Math.random() * Math.PI * 2
      positionArray[i * 3] = Math.cos(angle) * radius + (Math.random() - 0.5) * 6
      positionArray[i * 3 + 1] = (Math.random() - 0.5) * 8
      positionArray[i * 3 + 2] = Math.sin(angle) * radius - Math.random() * 8

      const color = palette[i % palette.length].clone().lerp(new THREE.Color('#ffffff'), Math.random() * 0.15)
      colorArray[i * 3] = color.r
      colorArray[i * 3 + 1] = color.g
      colorArray[i * 3 + 2] = color.b
    }

    return { positions: positionArray, colors: colorArray }
  }, [])

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.01
      pointsRef.current.position.x = THREE.MathUtils.lerp(pointsRef.current.position.x, state.pointer.x * 0.25, 0.03)
      pointsRef.current.position.y = THREE.MathUtils.lerp(pointsRef.current.position.y, state.pointer.y * 0.14, 0.03)
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        transparent
        opacity={0.74}
        sizeAttenuation
        vertexColors
        blending={THREE.AdditiveBlending}
        depthWrite={false}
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
      <ambientLight intensity={0.55} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-5, 5, 5]} intensity={1.4} color="#00FF87" />
      <pointLight position={[5, -5, -5]} intensity={0.9} color="#7B2FBE" />
      <pointLight position={[3, 2, 4]} intensity={0.8} color="#60EFFF" />

      <FloatingGeometry />
      <ParticleField />
      <Stars radius={55} depth={55} count={1300} factor={4} saturation={0.4} fade speed={1} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={false}
        autoRotate
        autoRotateSpeed={0.22}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
      />
    </Canvas>
  )
}
