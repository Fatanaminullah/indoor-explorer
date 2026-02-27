"use client"

import { useState, useEffect, type MutableRefObject } from "react"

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

const WORLD_WIDTH = 28
const WORLD_HEIGHT = 15
const DEFAULT_SCALE = 8
const WORLD_MIN_X = -14
const WORLD_MIN_Z = -10

interface MinimapProps {
  characterPosRef: MutableRefObject<{ x: number; z: number; y: number }>
  currentRoom: string
}

export function Minimap({ characterPosRef, currentRoom }: MinimapProps) {
  const [pos, setPos] = useState({ x: 0, z: 0, y: 0 })
  const [scale, setScale] = useState(DEFAULT_SCALE)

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

  useEffect(() => {
    const update = () => {
      const vw = window.innerWidth
      const vh = window.innerHeight

      const targetW = Math.min(360, Math.max(220, Math.round(vw * 0.34)))
      const targetH = Math.min(240, Math.max(150, Math.round(vh * 0.22)))

      const next = Math.min(targetW / WORLD_WIDTH, targetH / WORLD_HEIGHT)
      const clamped = Math.min(11, Math.max(5.5, next))
      setScale(Number(clamped.toFixed(2)))
    }

    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  const mapWidth = WORLD_WIDTH * scale
  const mapHeight = WORLD_HEIGHT * scale

  const charX = (pos.x - WORLD_MIN_X) * scale
  const charZ = (pos.z - WORLD_MIN_Z) * scale

  const headerFontSize = Math.round(Math.min(13, Math.max(11, scale * 1.45)))
  const roomFontSize = Math.round(Math.min(12, Math.max(9, scale * 1.2)))
  const badgeFontSize = Math.round(Math.min(10, Math.max(9, scale * 1.05)))

  return (
    <div
      style={{
        position: "absolute",
        top: 16,
        right: 16,
        background: "rgba(15, 15, 20, 0.78)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderRadius: 16,
        padding: 16,
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        <div
          style={{
            fontSize: headerFontSize,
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
            fontSize: badgeFontSize,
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
                left: (room.x - WORLD_MIN_X) * scale,
                top: (room.z - WORLD_MIN_Z) * scale,
                width: room.w * scale,
                height: room.h * scale,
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
                  top: 3,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "calc(100% - 6px)",
                  textAlign: "center",
                  fontSize: roomFontSize,
                  fontFamily: "var(--font-geist-sans), sans-serif",
                  color: isActive ? "#fff" : "rgba(255,255,255,0.35)",
                  fontWeight: isActive ? 600 : 400,
                  letterSpacing: "0.04em",
                  transition: "all 0.4s ease",
                  lineHeight: 1.05,
                  whiteSpace: "normal",
                  wordBreak: "break-word",
                  textShadow: "0 1px 10px rgba(0,0,0,0.55)",
                  userSelect: "none",
                }}
              >
                {room.name}
              </span>
            </div>
          )
        })}

        {/* Doorway indicators - ground floor */}
        {[(-5 - WORLD_MIN_X) * scale, (5 - WORLD_MIN_X) * scale].map(
          (dx, i) => (
            <div
              key={`door-${i}`}
              style={{
                position: "absolute",
                left: dx - 1,
                top: (-1.2 - WORLD_MIN_Z) * scale,
                width: 2,
                height: 2.4 * scale,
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
            left: (0.8 - WORLD_MIN_X) * scale,
            top: (-6 - WORLD_MIN_Z) * scale,
            width: 2.6 * scale,
            height: 1 * scale,
            background: "rgba(180, 140, 80, 0.4)",
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              fontSize: Math.round(Math.min(10, Math.max(8, scale * 1.05))),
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
