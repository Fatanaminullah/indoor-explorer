"use client"

import { useRef, useCallback, useEffect } from "react"

interface JoystickProps {
  directionRef: React.MutableRefObject<{ x: number; y: number }>
  size?: number
}

export function Joystick({ directionRef, size = 120 }: JoystickProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const knobRef = useRef<HTMLDivElement>(null)
  const activeTouch = useRef<number | null>(null)
  const centerRef = useRef({ x: 0, y: 0 })

  const maxRadius = size / 2 - 16
  const knobSize = size * 0.38

  const updateKnob = useCallback(
    (clientX: number, clientY: number) => {
      const dx = clientX - centerRef.current.x
      const dy = clientY - centerRef.current.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      const clamped = Math.min(dist, maxRadius)
      const angle = Math.atan2(dy, dx)

      const nx = Math.cos(angle) * clamped
      const ny = Math.sin(angle) * clamped

      if (knobRef.current) {
        knobRef.current.style.transform = `translate(${nx}px, ${ny}px)`
      }

      const normalizedX = nx / maxRadius
      const normalizedY = ny / maxRadius

      directionRef.current = { x: normalizedX, y: normalizedY }
    },
    [maxRadius, directionRef],
  )

  const resetKnob = useCallback(() => {
    if (knobRef.current) {
      knobRef.current.style.transform = `translate(0px, 0px)`
    }
    directionRef.current = { x: 0, y: 0 }
    activeTouch.current = null
  }, [directionRef])

  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      if (activeTouch.current !== null) return
      const touch = e.changedTouches[0]
      activeTouch.current = touch.identifier

      const rect = containerRef.current?.getBoundingClientRect()
      if (rect) {
        centerRef.current = {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        }
      }

      updateKnob(touch.clientX, touch.clientY)
    },
    [updateKnob],
  )

  useEffect(() => {
    const handleMove = (e: TouchEvent) => {
      if (activeTouch.current === null) return
      for (let i = 0; i < e.changedTouches.length; i++) {
        const touch = e.changedTouches[i]
        if (touch.identifier === activeTouch.current) {
          e.preventDefault()
          updateKnob(touch.clientX, touch.clientY)
          break
        }
      }
    }

    const handleEnd = (e: TouchEvent) => {
      if (activeTouch.current === null) return
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === activeTouch.current) {
          resetKnob()
          break
        }
      }
    }

    window.addEventListener("touchmove", handleMove, { passive: false })
    window.addEventListener("touchend", handleEnd)
    window.addEventListener("touchcancel", handleEnd)

    return () => {
      window.removeEventListener("touchmove", handleMove)
      window.removeEventListener("touchend", handleEnd)
      window.removeEventListener("touchcancel", handleEnd)
    }
  }, [updateKnob, resetKnob])

  return (
    <div
      ref={containerRef}
      onTouchStart={handleTouchStart}
      style={{
        position: "absolute",
        bottom: "calc(24px + env(safe-area-inset-bottom))",
        right: "calc(24px + env(safe-area-inset-right))",
        width: size,
        height: size,
        borderRadius: "50%",
        border: "2px solid rgba(0, 0, 0, 0.35)",
        background: "rgba(255, 255, 255, 0.08)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        touchAction: "none",
        userSelect: "none",
        WebkitUserSelect: "none",
        zIndex: 10,
      }}
    >
      <div
        ref={knobRef}
        style={{
          width: knobSize,
          height: knobSize,
          borderRadius: "50%",
          background: "rgba(0, 0, 0, 0.7)",
          boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
          pointerEvents: "none",
          willChange: "transform",
        }}
      />
    </div>
  )
}
