import React from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars, Sky } from '@react-three/drei'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import Hero from './components/Hero'
import Sections from './components/Sections'

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <Stars />
      <Sky sunPosition={[100, 20, 100]} />
      <mesh rotation={[0, 0, 0]}>
        <torusGeometry args={[1, 0.4, 16, 100]} />
        <meshStandardMaterial color="hotpink" />
      </mesh>
      <EffectComposer>
        <Bloom luminanceThreshold={0} luminanceSmoothing={0.9} height={300} />
      </EffectComposer>
      <OrbitControls />
    </>
  )
}

export default function App() {
  return (
    <>
      <Canvas className="fixed top-0 left-0 w-full h-full -z-10">
        <Scene />
      </Canvas>
      <Hero />
      <Sections />
    </>
  )
}
