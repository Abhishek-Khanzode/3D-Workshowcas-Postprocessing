"use client"

import { useRef, useEffect } from "react"
import { useFrame } from "@react-three/fiber"
import { useGLTF, Center } from "@react-three/drei"
import * as THREE from "three"

const Model = () => {
  const modelRef = useRef()
  const { scene } = useGLTF("/model.glb")

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.material = new THREE.MeshNormalMaterial({
          transparent: true,
          opacity: 1,
        })
      }
    })
  }, [scene])

  useFrame((_, delta) => {
    if (!modelRef.current) return
    modelRef.current.rotation.y += delta * 0.35
  })

  return (
    <Center>
      <primitive
        ref={modelRef}
        object={scene}
        scale={0.5}
      />
    </Center>
  )
}

export default Model
