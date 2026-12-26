import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function ArchitecturalMonolith() {
  const rootRef = useRef()
  const slabsRef = useRef([])
  const arcARef = useRef()
  const arcBRef = useRef()

  const slabs = useMemo(
    () => [
      { y: -1.4, size: 1.55, height: 0.14, color: '#0f172a', edge: '#3b82f6', speed: 0.18 },
      { y: -0.7, size: 1.25, height: 0.14, color: '#111827', edge: '#22d3ee', speed: -0.24 },
      { y: 0.0, size: 1.75, height: 0.16, color: '#0c1222', edge: '#8b5cf6', speed: 0.15 },
      { y: 0.72, size: 1.18, height: 0.14, color: '#111827', edge: '#22d3ee', speed: -0.22 },
      { y: 1.42, size: 1.45, height: 0.14, color: '#0f172a', edge: '#60a5fa', speed: 0.2 },
    ],
    [],
  )

  const satellites = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2
      const r = 2.25 + (i % 3) * 0.28
      return {
        pos: [Math.cos(a) * r, ((i % 4) - 1.5) * 0.85, Math.sin(a) * r],
        color: i % 2 === 0 ? '#22d3ee' : '#a78bfa',
        size: 0.065 + (i % 2) * 0.03,
      }
    })
  }, [])

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime()
    const scrollProgress = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5)

    if (rootRef.current) {
      const targetRotY = state.pointer.x * 0.48 + t * 0.06
      const targetRotX = -state.pointer.y * 0.28 + scrollProgress * 0.35
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, delta * 2.2)
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, delta * 2.2)
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, -scrollProgress * 0.5, delta * 2)
    }

    slabsRef.current.forEach((mesh, i) => {
      if (!mesh) return
      mesh.rotation.y += delta * slabs[i].speed
      mesh.position.y = slabs[i].y + Math.sin(t * 1.1 + i * 0.85) * 0.08
    })

    if (arcARef.current) {
      arcARef.current.rotation.z += delta * 0.28
      arcARef.current.rotation.x = Math.PI / 2.6
    }

    if (arcBRef.current) {
      arcBRef.current.rotation.z -= delta * 0.22
      arcBRef.current.rotation.y = Math.PI / 3
    }
  })

  return (
    <group ref={rootRef} position={[1.45, 0, 0]} scale={0.95}>
      <Float speed={1.4} rotationIntensity={0.14} floatIntensity={0.3}>
        {/* Central glowing energy core pillar */}
        <mesh>
          <cylinderGeometry args={[0.16, 0.16, 3.6, 24]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={1.4}
            transparent
            opacity={0.7}
          />
        </mesh>

        {/* Stacked rotating architectural slabs */}
        {slabs.map((slab, i) => (
          <group key={i} ref={(el) => (slabsRef.current[i] = el)} position={[0, slab.y, 0]}>
            <mesh rotation={[0, Math.PI / 4, 0]}>
              <boxGeometry args={[slab.size, slab.height, slab.size]} />
              <meshPhysicalMaterial
                color={slab.color}
                emissive={slab.edge}
                emissiveIntensity={0.22}
                metalness={0.9}
                roughness={0.18}
                clearcoat={1}
                clearcoatRoughness={0.1}
              />
            </mesh>
            <mesh rotation={[0, Math.PI / 4, 0]} scale={1.03}>
              <boxGeometry args={[slab.size, slab.height, slab.size]} />
              <meshBasicMaterial color={slab.edge} wireframe transparent opacity={0.45} />
            </mesh>
          </group>
        ))}

        {/* Sweeping laser orbital arcs */}
        <mesh ref={arcARef}>
          <torusGeometry args={[2.15, 0.016, 12, 110, Math.PI * 1.45]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#22d3ee"
            emissiveIntensity={1.3}
          />
        </mesh>
        <mesh ref={arcBRef}>
          <torusGeometry args={[2.45, 0.012, 12, 110, Math.PI * 1.25]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#8b5cf6"
            emissiveIntensity={1.15}
          />
        </mesh>

        {/* Outer constellation nodes */}
        {satellites.map((s, idx) => (
          <mesh key={idx} position={s.pos}>
            <sphereGeometry args={[s.size, 14, 14]} />
            <meshStandardMaterial
              color={s.color}
              emissive={s.color}
              emissiveIntensity={1.2}
            />
          </mesh>
        ))}
      </Float>
    </group>
  )
}

function AmbientField({ isMobile }) {
  return (
    <Sparkles
      count={isMobile ? 45 : 110}
      scale={[14, 9, 8]}
      size={isMobile ? 1.6 : 2.1}
      speed={0.3}
      opacity={0.46}
      color="#67e8f9"
    />
  )
}

export default function HeroScene({ isMobile = false }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={[1, isMobile ? 1.25 : 1.75]}
        camera={{ position: [0, 0, isMobile ? 7.6 : 6.2], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 6, 5]} intensity={2.0} color="#bae6fd" />
        <pointLight position={[-4, -3, 3]} intensity={1.6} color="#8b5cf6" />
        <pointLight position={[3, 2, 4]} intensity={1.3} color="#22d3ee" />
        <ArchitecturalMonolith />
        <AmbientField isMobile={isMobile} />
      </Canvas>
    </div>
  )
}
