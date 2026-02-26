"use client"

import { useRef, useMemo } from "react"
import * as THREE from "three"
import { useGLTF } from "@react-three/drei"
import { Character } from "./Character"
import { CameraFollow } from "./CameraFollow"
import { FurnitureItem } from "./FurnitureItem"

const WALL_HEIGHT = 3
const WALL_THICKNESS = 0.2

const COLORS = {
  wallLight: "#e8e0d5",
  wallKitchen: "#dde5e8",
  wallBedroom: "#e5dde8",
  ceiling: "#f5f0e8",
}

interface FurnitureDef {
  name: string
  position: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
}

const LIVING_ROOM: FurnitureDef[] = [
  { name: "loungeSofa", position: [0, 0, -4.2] },
  { name: "loungeChairRelax", position: [3.5, 0, -2], rotation: [0, -Math.PI / 2, 0] },
  { name: "tableCoffeeSquare", position: [0, 0, -2] },
  { name: "rugRound", position: [0, 0.01, -2.5], scale: 1.8 },
  { name: "cabinetTelevision", position: [4.2, 0, -2], rotation: [0, -Math.PI / 2, 0] },
  { name: "televisionModern", position: [4.2, 0.65, -2], rotation: [0, -Math.PI / 2, 0] },
  { name: "bookcaseClosedWide", position: [-4.5, 0, 3], rotation: [0, Math.PI / 2, 0] },
  { name: "books", position: [-4.2, 0.7, 3.5] },
  { name: "lampRoundFloor", position: [2, 0, -4.2] },
  { name: "pottedPlant", position: [4, 0, 4] },
  { name: "plantSmall2", position: [-4, 0, 4] },
  { name: "sideTable", position: [-2.5, 0, -4.2] },
  { name: "speaker", position: [-2.5, 0.5, -4.2] },
  { name: "ceilingFan", position: [0, 2.8, 0] },
  { name: "bear", position: [0.5, 0.4, -4.1] },
]

const KITCHEN: FurnitureDef[] = [
  { name: "kitchenCabinet", position: [6.5, 0, -4.5] },
  { name: "kitchenCabinetDrawer", position: [8, 0, -4.5] },
  { name: "kitchenSink", position: [9.5, 0, -4.5] },
  { name: "kitchenStoveElectric", position: [11, 0, -4.5] },
  { name: "kitchenFridgeLarge", position: [13, 0, -4.2] },
  { name: "hoodModern", position: [11, 1.5, -4.7] },
  { name: "kitchenCabinetUpper", position: [6.5, 1.8, -4.7] },
  { name: "kitchenCabinetUpperDouble", position: [8.5, 1.8, -4.7] },
  { name: "kitchenCoffeeMachine", position: [6.5, 0.9, -4.2] },
  { name: "toaster", position: [8, 0.9, -4.2] },
  { name: "table", position: [9.5, 0, 2] },
  { name: "chair", position: [8.3, 0, 2], rotation: [0, Math.PI / 2, 0] },
  { name: "chair", position: [10.7, 0, 2], rotation: [0, -Math.PI / 2, 0] },
  { name: "chair", position: [9.5, 0, 0.8] },
  { name: "chair", position: [9.5, 0, 3.2], rotation: [0, Math.PI, 0] },
  { name: "trashcan", position: [13, 0, 4] },
]

const BEDROOM: FurnitureDef[] = [
  { name: "bedDouble", position: [-9.5, 0, -3.5] },
  { name: "cabinetBed", position: [-7, 0, -4.2] },
  { name: "cabinetBedDrawer", position: [-12, 0, -4.2] },
  { name: "lampSquareTable", position: [-7, 0.5, -4.2] },
  { name: "desk", position: [-13.2, 0, 2], rotation: [0, Math.PI / 2, 0] },
  { name: "chairDesk", position: [-12, 0, 2], rotation: [0, -Math.PI / 2, 0] },
  { name: "laptop", position: [-13.2, 0.75, 2] },
  { name: "bookcaseOpen", position: [-13.2, 0, -2], rotation: [0, Math.PI / 2, 0] },
  { name: "coatRackStanding", position: [-6, 0, 3.5] },
  { name: "rugRectangle", position: [-9.5, 0.01, 0], scale: 1.5 },
  { name: "pillow", position: [-9, 0.5, -4] },
  { name: "pillowBlue", position: [-10, 0.5, -3.8] },
  { name: "bear", position: [-8.5, 0.5, -3.2] },
  { name: "plantSmall1", position: [-13, 0, -4] },
  { name: "lampWall", position: [-13.5, 2, 2] },
]

function createWoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas")
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext("2d")!

  ctx.fillStyle = "#a07045"
  ctx.fillRect(0, 0, 256, 256)

  for (let i = 0; i < 4; i++) {
    const y = i * 64
    const r = 155 + Math.floor(Math.random() * 30 - 15)
    const g = 110 + Math.floor(Math.random() * 20 - 10)
    const b = 68 + Math.floor(Math.random() * 15 - 7)
    ctx.fillStyle = `rgb(${r}, ${g}, ${b})`
    ctx.fillRect(0, y + 1, 256, 62)

    ctx.fillStyle = "rgba(50, 30, 15, 0.45)"
    ctx.fillRect(0, y, 256, 1)

    for (let j = 0; j < 10; j++) {
      ctx.strokeStyle = `rgba(80, 50, 25, ${0.03 + Math.random() * 0.07})`
      ctx.beginPath()
      ctx.moveTo(0, y + 5 + Math.random() * 54)
      ctx.lineTo(256, y + 5 + Math.random() * 54)
      ctx.stroke()
    }
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(5, 5)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function createTileTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas")
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext("2d")!

  const ts = 64
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      const shade = 195 + Math.floor(Math.random() * 18 - 9)
      ctx.fillStyle = `rgb(${shade + 5}, ${shade}, ${shade - 5})`
      ctx.fillRect(i * ts + 1, j * ts + 1, ts - 2, ts - 2)
    }
  }

  ctx.fillStyle = "rgba(110, 100, 90, 0.3)"
  for (let i = 0; i <= 4; i++) {
    ctx.fillRect(i * ts, 0, 1, 256)
    ctx.fillRect(0, i * ts, 256, 1)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(4, 4)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function Wall({
  position,
  size,
  color = COLORS.wallLight,
}: {
  position: [number, number, number]
  size: [number, number, number]
  color?: string
}) {
  return (
    <mesh position={position} receiveShadow castShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.92} metalness={0.02} />
    </mesh>
  )
}

interface SceneProps {
  onRoomChange?: (room: string) => void
  characterPosRef?: React.MutableRefObject<{ x: number; z: number }>
}

export function Scene({ onRoomChange, characterPosRef }: SceneProps) {
  const characterRef = useRef<THREE.Group>(null)
  const h = WALL_HEIGHT
  const t = WALL_THICKNESS

  const woodTex = useMemo(() => createWoodTexture(), [])
  const tileTex = useMemo(() => createTileTexture(), [])

  return (
    <>
      <CameraFollow target={characterRef} />

      {/* ─── GLOBAL LIGHTING ─── */}
      <ambientLight intensity={0.18} color="#ffeedd" />
      <directionalLight
        position={[5, 15, 10]}
        intensity={0.65}
        color="#fff5e6"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0001}
      />
      <directionalLight position={[0, 5, 10]} intensity={0.2} color="#d4e5f7" />

      {/* ─── LIVING ROOM LIGHTS ─── */}
      <pointLight
        position={[0, h - 0.3, 0]}
        intensity={1}
        color="#ffe4c4"
        distance={14}
        decay={2}
        castShadow
      />
      <pointLight
        position={[2, 1.2, -4.2]}
        intensity={0.5}
        color="#ffd699"
        distance={5}
        decay={2}
      />

      {/* ─── KITCHEN LIGHTS ─── */}
      <pointLight
        position={[9.5, h - 0.3, 0]}
        intensity={1}
        color="#e8f0ff"
        distance={14}
        decay={2}
        castShadow
      />
      <pointLight
        position={[9, 1.5, -4]}
        intensity={0.35}
        color="#ffffff"
        distance={6}
        decay={2}
      />

      {/* ─── BEDROOM LIGHTS ─── */}
      <pointLight
        position={[-9.5, h - 0.3, 0]}
        intensity={0.7}
        color="#ffe4c4"
        distance={14}
        decay={2}
        castShadow
      />
      <pointLight
        position={[-7, 1, -4.2]}
        intensity={0.4}
        color="#ffcc80"
        distance={5}
        decay={2}
      />
      <pointLight
        position={[-13.2, 2.2, 2]}
        intensity={0.3}
        color="#ffe0a0"
        distance={4}
        decay={2}
      />

      {/* ─── FLOORS ─── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial map={woodTex} roughness={0.8} metalness={0.05} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[9.5, 0, 0]} receiveShadow>
        <planeGeometry args={[9, 10]} />
        <meshStandardMaterial map={tileTex} roughness={0.75} metalness={0.02} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-9.5, 0, 0]} receiveShadow>
        <planeGeometry args={[9, 10]} />
        <meshStandardMaterial map={woodTex} roughness={0.8} metalness={0.05} />
      </mesh>

      {/* ─── CEILING ─── */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, h, 0]}>
        <planeGeometry args={[28, 10]} />
        <meshStandardMaterial
          color={COLORS.ceiling}
          roughness={0.95}
          metalness={0}
          side={THREE.FrontSide}
        />
      </mesh>

      {/* ─── EXTERIOR WALLS ─── */}
      <Wall position={[0, h / 2, -5]} size={[28 + t, h, t]} />
      <Wall position={[-14, h / 2, 0]} size={[t, h, 10]} color={COLORS.wallBedroom} />
      <Wall position={[14, h / 2, 0]} size={[t, h, 10]} color={COLORS.wallKitchen} />

      {/* ─── INTERIOR WALLS (with doorway gaps) ─── */}
      {/* Bedroom / Living Room divider at x = -5 */}
      <Wall position={[-5, h / 2, -3.1]} size={[t, h, 3.8]} />
      <Wall position={[-5, h / 2, 3.1]} size={[t, h, 3.8]} />
      <Wall position={[-5, h - 0.3, 0]} size={[t, 0.6, 2.4]} />

      {/* Living Room / Kitchen divider at x = 5 */}
      <Wall position={[5, h / 2, -3.1]} size={[t, h, 3.8]} />
      <Wall position={[5, h / 2, 3.1]} size={[t, h, 3.8]} />
      <Wall position={[5, h - 0.3, 0]} size={[t, 0.6, 2.4]} />

      {/* ─── FURNITURE ─── */}
      {LIVING_ROOM.map((f, i) => (
        <FurnitureItem
          key={`lr-${i}`}
          name={f.name}
          position={f.position}
          rotation={f.rotation}
          scale={f.scale}
        />
      ))}
      {KITCHEN.map((f, i) => (
        <FurnitureItem
          key={`k-${i}`}
          name={f.name}
          position={f.position}
          rotation={f.rotation}
          scale={f.scale}
        />
      ))}
      {BEDROOM.map((f, i) => (
        <FurnitureItem
          key={`br-${i}`}
          name={f.name}
          position={f.position}
          rotation={f.rotation}
          scale={f.scale}
        />
      ))}

      {/* ─── CHARACTER ─── */}
      <Character
        ref={characterRef}
        scale={0.1}
        onRoomChange={onRoomChange}
        positionRef={characterPosRef}
      />
    </>
  )
}

// Preload all used models
const ALL_FURNITURE = [...LIVING_ROOM, ...KITCHEN, ...BEDROOM]
const UNIQUE_MODELS = [...new Set(ALL_FURNITURE.map((f) => f.name))]
UNIQUE_MODELS.forEach((name) => {
  useGLTF.preload(`/3D/kenney-furniture-glb/${name}.glb`)
})
