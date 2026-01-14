"use client"

import { useTexture } from "@react-three/drei"
import { useFrame } from "@react-three/fiber"
import { useRef } from "react"
import { DoubleSide } from "three"

const Texture = () => {
    const meshes = useRef([])
    const texture = useTexture("/img.png")

    useFrame((_, delta) => {
        meshes.current.forEach((mesh, index) => {
            if (!mesh) return

            if (index === 1) {
                mesh.rotation.y -= delta * 0.2
            }
            else {
                mesh.rotation.y += delta * 0.2
            }
        })
    })

    return (
        <group rotation={[0, 1.1, 0]}>
            {[0, 1.1, 2.2].map((y, i) => (
                <mesh
                    key={i}
                    ref={(el) => (meshes.current[i] = el)}
                    position={[0, y, 0]}
                >
                    <cylinderGeometry args={[1, 1, 1, 60, 60, true]} />
                    <meshStandardMaterial
                        map={texture}
                        transparent
                        opacity={0.65}
                        side={DoubleSide}
                    />
                </mesh>
            ))}
        </group>
    )
}

export default Texture
