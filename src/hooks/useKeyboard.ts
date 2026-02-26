"use client"

import { useEffect, useRef } from "react"

const TRACKED_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "w",
  "W",
  "a",
  "A",
  "s",
  "S",
  "d",
  "D",
  " ",
])

export function useKeyboard() {
  const keys = useRef<Set<string>>(new Set())

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (TRACKED_KEYS.has(e.key)) {
        e.preventDefault()
        keys.current.add(e.key)
      }
    }

    const onKeyUp = (e: KeyboardEvent) => {
      if (TRACKED_KEYS.has(e.key)) {
        keys.current.delete(e.key)
      }
    }

    const onBlur = () => {
      keys.current.clear()
    }

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("keyup", onKeyUp)
    window.addEventListener("blur", onBlur)

    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("keyup", onKeyUp)
      window.removeEventListener("blur", onBlur)
    }
  }, [])

  return keys
}
