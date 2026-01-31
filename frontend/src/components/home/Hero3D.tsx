'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Stars, Cloud, Environment, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

// 3D Floating Airplane Component
function FloatingAirplane() {
  const meshRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={meshRef} position={[3, 0, 0]} rotation={[0, -Math.PI / 4, 0.1]}>
        {/* Airplane Body */}
        <mesh position={[0, 0, 0]}>
          <capsuleGeometry args={[0.2, 1.5, 8, 16]} />
          <meshStandardMaterial color="#ffffff" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Wings */}
        <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[0.05, 2, 0.4]} />
          <meshStandardMaterial color="#ffffff" metalness={0.6} roughness={0.3} />
        </mesh>
        {/* Tail Wing */}
        <mesh position={[0, 0.1, -0.7]} rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[0.05, 0.6, 0.2]} />
          <meshStandardMaterial color="#ffffff" metalness={0.6} roughness={0.3} />
        </mesh>
        {/* Vertical Stabilizer */}
        <mesh position={[0, 0.25, -0.7]}>
          <boxGeometry args={[0.05, 0.4, 0.2]} />
          <meshStandardMaterial color="#1677FF" metalness={0.6} roughness={0.3} />
        </mesh>
        {/* Engine Glow */}
        <pointLight position={[0, 0, 0.9]} color="#1677FF" intensity={2} distance={3} />
      </group>
    </Float>
  )
}

// Animated Globe
function AnimatedGlobe() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002
    }
  })

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef} position={[-3, -1, -2]}>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshStandardMaterial
          color="#1677FF"
          metalness={0.3}
          roughness={0.7}
          wireframe
          transparent
          opacity={0.6}
        />
      </mesh>
    </Float>
  )
}

// Floating Particles
function FloatingParticles() {
  const count = 100
  const meshRef = useRef<THREE.Points>(null)

  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20

    // Blue to cyan gradient
    colors[i * 3] = 0.09 + Math.random() * 0.1
    colors[i * 3 + 1] = 0.47 + Math.random() * 0.3
    colors[i * 3 + 2] = 0.76 + Math.random() * 0.2
  }

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.0005
      meshRef.current.rotation.x += 0.0002
    }
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  )
}

// Camera Controller
function CameraController() {
  const { camera } = useThree()
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 0.5)
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 0.5)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouseX.get(), 0.05)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -mouseY.get(), 0.05)
    camera.lookAt(0, 0, 0)
  })

  return null
}

// 3D Scene
function Scene3D() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
      <CameraController />

      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#1677FF" />
      <pointLight position={[10, 10, 10]} intensity={0.3} color="#13C2C2" />

      {/* 3D Objects */}
      <FloatingAirplane />
      <AnimatedGlobe />
      <FloatingParticles />

      {/* Atmospheric Effects */}
      <Stars radius={50} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />

      {/* Clouds */}
      <Cloud position={[-4, 2, -3]} speed={0.2} opacity={0.3} />
      <Cloud position={[4, 3, -5]} speed={0.1} opacity={0.2} />

      {/* Environment */}
      <Environment preset="night" />

      {/* Fog */}
      <fog attach="fog" args={['#0a1628', 8, 25]} />
    </>
  )
}

// Main Hero3D Component
export default function Hero3D() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden hero-bg">
      {/* 3D Canvas */}
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0"
      >
        <Canvas
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 2]}
          className="w-full h-full"
        >
          <Scene3D />
        </Canvas>
      </motion.div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark-900/90 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark-900/50 via-transparent to-dark-900/50 pointer-events-none" />

      {/* Animated Background Shapes */}
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/4 left-10 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -20, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-1/4 right-10 w-96 h-96 bg-accent-500/15 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary-500/10 rounded-full blur-3xl"
      />
    </div>
  )
}
