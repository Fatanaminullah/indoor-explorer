"use client"

import { useState, useEffect } from "react"

interface RoomDef {
  name: string
  x: number
  z: number
  w: number
  h: number
  color: string
}

const ROOMS: RoomDef[] = [
  { name: "Loft", x: -4, z: -10, w: 8, h: 4, color: "rgba(220, 200, 160, 0.45)" },
  { name: "Bedroom", x: -14, z: -5, w: 9, h: 10, color: "rgba(190, 170, 210, 0.45)" },
  { name: "Living Room", x: -5, z: -5, w: 10, h: 10, color: "rgba(210, 195, 170, 0.45)" },
  { name: "Kitchen", x: 5, z: -5, w: 9, h: 10, color: "rgba(170, 200, 210, 0.45)" },
]

const SCALE = 3.2
const WORLD_MIN_X = -14
const WORLD_MIN_Z = -10

interface MinimapProps {
  characterPosRef: React.MutableRefObject<{ x: number; z: number; y: number }>
  currentRoom: string
}

export function Minimap({ characterPosRef, currentRoom }: MinimapProps) {
  const [pos, setPos] = useState({ x: 0, z: 0, y: 0 })

  useEffect(() => {
    const interval = setInterval(() => {
      setPos({
        x: characterPosRef.current.x,
        z: characterPosRef.current.z,
        y: characterPosRef.current.y,
      })
    }, 80)
    return () => clearInterval(interval)
  }, [characterPosRef])

  const mapWidth = 28 * SCALE
  const mapHeight = 15 * SCALE

  const charX = (pos.x - WORLD_MIN_X) * SCALE
  const charZ = (pos.z - WORLD_MIN_Z) * SCALE

  return (
    <div
      style={{
        position: "absolute",
        top: 24,
        right: 24,
        background: "rgba(15, 15, 20, 0.78)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderRadius: 14,
        padding: 14,
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        <div
          style={{
            fontSize: 10,
            fontWeight: 600,
            color: "rgba(255,255,255,0.5)",
            fontFamily: "var(--font-geist-sans), sans-serif",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Floor Plan
        </div>
        <div
          style={{
            fontSize: 9,
            fontWeight: 600,
            color: pos.y > 1.5 ? "#ffd699" : "rgba(255,255,255,0.35)",
            fontFamily: "var(--font-geist-mono), monospace",
            background: pos.y > 1.5 ? "rgba(255,215,150,0.15)" : "rgba(255,255,255,0.05)",
            padding: "2px 6px",
            borderRadius: 4,
            transition: "all 0.3s ease",
          }}
        >
          {pos.y > 1.5 ? "2F" : "1F"}
        </div>
      </div>
      <div style={{ position: "relative", width: mapWidth, height: mapHeight }}>
        {ROOMS.map((room) => {
          const isActive = room.name === currentRoom
          return (
            <div
              key={room.name}
              style={{
                position: "absolute",
                left: (room.x - WORLD_MIN_X) * SCALE,
                top: (room.z - WORLD_MIN_Z) * SCALE,
                width: room.w * SCALE,
                height: room.h * SCALE,
                background: isActive ? room.color : "rgba(50, 50, 60, 0.35)",
                border: isActive
                  ? "1.5px solid rgba(255,255,255,0.45)"
                  : "1px solid rgba(255,255,255,0.1)",
                borderRadius: 4,
                transition: "all 0.4s ease",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  fontSize: 8,
                  fontFamily: "var(--font-geist-sans), sans-serif",
                  color: isActive ? "#fff" : "rgba(255,255,255,0.35)",
                  whiteSpace: "nowrap",
                  fontWeight: isActive ? 600 : 400,
                  letterSpacing: "0.04em",
                  transition: "all 0.4s ease",
                }}
              >
                {room.name}
              </span>
            </div>
          )
        })}

        {/* Doorway indicators - ground floor */}
        {[(-5 - WORLD_MIN_X) * SCALE, (5 - WORLD_MIN_X) * SCALE].map(
          (dx, i) => (
            <div
              key={`door-${i}`}
              style={{
                position: "absolute",
                left: dx - 1,
                top: (-1.2 - WORLD_MIN_Z) * SCALE,
                width: 2,
                height: 2.4 * SCALE,
                background: "rgba(255, 200, 100, 0.5)",
                borderRadius: 1,
              }}
            />
          ),
        )}

        {/* Stair indicator */}
        <div
          style={{
            position: "absolute",
            left: (0.8 - WORLD_MIN_X) * SCALE,
            top: (-6 - WORLD_MIN_Z) * SCALE,
            width: 2.6 * SCALE,
            height: 1 * SCALE,
            background: "rgba(180, 140, 80, 0.4)",
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              fontSize: 7,
              color: "rgba(255,255,255,0.5)",
              fontFamily: "var(--font-geist-sans), sans-serif",
            }}
          >
            Stairs
          </span>
        </div>

        {/* Character indicator */}
        <div
          style={{
            position: "absolute",
            left: charX - 5,
            top: charZ - 5,
            width: 10,
            height: 10,
            background: "#ff5555",
            borderRadius: "50%",
            boxShadow: "0 0 8px rgba(255,85,85,0.8), 0 0 3px rgba(255,85,85,1)",
            transition: "left 0.08s linear, top 0.08s linear",
            zIndex: 10,
          }}
        />
      </div>
    </div>
  )
}
