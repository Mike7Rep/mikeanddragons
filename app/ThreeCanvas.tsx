// app/threeCanvas.tsx

"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"

export default function ThreeCanvas
(

) {

  return (
    <section className="mx-auto h-[80vh] w-[80%]">
      <Canvas
        camera={{
          position: [5, 5, 3],
          fov: 60,
        }}
        shadows={"basic"}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 20, 20]} castShadow intensity={1.2} />

        <mesh receiveShadow position={[0, 0, 0]}>
          <boxGeometry args={[10, 1, 10]} />
          <meshStandardMaterial color="green" />
        </mesh>

        <gridHelper args={[10, 10, ]} position={[0, 0.51, 0]} />

        <mesh castShadow position={[3.5, 1, 3.5]}>
          <cylinderGeometry args={[0.4, 0.4, 2, 32]} />
          <meshStandardMaterial color="blue" />
        </mesh>

        <mesh castShadow position={[-3.5, 1, -3.5]}>
          <cylinderGeometry args={[0.4, 0.4, 2, 32]} />
          <meshStandardMaterial color="red" />
        </mesh>

        <OrbitControls
          enablePan={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 4}
        />
      </Canvas>
    </section>
  )
}