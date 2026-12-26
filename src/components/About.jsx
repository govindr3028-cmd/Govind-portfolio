import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { Code2, Database, Layers, Server } from 'lucide-react'
import { ABOUT_STATS, PERSONAL_INFO } from '../data/portfolioData'

function AstrolabeCore() {
  const outerRef = useRef()
  const midRef = useRef()
  const innerRef = useRef()

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.22
      outerRef.current.rotation.x = Math.sin(t * 0.4) * 0.25
    }
    if (midRef.current) {
      midRef.current.rotation.x -= delta * 0.34
      midRef.current.rotation.z += delta * 0.16
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.45
      innerRef.current.rotation.z = Math.cos(t * 0.6) * 0.3
    }
  })

  return (
    <Float speed={1.8} rotationIntensity={0.22} floatIntensity={0.38}>
      <group>
        {/* Outer precision ring */}
        <mesh ref={outerRef}>
          <torusGeometry args={[1.65, 0.032, 16, 100]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#22d3ee"
            emissiveIntensity={0.95}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>

        {/* Middle violet gimbal ring */}
        <mesh ref={midRef} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.28, 0.028, 16, 90]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#8b5cf6"
            emissiveIntensity={0.9}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>

        {/* Inner faceted dodecahedron crystal */}
        <mesh ref={innerRef}>
          <dodecahedronGeometry args={[0.78, 0]} />
          <meshPhysicalMaterial
            color="#0f172a"
            emissive="#2563eb"
            emissiveIntensity={0.55}
            metalness={0.92}
            roughness={0.14}
            clearcoat={1}
          />
        </mesh>

        {/* Subtle wireframe halo */}
        <mesh>
          <dodecahedronGeometry args={[0.98, 0]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.28} />
        </mesh>
      </group>
    </Float>
  )
}

const focusIcons = [Code2, Server, Layers, Database, Code2, Layers]

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Left: Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
              01 / About Me
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Beyond the <span className="text-gradient">Code.</span>
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-400 sm:text-lg">
              {PERSONAL_INFO.aboutParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Focus Areas */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PERSONAL_INFO.focusAreas.map((area, idx) => {
                const Icon = focusIcons[idx % focusIcons.length]
                return (
                  <div
                    key={area}
                    className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 text-sm text-slate-200 transition-colors hover:border-cyan-400/30 hover:bg-white/[0.04]"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{area}</span>
                  </div>
                )
              })}
            </div>

            {/* Editable Statistics */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {ABOUT_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass rounded-2xl p-5"
                >
                  <div className="font-display text-3xl font-bold text-white">{stat.value}</div>
                  <div className="mt-1 text-xs font-medium text-slate-300">{stat.label}</div>
                  <div className="mt-1 font-mono text-[10px] text-slate-500">{stat.note}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Interactive 3D visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass relative flex h-[400px] w-full flex-col items-center justify-center overflow-hidden rounded-3xl sm:h-[440px]">
              <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-70" />
              <div className="pointer-events-none absolute inset-0 opacity-65">
                <Canvas camera={{ position: [0, 0, 5.4], fov: 45 }} gl={{ antialias: true, alpha: true }}>
                  <ambientLight intensity={0.6} />
                  <directionalLight position={[4, 5, 4]} intensity={1.6} color="#93c5fd" />
                  <pointLight position={[-4, -2, 3]} intensity={1.2} color="#22d3ee" />
                  <AstrolabeCore />
                </Canvas>
              </div>

              {/* Profile portrait centered over the 3D Astrolabe */}
              <div className="relative z-10 -mt-10 flex flex-col items-center">
                <div className="rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-violet-600 p-[3px] shadow-[0_0_45px_rgba(34,211,238,0.3)]">
                  <div className="h-44 w-44 overflow-hidden rounded-full bg-white ring-4 ring-[#07080d]/90 sm:h-52 sm:w-52">
                    <img
                      src={PERSONAL_INFO.profileImage}
                      alt={PERSONAL_INFO.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
                <p className="mt-4 font-display text-lg font-semibold tracking-tight text-white">
                  {PERSONAL_INFO.name}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300/90">
                  Full Stack Developer
                </p>
              </div>

              <div className="pointer-events-none absolute bottom-5 left-5 right-5 z-10 flex items-center justify-between rounded-2xl border border-white/10 bg-[#07080d]/80 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-cyan-400">
                    Focus
                  </p>
                  <p className="text-xs font-medium text-white">Full Stack Architecture</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-violet-400">
                    Location
                  </p>
                  <p className="text-xs font-medium text-slate-200">Kerala, India</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
