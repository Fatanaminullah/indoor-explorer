"use client"

import { useState } from "react"

const keyStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: 32,
  height: 32,
  padding: "0 8px",
  background: "rgba(255,255,255,0.1)",
  border: "1px solid rgba(255,255,255,0.2)",
  borderRadius: 6,
  fontSize: 11,
  fontWeight: 600,
  fontFamily: "var(--font-geist-mono), monospace",
  color: "#fff",
  letterSpacing: "0.02em",
}

function Key({ label }: { label: string }) {
  return <span style={keyStyle}>{label}</span>
}

function ControlRow({
  keyLabel,
  description,
}: {
  keyLabel: string
  description: string
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "4px 0",
      }}
    >
      <span
        style={{
          ...keyStyle,
          minWidth: 52,
          fontSize: 10,
        }}
      >
        {keyLabel}
      </span>
      <span style={{ fontSize: 13, color: "rgba(255,255,255,0.7)" }}>
        {description}
      </span>
    </div>
  )
}

export function ControlsOverlay() {
  const [isOpen, setIsOpen] = useState(true)

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        style={{
          position: "absolute",
          bottom: 24,
          left: 24,
          background: "rgba(15, 15, 20, 0.7)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          color: "#fff",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: 12,
          padding: "10px 16px",
          cursor: "pointer",
          fontFamily: "var(--font-geist-sans), sans-serif",
          fontSize: 13,
          fontWeight: 500,
        }}
      >
        Controls
      </button>
    )
  }

  return (
    <div
      style={{
        position: "absolute",
        bottom: 24,
        left: 24,
        background: "rgba(15, 15, 20, 0.78)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        color: "#fff",
        borderRadius: 16,
        padding: "20px 24px 18px",
        fontFamily: "var(--font-geist-sans), sans-serif",
        fontSize: 13,
        lineHeight: 1.6,
        border: "1px solid rgba(255,255,255,0.1)",
        minWidth: 210,
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 14,
        }}
      >
        <span style={{ fontWeight: 600, fontSize: 15, letterSpacing: "0.02em" }}>
          Controls
        </span>
        <button
          onClick={() => setIsOpen(false)}
          style={{
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 8,
            color: "rgba(255,255,255,0.6)",
            width: 26,
            height: 26,
            cursor: "pointer",
            fontSize: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 0,
          }}
        >
          x
        </button>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
          marginBottom: 16,
        }}
      >
        <Key label="W" />
        <div style={{ display: "flex", gap: 4 }}>
          <Key label="A" />
          <Key label="S" />
          <Key label="D" />
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          borderTop: "1px solid rgba(255,255,255,0.08)",
          paddingTop: 12,
        }}
      >
        <ControlRow keyLabel="WASD" description="Move" />
        <ControlRow keyLabel="Arrows" description="Move" />
        <ControlRow keyLabel="Space" description="Jump" />
      </div>

      <div
        style={{
          marginTop: 12,
          fontSize: 11,
          color: "rgba(255,255,255,0.35)",
          letterSpacing: "0.01em",
        }}
      >
        W+A / W+D for diagonal movement
      </div>
    </div>
  )
}
