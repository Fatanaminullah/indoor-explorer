"use client"

import { useRef, useMemo } from "react"
import * as THREE from "three"
import { useGLTF } from "@react-three/drei"
import { Character } from "./Character"
import { CameraFollow } from "./CameraFollow"
import { FurnitureItem } from "./FurnitureItem"

const WALL_HEIGHT = 3
const WALL_THICKNESS = 0.2
const FURNITURE_SCALE = 2

const COLORS = {
  wallLight: "#e8e0d5",
  wallKitchen: "#dde5e8",
  wallBedroom: "#e5dde8",
  ceiling: "#f5f0e8",
  stairWood: "#a07045",
}

interface FurnitureDef {
  name: string
  position: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
}

const LIVING_ROOM: FurnitureDef[] = [
  { name: "loungeSofa", position: [-0.5, 0, -3.8] },
  { name: "loungeChairRelax", position: [2, 0, -1.5], rotation: [0, -Math.PI / 2, 0] },
  { name: "tableCoffeeSquare", position: [-0.5, 0, -1.5] },
  { name: "rugRound", position: [-0.5, 0.01, -2], scale: 3.5 },
  { name: "cabinetTelevision", position: [-4.3, 0, 0], rotation: [0, Math.PI / 2, 0] },
  { name: "televisionModern", position: [-4.3, 1.3, 0], rotation: [0, Math.PI / 2, 0] },
  { name: "bookcaseClosedWide", position: [-4.3, 0, 3], rotation: [0, Math.PI / 2, 0] },
  { name: "lampRoundFloor", position: [1.5, 0, -3.8] },
  { name: "pottedPlant", position: [-4, 0, -3.5] },
  { name: "sideTable", position: [-2.8, 0, -3.8] },
  { name: "speaker", position: [-2.8, 1, -3.8] },
  { name: "ceilingFan", position: [0, 2.7, 0], scale: 1.5 },
  { name: "bear", position: [0.5, 0.65, -3.6] },
  { name: "plantSmall2", position: [2.5, 0, 4] },
]

const KITCHEN: FurnitureDef[] = [
  { name: "kitchenCabinet", position: [6.5, 0, -4] },
  { name: "kitchenCabinetDrawer", position: [8.5, 0, -4] },
  { name: "kitchenSink", position: [10.5, 0, -4] },
  { name: "kitchenStoveElectric", position: [12.5, 0, -4] },
  { name: "kitchenFridgeLarge", position: [13.3, 0, -3.5], rotation: [0, -Math.PI / 2, 0] },
  { name: "hoodModern", position: [12.5, 2.5, -4.5] },
  { name: "kitchenCabinetUpper", position: [6.5, 2.5, -4.6] },
  { name: "kitchenCabinetUpperDouble", position: [9, 2.5, -4.6] },
  { name: "kitchenCoffeeMachine", position: [6.5, 1.5, -3.7] },
  { name: "toaster", position: [8.5, 1.5, -3.7] },
  { name: "table", position: [9, 0, 2] },
  { name: "chair", position: [7.5, 0, 2], rotation: [0, Math.PI / 2, 0] },
  { name: "chair", position: [10.5, 0, 2], rotation: [0, -Math.PI / 2, 0] },
  { name: "chair", position: [9, 0, 0.5] },
  { name: "chair", position: [9, 0, 3.5], rotation: [0, Math.PI, 0] },
  { name: "trashcan", position: [13, 0, 4] },
  { name: "kitchenBlender", position: [10.5, 1.5, -3.7] },
]

const BEDROOM: FurnitureDef[] = [
  { name: "bedDouble", position: [-9.5, 0, -3.5] },
  { name: "cabinetBed", position: [-6.5, 0, -4] },
  { name: "cabinetBedDrawer", position: [-12.5, 0, -4] },
  { name: "lampSquareTable", position: [-6.5, 1, -4] },
  { name: "desk", position: [-13, 0, 2], rotation: [0, Math.PI / 2, 0] },
  { name: "chairDesk", position: [-11.5, 0, 2], rotation: [0, -Math.PI / 2, 0] },
  { name: "laptop", position: [-13, 1.5, 2] },
  { name: "bookcaseOpen", position: [-13, 0, -1], rotation: [0, Math.PI / 2, 0] },
  { name: "coatRackStanding", position: [-6, 0, 3.5] },
  { name: "rugRectangle", position: [-9.5, 0.01, 0], scale: 3 },
  { name: "pillow", position: [-9, 0.9, -3.5] },
  { name: "pillowBlue", position: [-10, 0.9, -3.2] },
  { name: "bear", position: [-8.5, 0.9, -2.8] },
  { name: "plantSmall1", position: [-13, 0, -3.5] },
  { name: "lampWall", position: [-13.5, 2.5, 2] },
]

const LOFT: FurnitureDef[] = [
  { name: "desk", position: [-2, 3, -9] },
  { name: "chairDesk", position: [-2, 3, -7.5] },
  { name: "bookcaseClosedDoors", position: [-3.5, 3, -9.5] },
  { name: "benchCushion", position: [2, 3, -9], rotation: [0, Math.PI, 0] },
  { name: "lampRoundFloor", position: [3, 3, -9.5] },
  { name: "pottedPlant", position: [-3.5, 3, -6.5] },
  { name: "rugRounded", position: [0, 3.01, -8], scale: 3.5 },
  { name: "radio", position: [3, 3, -6.5] },
  { name: "plantSmall3", position: [3.2, 3, -9.5] },
  { name: "bookcaseOpen", position: [3.5, 3, -8], rotation: [0, -Math.PI / 2, 0] },
  { name: "lampWall", position: [-3.8, 5, -8] },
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

function Staircase() {
  const STEPS = 12
  const TOTAL_Z = 2.7
  const STEP_D = TOTAL_Z / STEPS
  const STEP_H = WALL_HEIGHT / STEPS
  const WIDTH = 2.8
  const CX = 2

  return (
    <group>
      {Array.from({ length: STEPS }, (_, i) => (
        <mesh
          key={i}
          position={[
            CX,
            (STEP_H * (i + 1)) / 2,
            -3.3 - (i + 0.5) * STEP_D,
          ]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[WIDTH, STEP_H * (i + 1), STEP_D]} />
          <meshStandardMaterial color={COLORS.stairWood} roughness={0.8} />
        </mesh>
      ))}
      {/* Left railing */}
      <mesh position={[0.5, WALL_HEIGHT / 2, -4.65]} castShadow>
        <boxGeometry args={[0.08, WALL_HEIGHT, TOTAL_Z + 0.3]} />
        <meshStandardMaterial color="#5a3a1a" roughness={0.7} />
      </mesh>
      {/* Railing top bar */}
      <mesh position={[0.5, 2.1, -4.65]}>
        <boxGeometry args={[0.12, 0.06, TOTAL_Z + 0.3]} />
        <meshStandardMaterial color="#5a3a1a" roughness={0.7} />
      </mesh>
      {/* Railing posts */}
      {Array.from({ length: 6 }, (_, i) => (
        <mesh
          key={`post-${i}`}
          position={[0.5, 1.05, -3.4 - i * 0.45]}
          castShadow
        >
          <boxGeometry args={[0.05, 2.1, 0.05]} />
          <meshStandardMaterial color="#5a3a1a" roughness={0.7} />
        </mesh>
      ))}
    </group>
  )
}

function renderFurniture(
  items: FurnitureDef[],
  prefix: string,
) {
  return items.map((f, i) => (
    <FurnitureItem
      key={`${prefix}-${i}`}
      name={f.name}
      position={f.position}
      rotation={f.rotation}
      scale={f.scale ?? FURNITURE_SCALE}
    />
  ))
}

interface SceneProps {
  onRoomChange?: (room: string) => void
  characterPosRef?: React.MutableRefObject<{ x: number; z: number; y: number }>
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
      <ambientLight intensity={0.2} color="#ffeedd" />
      <directionalLight
        position={[5, 15, 10]}
        intensity={0.7}
        color="#fff5e6"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
        shadow-bias={-0.0001}
      />
      <directionalLight position={[0, 5, 10]} intensity={0.2} color="#d4e5f7" />

      {/* ─── LIVING ROOM LIGHTS ─── */}
      <pointLight position={[0, h - 0.3, 0]} intensity={1} color="#ffe4c4" distance={14} decay={2} castShadow />
      <pointLight position={[1.5, 1.5, -3.8]} intensity={0.6} color="#ffd699" distance={6} decay={2} />

      {/* ─── KITCHEN LIGHTS ─── */}
      <pointLight position={[9.5, h - 0.3, 0]} intensity={1} color="#e8f0ff" distance={14} decay={2} castShadow />
      <pointLight position={[9, 1.5, -4]} intensity={0.35} color="#ffffff" distance={6} decay={2} />

      {/* ─── BEDROOM LIGHTS ─── */}
      <pointLight position={[-9.5, h - 0.3, 0]} intensity={0.7} color="#ffe4c4" distance={14} decay={2} castShadow />
      <pointLight position={[-6.5, 1.5, -4]} intensity={0.4} color="#ffcc80" distance={5} decay={2} />
      <pointLight position={[-13, 2.5, 2]} intensity={0.3} color="#ffe0a0" distance={4} decay={2} />

      {/* ─── LOFT LIGHTS ─── */}
      <pointLight position={[0, 5.5, -8]} intensity={1} color="#ffe4c4" distance={10} decay={2} castShadow />
      <pointLight position={[3, 4.2, -9.5]} intensity={0.5} color="#ffd699" distance={5} decay={2} />
      <pointLight position={[-3.8, 5.2, -8]} intensity={0.3} color="#ffe0a0" distance={4} decay={2} />

      {/* ═══ GROUND FLOOR ═══ */}

      {/* Floors */}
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

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, h, 0]}>
        <planeGeometry args={[28, 10]} />
        <meshStandardMaterial color={COLORS.ceiling} roughness={0.95} metalness={0} side={THREE.FrontSide} />
      </mesh>

      {/* ─── GROUND FLOOR EXTERIOR WALLS ─── */}
      {/* Back wall LEFT of stair opening */}
      <Wall position={[-6.6, h / 2, -5]} size={[14.8, h, t]} />
      {/* Back wall RIGHT of stair opening */}
      <Wall position={[8.6, h / 2, -5]} size={[10.8, h, t]} />
      {/* Back wall ABOVE stair opening */}
      <Wall position={[2, h - 0.25, -5]} size={[2.8, 0.5, t]} />

      {/* Left exterior wall */}
      <Wall position={[-14, h / 2, 0]} size={[t, h, 10]} color={COLORS.wallBedroom} />
      {/* Right exterior wall */}
      <Wall position={[14, h / 2, 0]} size={[t, h, 10]} color={COLORS.wallKitchen} />

      {/* ─── INTERIOR WALLS (with doorway gaps) ─── */}
      {/* Bedroom / Living Room divider at x = -5 */}
      <Wall position={[-5, h / 2, -3.1]} size={[t, h, 3.8]} />
      <Wall position={[-5, h / 2, 3.1]} size={[t, h, 3.8]} />
      <Wall position={[-5, h - 0.25, 0]} size={[t, 0.5, 2.4]} />

      {/* Living Room / Kitchen divider at x = 5 */}
      <Wall position={[5, h / 2, -3.1]} size={[t, h, 3.8]} />
      <Wall position={[5, h / 2, 3.1]} size={[t, h, 3.8]} />
      <Wall position={[5, h - 0.25, 0]} size={[t, 0.5, 2.4]} />

      {/* ═══ STAIRCASE ═══ */}
      <Staircase />

      {/* ═══ SECOND FLOOR (LOFT) ═══ */}

      {/* Loft floor */}
      <mesh position={[0, 2.95, -8]} receiveShadow>
        <boxGeometry args={[8, 0.1, 4]} />
        <meshStandardMaterial map={woodTex} roughness={0.8} metalness={0.05} />
      </mesh>
      {/* Loft floor visible from above */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 3.01, -8]} receiveShadow>
        <planeGeometry args={[8, 4]} />
        <meshStandardMaterial map={woodTex} roughness={0.8} metalness={0.05} />
      </mesh>

      {/* Loft ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 6, -8]}>
        <planeGeometry args={[8, 4]} />
        <meshStandardMaterial color={COLORS.ceiling} roughness={0.95} metalness={0} side={THREE.FrontSide} />
      </mesh>

      {/* Loft walls */}
      <Wall position={[0, 4.5, -10]} size={[8 + t, h, t]} />
      <Wall position={[-4, 4.5, -8]} size={[t, h, 4]} />
      <Wall position={[4, 4.5, -8]} size={[t, h, 4]} />

      {/* Loft back wall extension from ground to second floor level (sides of stair tunnel) */}
      <Wall position={[-2.2, h / 2, -5.5]} size={[t, h, 1]} />

      {/* ─── FURNITURE ─── */}
      {renderFurniture(LIVING_ROOM, "lr")}
      {renderFurniture(KITCHEN, "k")}
      {renderFurniture(BEDROOM, "br")}
      {renderFurniture(LOFT, "loft")}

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

const ALL_FURNITURE = [...LIVING_ROOM, ...KITCHEN, ...BEDROOM, ...LOFT]
const UNIQUE_MODELS = [...new Set(ALL_FURNITURE.map((f) => f.name))]
UNIQUE_MODELS.forEach((name) => {
  useGLTF.preload(`/3D/kenney-furniture-glb/${name}.glb`)
})
