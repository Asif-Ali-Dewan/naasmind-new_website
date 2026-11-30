import { useEffect, useState } from "react"
import { motion, useSpring } from "motion/react"

const DESKTOP_POINTER_QUERY = "(any-hover: hover) and (any-pointer: fine)"

export function SmoothCursor() {
  const [isEnabled, setIsEnabled] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [cursorColor, setCursorColor] = useState<string>("#00D664")
  const [isInteractive, setIsInteractive] = useState(false)

  const springConfig = {
    damping: 32,
    stiffness: 280,
    mass: 0.6,
  }

  const cursorX = useSpring(0, springConfig)
  const cursorY = useSpring(0, springConfig)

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

    let rafId = 0
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || rafId) return
      rafId = requestAnimationFrame(() => {
        rafId = 0
        setIsVisible(true)
        cursorX.set(e.clientX)
        cursorY.set(e.clientY)

        const target = e.target as HTMLElement | null
        const hiddenZone = Boolean(target?.closest("[data-custom-cursor-zone]"))
        if (hiddenZone) {
          setIsVisible(false)
          return
        }
        const colorEl = target?.closest("[data-cursor-color]") as HTMLElement | null
        const interactiveEl = target?.closest("a, button, [role='button'], [data-cursor]")

        setCursorColor(colorEl?.getAttribute("data-cursor-color") ?? "#00D664")
        setIsInteractive(Boolean(interactiveEl))
      })
    }

    const handleMouseLeave = () => setIsVisible(false)
    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    document.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("pointermove", handlePointerMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [cursorX, cursorY, isEnabled])

  if (!isEnabled) return null

  return (
    <motion.div
      style={{
        position: "fixed",
        left: cursorX,
        top: cursorY,
        translateX: "-50%",
        translateY: "-50%",
        zIndex: 90,
        pointerEvents: "none",
      }}
      initial={false}
      animate={{
        opacity: isVisible ? 1 : 0,
        scale: isInteractive ? 1.45 : 1,
        borderColor: cursorColor,
        backgroundColor: isInteractive ? `${cursorColor}22` : "transparent",
      }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="h-5 w-5 rounded-full border-2"
    />
  )
}
