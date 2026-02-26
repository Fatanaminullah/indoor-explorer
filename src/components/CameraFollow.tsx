"use client"

import { useRef } from "react"
import { useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"

interface CameraFollowProps {
  target: React.RefObject<THREE.Group | null>
}

const CAMERA_OFFSET = new THREE.Vector3(0, 1.8, 3)
const LOOK_OFFSET = new THREE.Vector3(0, 0.8, 0)
const SMOOTH_FACTOR = 0.08

export function CameraFollow({ target }: CameraFollowProps) {
  const { camera } = useThree()
  const smoothedPosition = useRef(new THREE.Vector3())
  const initialized = useRef(false)

  useFrame(() => {
    if (!target.current) return

    const charPos = target.current.position

    const desiredPosition = new THREE.Vector3(
      charPos.x + CAMERA_OFFSET.x,
      charPos.y + CAMERA_OFFSET.y,
      charPos.z + CAMERA_OFFSET.z,
    )

    if (!initialized.current) {
      smoothedPosition.current.copy(desiredPosition)
      initialized.current = true
    } else {
      smoothedPosition.current.lerp(desiredPosition, SMOOTH_FACTOR)
    }

    camera.position.copy(smoothedPosition.current)

    camera.lookAt(
      charPos.x + LOOK_OFFSET.x,
      charPos.y + LOOK_OFFSET.y,
      charPos.z + LOOK_OFFSET.z,
    )
  })

  return null
}
