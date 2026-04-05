import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function WireframeBox({ position, size = 2, color = '#00ff41', speed = 0.3 }) {
  const ref = useRef()
  useFrame((_, delta) => {
    ref.current.rotation.x += delta * speed * 0.4
    ref.current.rotation.y += delta * speed * 0.6
  })
  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
      <mesh ref={ref} position={position}>
        <boxGeometry args={[size, size, size]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.25} />
      </mesh>
    </Float>
  )
}

function WireframeOcta({ position, size = 1.5, color = '#ff8c00', speed = 0.4 }) {
  const ref = useRef()
  useFrame((_, delta) => {
    ref.current.rotation.x += delta * speed * 0.5
    ref.current.rotation.z += delta * speed * 0.3
  })
  return (
    <Float speed={1} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={ref} position={position}>
        <octahedronGeometry args={[size]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.2} />
      </mesh>
    </Float>
  )
}

function WireframeIco({ position, size = 1.2, color = '#00cc33', speed = 0.25 }) {
  const ref = useRef()
  useFrame((_, delta) => {
    ref.current.rotation.y += delta * speed * 0.4
    ref.current.rotation.z += delta * speed * 0.2
  })
  return (
    <Float speed={0.8} rotationIntensity={0.15} floatIntensity={0.3}>
      <mesh ref={ref} position={position}>
        <icosahedronGeometry args={[size]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.18} />
      </mesh>
    </Float>
  )
}

function CircuitLines() {
  const ref = useRef()
  const lines = useRef(null)

  if (!lines.current) {
    const pts = []
    for (let i = 0; i < 12; i++) {
      const x = (Math.random() - 0.5) * 30
      const z = (Math.random() - 0.5) * 20
      const segments = 3 + Math.floor(Math.random() * 4)
      const linePoints = [new THREE.Vector3(x, -5, z)]
      for (let j = 0; j < segments; j++) {
        const prev = linePoints[linePoints.length - 1]
        if (Math.random() > 0.5) {
          linePoints.push(new THREE.Vector3(prev.x + (Math.random() - 0.5) * 4, -5, prev.z))
        } else {
          linePoints.push(new THREE.Vector3(prev.x, -5, prev.z + (Math.random() - 0.5) * 4))
        }
      }
      pts.push(linePoints)
    }
    lines.current = pts
  }

  return (
    <group ref={ref}>
      {lines.current.map((points, i) => {
        const geo = new THREE.BufferGeometry().setFromPoints(points)
        return (
          <line key={i} geometry={geo}>
            <lineBasicMaterial color="#ff8c00" transparent opacity={0.12} />
          </line>
        )
      })}
    </group>
  )
}

export default function Scene3D() {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }} dpr={[1, 1.5]}>
        <fog attach="fog" args={['#0a0a0a', 8, 35]} />

        <WireframeBox position={[-7, 3, -6]} size={2.2} color="#00ff41" speed={0.3} />
        <WireframeOcta position={[8, -2, -9]} size={1.8} color="#ff8c00" speed={0.35} />
        <WireframeIco position={[-5, -4, -7]} size={1.3} color="#00ff41" speed={0.25} />
        <WireframeBox position={[6, 5, -12]} size={1.6} color="#ff8c00" speed={0.4} />
        <WireframeOcta position={[0, -3, -14]} size={2} color="#00cc33" speed={0.2} />
        <WireframeIco position={[-9, 1, -10]} size={1} color="#ff8c00" speed={0.3} />
        <WireframeBox position={[4, 6, -16]} size={1.2} color="#00ff41" speed={0.35} />

        <CircuitLines />
      </Canvas>
    </div>
  )
}
