"use client"

import { useMemo } from "react"
import { useGLTF } from "@react-three/drei"
import * as THREE from "three"

const BASE_PATH = "/3D/kenney-furniture-glb/"

interface FurnitureItemProps {
  name: string
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number | [number, number, number]
}

export function FurnitureItem({
  name,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}: FurnitureItemProps) {
  const { scene } = useGLTF(`${BASE_PATH}${name}.glb`)

  const clone = useMemo(() => {
    const cloned = scene.clone(true)
    cloned.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true
        child.receiveShadow = true
      }
    })
    return cloned
  }, [scene])

  return (
    <primitive
      object={clone}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  )
}
