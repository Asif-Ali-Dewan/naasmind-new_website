import { useEffect, useRef, useState } from "react"
import { motion, useSpring } from "motion/react"

interface Position {
  x: number
  y: number
}

const DESKTOP_POINTER_QUERY = "(any-hover: hover) and (any-pointer: fine)"

export function SmoothCursor() {
  const lastMousePos = useRef<Position>({ x: 0, y: 0 })
  const velocity = useRef<Position>({ x: 0, y: 0 })
  const lastUpdateTime = useRef(Date.now())
  const previousAngle = useRef(0)
  const accumulatedRotation = useRef(0)

  const [isEnabled, setIsEnabled] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [cursorLabel, setCursorLabel] = useState<string | null>(null)
  const [cursorColor, setCursorColor] = useState<string>("#00D664")
  const [isCircleCursor, setIsCircleCursor] = useState(false)
  const [isPointerHover, setIsPointerHover] = useState(false)

  const springConfig = {
    damping: 40,
    stiffness: 420,
    mass: 0.85,
    restDelta: 0.001,
  }

  const cursorX = useSpring(0, springConfig)
  const cursorY = useSpring(0, springConfig)
  const rotation = useSpring(0, { ...springConfig, damping: 55, stiffness: 300 })
  const scale = useSpring(1, { ...springConfig, stiffness: 500, damping: 35 })

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_POINTER_QUERY)
    const updateEnabled = () => {
      setIsEnabled(mediaQuery.matches)
      if (!mediaQuery.matches) setIsVisible(false)
    }
    updateEnabled()
    mediaQuery.addEventListener("change", updateEnabled)
    return () => mediaQuery.removeEventListener("change", updateEnabled)
  }, [])

  useEffect(() => {
    if (!isEnabled) return

    let timeout: ReturnType<typeof setTimeout> | null = null
    let rafId = 0

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return
      if (rafId) return

      rafId = requestAnimationFrame(() => {
        rafId = 0
        setIsVisible(true)
        const currentPos = { x: e.clientX, y: e.clientY }
        const now = Date.now()
        const dt = now - lastUpdateTime.current

        if (dt > 0) {
          velocity.current = {
            x: (currentPos.x - lastMousePos.current.x) / dt,
            y: (currentPos.y - lastMousePos.current.y) / dt,
          }
        }
        lastUpdateTime.current = now
        lastMousePos.current = currentPos

        cursorX.set(currentPos.x)
        cursorY.set(currentPos.y)

        const target = e.target as HTMLElement | null
        const labeledEl = target?.closest("[data-cursor]") as HTMLElement | null
        const colorEl = target?.closest("[data-cursor-color]") as HTMLElement | null
        const interactiveEl = target?.closest("a, button, [role='button']")

        const label = labeledEl?.getAttribute("data-cursor") ?? null
        const sectionColor = colorEl?.getAttribute("data-cursor-color") ?? "#00D664"

        setCursorLabel(label)
        setCursorColor(sectionColor)
        setIsCircleCursor(label === "View" || label === "Case Study" || label === "Inspect")
        setIsPointerHover(Boolean(interactiveEl || labeledEl))

        const speed = Math.hypot(velocity.current.x, velocity.current.y)
        if (speed > 0.12 && !labeledEl) {
          const currentAngle =
            Math.atan2(velocity.current.y, velocity.current.x) * (180 / Math.PI) + 90
          let angleDiff = currentAngle - previousAngle.current
          if (angleDiff > 180) angleDiff -= 360
          if (angleDiff < -180) angleDiff += 360
          accumulatedRotation.current += angleDiff
          rotation.set(accumulatedRotation.current)
          previousAngle.current = currentAngle
          scale.set(0.92)

          if (timeout) clearTimeout(timeout)
          timeout = setTimeout(() => scale.set(1), 140)
        }
      })
    }

    const handleMouseLeave = () => setIsVisible(false)
    document.body.style.cursor = "none"
    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    document.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("pointermove", handlePointerMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.body.style.cursor = "auto"
      if (rafId) cancelAnimationFrame(rafId)
      if (timeout) clearTimeout(timeout)
    }
  }, [cursorX, cursorY, rotation, scale, isEnabled])

  if (!isEnabled) return null

  return (
    <motion.div
      style={{
        position: "fixed",
        left: cursorX,
        top: cursorY,
        translateX: "-50%",
        translateY: "-50%",
        zIndex: 100,
        pointerEvents: "none",
        willChange: "transform",
      }}
      initial={false}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.15 }}
    >
      {cursorLabel ? (
        isCircleCursor ? (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, borderColor: cursorColor }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ borderWidth: 2, borderStyle: "solid" }}
            className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-xs font-semibold text-[#111315] shadow-[0_14px_36px_rgba(17,19,21,0.22)]"
          >
            {cursorLabel}
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-1.5 rounded-full bg-[#111315] px-3.5 py-1.5 text-xs font-medium text-white shadow-[0_8px_24px_rgba(17,19,21,0.18)]"
          >
            <span
              className="h-2 w-2 rounded-full transition-colors duration-200"
              style={{ backgroundColor: cursorColor }}
            />
            <span>{cursorLabel}</span>
          </motion.div>
        )
      ) : (
        <motion.div
          style={{ rotate: rotation, scale }}
          animate={{ scale: isPointerHover ? 1.25 : 1 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={24}
            height={26}
            viewBox="0 0 50 54"
            fill="none"
            className="drop-shadow-[0_2px_6px_rgba(17,19,21,0.18)]"
          >
            <motion.path
              d="M42.6817 41.1495L27.5103 6.79925C26.7269 5.02557 24.2082 5.02558 23.3927 6.79925L7.59814 41.1495C6.75833 42.9759 8.52712 44.8902 10.4125 44.1954L24.3757 39.0496C24.8829 38.8627 25.4385 38.8627 25.9422 39.0496L39.8121 44.1954C41.6849 44.8902 43.4884 42.9759 42.6817 41.1495Z"
              animate={{ fill: cursorColor }}
              transition={{ duration: 0.22 }}
              stroke="#FFFFFF"
              strokeWidth={3}
            />
          </svg>
        </motion.div>
      )}
    </motion.div>
  )
}
