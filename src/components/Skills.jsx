import { useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { SKILL_CATEGORIES } from '../data/portfolioData'

function SkillOrbit({ activeColor, activeIndex }) {
  const groupRef = useRef()
  const prismRef = useRef()

  const tracks = useMemo(
    () => [
      { radius: 1.55, tilt: [Math.PI / 2.6, 0.15, 0], color: '#22d3ee' },
      { radius: 2.05, tilt: [Math.PI / 2.1, -0.35, 0.2], color: '#3b82f6' },
      { radius: 2.45, tilt: [Math.PI / 1.85, 0.4, -0.25], color: '#8b5cf6' },
    ],
    [],
  )

  const nodes = useMemo(() => {
    const all = SKILL_CATEGORIES.flatMap((cat) =>
      cat.skills.map((s) => ({ ...s, color: cat.color })),
    )
    return all.map((item, i) => {
      const track = tracks[i % tracks.length]
      const angle = (i / all.length) * Math.PI * 2
      const pos = new THREE.Vector3(
        Math.cos(angle) * track.radius,
        0,
        Math.sin(angle) * track.radius,
      )
      pos.applyEuler(new THREE.Euler(track.tilt[0], track.tilt[1], track.tilt[2]))
      return {
        ...item,
        position: [pos.x, pos.y, pos.z],
      }
    })
  }, [tracks])

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16
    }
    if (prismRef.current) {
      prismRef.current.rotation.y -= delta * 0.45
      prismRef.current.rotation.x += delta * 0.2
    }
  })

  return (
    <Float speed={1.4} rotationIntensity={0.14} floatIntensity={0.22}>
      <group ref={groupRef}>
        {/* Central pulsing crystal prism */}
        <mesh ref={prismRef}>
          <octahedronGeometry args={[0.62, 0]} />
          <meshPhysicalMaterial
            color="#0f172a"
            emissive={activeColor}
            emissiveIntensity={0.95}
            metalness={0.92}
            roughness={0.15}
            clearcoat={1}
          />
        </mesh>

        {/* Three concentric orbital radar tracks */}
        {tracks.map((track, idx) => (
          <mesh key={idx} rotation={track.tilt}>
            <torusGeometry args={[track.radius, 0.012, 12, 100]} />
            <meshStandardMaterial
              color={track.color}
              emissive={track.color}
              emissiveIntensity={0.65}
              transparent
              opacity={0.45}
            />
          </mesh>
        ))}

        {/* Spherical skill beacons */}
        {nodes.map((node, idx) => {
          const isActive = idx === activeIndex
          return (
            <mesh key={node.name} position={node.position} scale={isActive ? 1.8 : 1}>
              <sphereGeometry args={[0.11, 16, 16]} />
              <meshStandardMaterial
                color={isActive ? '#ffffff' : node.color}
                emissive={node.color}
                emissiveIntensity={isActive ? 2.0 : 0.9}
                metalness={0.6}
                roughness={0.2}
              />
            </mesh>
          )
        })}
      </group>
    </Float>
  )
}

export default function Skills() {
  const flatSkills = useMemo(
    () =>
      SKILL_CATEGORIES.flatMap((cat) =>
        cat.skills.map((s) => ({ ...s, category: cat.title, color: cat.color })),
      ),
    [],
  )

  const [activeCategory, setActiveCategory] = useState('all')
  const [hoveredSkill, setHoveredSkill] = useState(flatSkills[0])

  const activeIndex = flatSkills.findIndex((s) => s.name === hoveredSkill?.name)
  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeCategory)

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
              02 / Technical Skills
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              My Technology <span className="text-gradient">Stack.</span>
            </h2>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                activeCategory === 'all'
                  ? 'border border-cyan-400/50 bg-cyan-500/15 text-cyan-200'
                  : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
              }`}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'border border-cyan-400/50 bg-cyan-500/15 text-cyan-200'
                    : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          {/* Interactive 3D Skill Orbit */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="glass relative h-[360px] w-full overflow-hidden rounded-3xl sm:h-[420px]">
              <Canvas camera={{ position: [0, 0, 5.6], fov: 46 }} gl={{ antialias: true, alpha: true }}>
                <ambientLight intensity={0.55} />
                <directionalLight position={[4, 5, 4]} intensity={1.5} color="#93c5fd" />
                <pointLight position={[-4, -2, 3]} intensity={1.3} color={hoveredSkill?.color || '#22d3ee'} />
                <SkillOrbit
                  activeColor={hoveredSkill?.color || '#22d3ee'}
                  activeIndex={activeIndex}
                />
              </Canvas>

              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-[#07080d]/85 p-4 backdrop-blur-md">
                <AnimatePresence mode="wait">
                  {hoveredSkill && (
                    <motion.div
                      key={hoveredSkill.name}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-base font-semibold text-white">
                          {hoveredSkill.name}
                        </span>
                        <span
                          className="rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                          style={{
                            color: hoveredSkill.color,
                            backgroundColor: `${hoveredSkill.color}1a`,
                            border: `1px solid ${hoveredSkill.color}44`,
                          }}
                        >
                          {hoveredSkill.category}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                        {hoveredSkill.short}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Categorized Skill Grid */}
          <div className="space-y-8 lg:col-span-7">
            {visibleCategories.map((cat) => (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass rounded-3xl p-6 sm:p-7"
              >
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-display text-xl font-semibold text-white">{cat.title}</h3>
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: cat.color, boxShadow: `0 0 12px ${cat.color}` }}
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  {cat.skills.map((skill) => {
                    const isSelected = hoveredSkill?.name === skill.name
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onMouseEnter={() =>
                          setHoveredSkill({ ...skill, category: cat.title, color: cat.color })
                        }
                        onFocus={() =>
                          setHoveredSkill({ ...skill, category: cat.title, color: cat.color })
                        }
                        onClick={() =>
                          setHoveredSkill({ ...skill, category: cat.title, color: cat.color })
                        }
                        className={`group flex items-center gap-2.5 rounded-2xl border px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                          isSelected
                            ? 'border-cyan-400/60 bg-white/[0.08] text-white shadow-[0_0_20px_rgba(34,211,238,0.12)]'
                            : 'border-white/[0.08] bg-white/[0.02] text-slate-300 hover:border-white/25 hover:bg-white/[0.05] hover:text-white'
                        }`}
                      >
                        <span
                          className="font-mono text-xs font-semibold"
                          style={{ color: cat.color }}
                        >
                          {skill.symbol}
                        </span>
                        <span>{skill.name}</span>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
