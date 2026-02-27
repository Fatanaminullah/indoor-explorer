"use client"

import { useRef, useState, useEffect, Suspense } from "react"
import dynamic from "next/dynamic"
import { Scene } from "@/components/Scene"
import { ControlsOverlay } from "@/components/ControlsOverlay"
import { Minimap } from "@/components/Minimap"
import { Joystick } from "@/components/Joystick"

const Canvas = dynamic(
  () => import("@react-three/fiber").then((mod) => mod.Canvas),
  { ssr: false },
)

function useIsTouchDevice() {
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    const check = () => {
      setIsTouch(
        "ontouchstart" in window || navigator.maxTouchPoints > 0,
      )
    }
    check()
    window.addEventListener("resize", check)
    return () => window.removeEventListener("resize", check)
  }, [])

  return isTouch
}

export default function Home() {
  const characterPosRef = useRef({ x: 0, z: 0, y: 0 })
  const joystickRef = useRef({ x: 0, y: 0 })
  const [currentRoom, setCurrentRoom] = useState("Living Room")
  const [showRoomLabel, setShowRoomLabel] = useState(true)
  const [roomLabelText, setRoomLabelText] = useState("Living Room")
  const isTouch = useIsTouchDevice()

  useEffect(() => {
    setRoomLabelText(currentRoom)
    setShowRoomLabel(true)
    const timeout = setTimeout(() => setShowRoomLabel(false), 2000)
    return () => clearTimeout(timeout)
  }, [currentRoom])

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        margin: 0,
        padding: 0,
        overflow: "hidden",
      }}
    >
      <Canvas
        gl={{ antialias: true, alpha: false }}
        shadows
        camera={{
          position: [0, 1.8, 3],
          fov: 55,
          near: 0.1,
          far: 200,
        }}
        style={{ display: "block", width: "100%", height: "100%" }}
      >
        <color attach="background" args={["#1a1a2e"]} />
        <Suspense fallback={null}>
          <Scene
            onRoomChange={setCurrentRoom}
            characterPosRef={characterPosRef}
            joystickRef={joystickRef}
          />
        </Suspense>
      </Canvas>

      {/* Room name label */}
      <div
        style={{
          position: "absolute",
          top: "12%",
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: "var(--font-geist-sans), sans-serif",
          fontSize: 26,
          fontWeight: 300,
          color: "#fff",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          opacity: showRoomLabel ? 1 : 0,
          transition: "opacity 0.6s ease",
          pointerEvents: "none",
          userSelect: "none",
          textShadow: "0 2px 24px rgba(0,0,0,0.6)",
        }}
      >
        {roomLabelText}
      </div>

      {isTouch ? (
        <Joystick directionRef={joystickRef} />
      ) : (
        <ControlsOverlay />
      )}

      <Minimap
        characterPosRef={characterPosRef}
        currentRoom={currentRoom}
      />
    </div>
  )
}
