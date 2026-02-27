"use client"

import { useRef, useState, forwardRef, useImperativeHandle } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { PersonModel } from "./PersonModel"
import { useKeyboard } from "../hooks/useKeyboard"

const MOVE_SPEED = 3
const ROTATION_SPEED = 10
const JUMP_IMPULSE = 6
const GRAVITY = 18

const WALL_HEIGHT = 3

const STAIR = { minX: 0.6, maxX: 3.4, minZ: -6, maxZ: -3.3 }

const GROUND_WALKABLE = [
  { minX: -13.7, maxX: -5.3, minZ: -4.7, maxZ: 4.7 },
  { minX: -4.7, maxX: 4.7, minZ: -4.7, maxZ: 4.7 },
  { minX: 5.3, maxX: 13.7, minZ: -4.7, maxZ: 4.7 },
  { minX: -5.3, maxX: -4.7, minZ: -1.2, maxZ: 1.2 },
  { minX: 4.7, maxX: 5.3, minZ: -1.2, maxZ: 1.2 },
]

const LOFT_WALKABLE = { minX: -3.7, maxX: 3.7, minZ: -9.5, maxZ: -6 }

function inStairZone(x: number, z: number): boolean {
  return x >= STAIR.minX && x <= STAIR.maxX && z >= STAIR.minZ && z <= STAIR.maxZ
}

function getGroundY(x: number, z: number, currentY: number): number {
  if (inStairZone(x, z)) {
    const t = (-3.3 - z) / (-3.3 - -6)
    return Math.max(0, Math.min(WALL_HEIGHT, t * WALL_HEIGHT))
  }
  if (
    currentY > 1.5 &&
    x >= LOFT_WALKABLE.minX && x <= LOFT_WALKABLE.maxX &&
    z >= LOFT_WALKABLE.minZ && z <= LOFT_WALKABLE.maxZ
  ) {
    return WALL_HEIGHT
  }
  return 0
}

function isWalkable(x: number, z: number, currentY: number): boolean {
  if (inStairZone(x, z)) return true

  if (currentY > 1.5) {
    return (
      x >= LOFT_WALKABLE.minX && x <= LOFT_WALKABLE.maxX &&
      z >= LOFT_WALKABLE.minZ && z <= LOFT_WALKABLE.maxZ
    )
  }

  return GROUND_WALKABLE.some(
    (a) => x >= a.minX && x <= a.maxX && z >= a.minZ && z <= a.maxZ,
  )
}

function getRoomName(x: number, y: number): string {
  if (y > 1.5) return "Loft"
  if (x < -5) return "Bedroom"
  if (x > 5) return "Kitchen"
  return "Living Room"
}

interface CharacterProps {
  scale?: number
  onRoomChange?: (room: string) => void
  positionRef?: React.MutableRefObject<{ x: number; z: number; y: number }>
  joystickRef?: React.MutableRefObject<{ x: number; y: number }>
}

export const Character = forwardRef<THREE.Group, CharacterProps>(
  function Character({ scale = 0.1, onRoomChange, positionRef, joystickRef }, ref) {
    const groupRef = useRef<THREE.Group>(null!)
    const [isWalking, setIsWalking] = useState(false)
    const keys = useKeyboard()
    const currentAngle = useRef(0)
    const velocityY = useRef(0)
    const wasHoldingSpace = useRef(false)
    const lastRoom = useRef("Living Room")

    useImperativeHandle(ref, () => groupRef.current)

    useFrame((_, delta) => {
      if (!groupRef.current) return

      const direction = new THREE.Vector3(0, 0, 0)

      if (keys.current.has("ArrowUp") || keys.current.has("w") || keys.current.has("W"))
        direction.z -= 1
      if (keys.current.has("ArrowDown") || keys.current.has("s") || keys.current.has("S"))
        direction.z += 1
      if (keys.current.has("ArrowLeft") || keys.current.has("a") || keys.current.has("A"))
        direction.x -= 1
      if (keys.current.has("ArrowRight") || keys.current.has("d") || keys.current.has("D"))
        direction.x += 1

      if (joystickRef) {
        const jx = joystickRef.current.x
        const jy = joystickRef.current.y
        const deadzone = 0.15
        if (Math.abs(jx) > deadzone || Math.abs(jy) > deadzone) {
          direction.x += jx
          direction.z += jy
        }
      }

      const isMoving = direction.length() > 0
      const curY = groupRef.current.position.y

      if (isMoving) {
        direction.normalize()

        const newX = groupRef.current.position.x + direction.x * MOVE_SPEED * delta
        const newZ = groupRef.current.position.z + direction.z * MOVE_SPEED * delta

        if (isWalkable(newX, newZ, curY)) {
          groupRef.current.position.x = newX
          groupRef.current.position.z = newZ
        } else if (isWalkable(newX, groupRef.current.position.z, curY)) {
          groupRef.current.position.x = newX
        } else if (isWalkable(groupRef.current.position.x, newZ, curY)) {
          groupRef.current.position.z = newZ
        }

        const targetAngle = Math.atan2(direction.x, direction.z)
        let angleDiff = targetAngle - currentAngle.current
        while (angleDiff > Math.PI) angleDiff -= Math.PI * 2
        while (angleDiff < -Math.PI) angleDiff += Math.PI * 2
        currentAngle.current += angleDiff * Math.min(1, ROTATION_SPEED * delta)
        groupRef.current.rotation.y = currentAngle.current
      }

      const groundY = getGroundY(
        groupRef.current.position.x,
        groupRef.current.position.z,
        curY,
      )

      const isGrounded = groupRef.current.position.y <= groundY + 0.05
      const holdingSpace = keys.current.has(" ")

      if (isGrounded && holdingSpace && !wasHoldingSpace.current) {
        velocityY.current = JUMP_IMPULSE
      }
      wasHoldingSpace.current = holdingSpace

      velocityY.current -= GRAVITY * delta
      groupRef.current.position.y += velocityY.current * delta

      if (groupRef.current.position.y < groundY) {
        groupRef.current.position.y = groundY
        velocityY.current = 0
      }

      if (positionRef) {
        positionRef.current = {
          x: groupRef.current.position.x,
          z: groupRef.current.position.z,
          y: groupRef.current.position.y,
        }
      }

      const room = getRoomName(groupRef.current.position.x, groupRef.current.position.y)
      if (room !== lastRoom.current) {
        lastRoom.current = room
        onRoomChange?.(room)
      }

      if (isMoving !== isWalking) {
        setIsWalking(isMoving)
      }
    })

    return (
      <group ref={groupRef} position={[0, 0, 0]}>
        <PersonModel scale={scale} isWalking={isWalking} coucouTrigger={0} />
      </group>
    )
  },
)
