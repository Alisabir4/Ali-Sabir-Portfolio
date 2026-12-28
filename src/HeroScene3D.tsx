import { Component, useMemo, useRef, type ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { BufferGeometry, Float32BufferAttribute, Group, MathUtils } from 'three'

const pointPositions = (() => {
  const values = new Float32Array(96 * 3)
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < 96; i += 1) {
    const y = 1 - (i / 95) * 2
    const radius = Math.sqrt(1 - y * y) * 2.42
    const angle = goldenAngle * i
    values[i * 3] = Math.cos(angle) * radius
    values[i * 3 + 1] = y * 2.42
    values[i * 3 + 2] = Math.sin(angle) * radius
  }
  return values
})()

function NetworkField() {
  const links = useMemo(() => {
    const positions: number[] = []
    for (let i = 0; i < 96; i += 1) {
      for (const offset of [7, 19]) {
        const next = i + offset
        if (next < 96 && (i + next) % 3 !== 0) {
          positions.push(
            pointPositions[i * 3], pointPositions[i * 3 + 1], pointPositions[i * 3 + 2],
            pointPositions[next * 3], pointPositions[next * 3 + 1], pointPositions[next * 3 + 2],
          )
        }
      }
    }
    const geometry: BufferGeometry = new BufferGeometry()
    geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
    return geometry
  }, [])

  return <group>
    <points>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[pointPositions, 3]} /></bufferGeometry>
      <pointsMaterial color="#a78bfa" size={0.027} transparent opacity={0.68} sizeAttenuation depthWrite={false} />
    </points>
    <lineSegments geometry={links}><lineBasicMaterial color="#7461b9" transparent opacity={0.19} depthWrite={false} /></lineSegments>
  </group>
}

function Core() {
  const group = useRef<Group>(null)
  useFrame(({ clock, pointer }, delta) => {
    if (!group.current) return
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, clock.elapsedTime * 0.12 + pointer.x * 0.2, 2.1, delta)
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, pointer.y * 0.13 + Math.sin(clock.elapsedTime * 0.3) * 0.04, 2.1, delta)
  })

  return <group ref={group}>
    <mesh>
      <icosahedronGeometry args={[1.12, 2]} />
      <meshPhysicalMaterial color="#756fae" emissive="#292842" emissiveIntensity={0.2} metalness={0.3} roughness={0.4} clearcoat={0.65} clearcoatRoughness={0.24} />
    </mesh>
    <mesh scale={1.012}>
      <icosahedronGeometry args={[1.12, 2]} />
      <meshBasicMaterial color="#c1c4dc" wireframe transparent opacity={0.14} depthWrite={false} />
    </mesh>
    <mesh rotation={[0.55, 0.2, -0.32]}>
      <torusGeometry args={[1.56, 0.009, 5, 120]} />
      <meshBasicMaterial color="#a5c3d7" transparent opacity={0.42} />
    </mesh>
    <mesh rotation={[-0.7, 0.38, 0.42]}>
      <torusGeometry args={[1.72, 0.006, 5, 120]} />
      <meshBasicMaterial color="#b6b1df" transparent opacity={0.34} />
    </mesh>
    <mesh position={[1.6, 0.45, 0.12]}>
      <sphereGeometry args={[0.065, 12, 10]} />
      <meshBasicMaterial color="#d4e4ec" />
    </mesh>
    <mesh position={[-1.42, -0.64, 0.4]}>
      <sphereGeometry args={[0.047, 10, 8]} />
      <meshBasicMaterial color="#d7d1ec" />
    </mesh>
  </group>
}

type BoundaryProps = { children: ReactNode; fallback: ReactNode }
type BoundaryState = { failed: boolean }

class SceneBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { failed: false }
  static getDerivedStateFromError(): BoundaryState { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

export function HeroSceneFallback() {
  return <div className="scene-css-fallback" aria-hidden="true"><span className="fallback-orb" /><i className="fallback-ring ring-a" /><i className="fallback-ring ring-b" /><span className="fallback-spark spark-a" /><span className="fallback-spark spark-b" /></div>
}

export default function HeroScene3D() {
  return <SceneBoundary fallback={<HeroSceneFallback />}>
    <Canvas className="hero-webgl-canvas" dpr={[1, 1.25]} camera={{ position: [0, 0, 6.2], fov: 43 }} gl={{ alpha: true, antialias: false, powerPreference: 'low-power', stencil: false, depth: true }}>
      <ambientLight intensity={1.05} />
      <pointLight position={[3.5, 2.8, 4]} intensity={16} color="#b9b1e2" distance={9} />
      <pointLight position={[-3.2, -1.3, 1.5]} intensity={9} color="#98b4cd" distance={8} />
      <NetworkField />
      <Core />
    </Canvas>
  </SceneBoundary>
}
