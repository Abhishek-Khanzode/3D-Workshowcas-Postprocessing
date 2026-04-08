"use client"
import { Center, OrbitControls, ScrollControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import React from 'react'
import Texture from './components/Texture'
import { Bloom, EffectComposer, ToneMapping, } from '@react-three/postprocessing'
import Model from './components/Model'


const page = () => {
  return (
    <>
      <div className="canvas w-full h-screen relative ">
        {/* <h1 className='text-9xl uppercase font-bold absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 '>ShowReel</h1> */}
        <Canvas flat camera={{ fov: 100 }} gl={{ alpha: true }}>
          <ambientLight color="white" intensity={2.0} />
          <OrbitControls />


          <Model />

          <Center>
            <Texture />
          </Center>

          <EffectComposer>
            <Bloom
              mipmapBlur
              intensity={0.5}
              luminanceThreshold={0}
              luminanceSmoothing={0}
            />
          </EffectComposer>
          <ToneMapping adaptive />
        </Canvas>
      </div>
    </>
  )
}

export default page

