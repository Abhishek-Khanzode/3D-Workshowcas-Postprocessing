// "use client"

// import { useTexture } from "@react-three/drei"
// import { useFrame } from "@react-three/fiber"
// import { useRef } from "react"
// import { DoubleSide } from "three"

// const Texture = () => {
//     const meshes = useRef([])
//     const texture = useTexture("/img.png")

//     useFrame((_, delta) => {
//         meshes.current.forEach((mesh, index) => {
//             if (!mesh) return

//             if (index === 1) {
//                 mesh.rotation.y -= delta * 0.2
//             }
//             else {
//                 mesh.rotation.y += delta * 0.2
//             }
//         })
//     })

//     return (
//         <group rotation={[0, 1.1, 0]}>
//             {[0, 1.1, 2.2].map((y, i) => (
//                 <mesh
//                     key={i}
//                     ref={(el) => (meshes.current[i] = el)}
//                     position={[0, y, 0]}
//                 >
//                     <cylinderGeometry args={[1, 1, 1, 60, 60, true]} />
//                     <meshStandardMaterial
//                         map={texture}
//                         transparent
//                         opacity={0.65}
//                         side={DoubleSide}
//                     />
//                 </mesh>
//             ))}
//         </group>
//     )
// }

// export default Texture








"use client"

import { useTexture } from "@react-three/drei"
import { useFrame, useThree } from "@react-three/fiber"
import { useRef } from "react"
import { DoubleSide, Raycaster, Vector2 } from "three"

const Texture = () => {
    const meshRef = useRef()
    const texture = useTexture("/img.png")

    const { camera, gl } = useThree()

    const raycaster = useRef(new Raycaster())
    const mouse = useRef(new Vector2())

    // 🔄 Rotation
    useFrame((_, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.2
        }
    })

    // 🖱️ Click handler
    const handleClick = (event) => {
        const rect = gl.domElement.getBoundingClientRect()

        mouse.current.x =
            ((event.clientX - rect.left) / rect.width) * 2 - 1
        mouse.current.y =
            -((event.clientY - rect.top) / rect.height) * 2 + 1

        raycaster.current.setFromCamera(mouse.current, camera)

        const intersects = raycaster.current.intersectObject(
            meshRef.current
        )

        if (intersects.length > 0) {
            const uv = intersects[0].uv
            if (!uv) return

            const x = uv.x

            console.log("UV X:", x)

            // 🎯 3 SECTIONS (LEFT → RIGHT)
            if (x < 0.33) {
                window.open("https://webdevwithabhi.in", "_blank")
            } 
            else if (x < 0.66) {
                window.open("https://www.awwwards.com", "_blank")
            } 
            else {
                window.open("https://www.cssdesignawwards.com", "_blank")
            }
        }
    }

    return (
        <mesh
            ref={meshRef}
            onClick={handleClick}
            onPointerOver={() => (document.body.style.cursor = "pointer")}
            onPointerOut={() => (document.body.style.cursor = "default")}
        >
            <cylinderGeometry args={[3, 3, 2, 60, 60, true]} />
            <meshStandardMaterial
                map={texture}
                transparent
                opacity={0.65}
                side={DoubleSide}
            />
        </mesh>
    )
}

export default Texture