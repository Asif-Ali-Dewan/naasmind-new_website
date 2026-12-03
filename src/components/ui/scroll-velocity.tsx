import React, { useRef, useEffect, useState } from "react"
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react"
import { cn } from "@/lib/utils"

const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min
}

interface ScrollVelocityStripProps {
  children: React.ReactNode
  baseVelocity?: number
  className?: string
}

export function ScrollVelocityStrip({
  children,
  baseVelocity = 3,
  className,
}: ScrollVelocityStripProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const blockRef = useRef<HTMLDivElement>(null)
  const [numCopies, setNumCopies] = useState(4)
  const isInView = useInView(containerRef, { margin: "120px" })
  const shouldReduceMotion = useReducedMotion()
  const isActive = isInView && !shouldReduceMotion
  const isActiveRef = useRef(isActive)
  isActiveRef.current = isActive

  const baseX = useMotionValue(0)
  const unitWidth = useMotionValue(0)
  const directionRef = useRef(baseVelocity >= 0 ? 1 : -1)

  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 380,
  })
  const velocityFactor = useTransform(smoothVelocity, (v) => {
    const sign = v < 0 ? -1 : 1
    return sign * Math.min(4, (Math.abs(v) / 1000) * 4)
  })

  useEffect(() => {
    const update = () => {
      const cw = containerRef.current?.offsetWidth ?? 0
      const bw = blockRef.current?.scrollWidth ?? 0
      unitWidth.set(bw)
      if (bw > 0) {
        setNumCopies(Math.max(3, Math.ceil(cw / bw) + 2))
      }
    }
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [unitWidth])

  useAnimationFrame((_, delta) => {
    if (!isActiveRef.current) return
    const bw = unitWidth.get()
    if (!bw) return
    const clampedDelta = Math.min(delta, 50)
    const vf = velocityFactor.get()
    if (vf !== 0) {
      directionRef.current = vf > 0 ? 1 : -1
    }
    const moveBy =
      directionRef.current * Math.abs(baseVelocity) * (clampedDelta / 1000) * 22 +
      vf * (clampedDelta / 1000) * 40
    baseX.set(wrap(-bw, 0, baseX.get() + moveBy))
  })

  return (
    <div ref={containerRef} className={cn("w-full overflow-hidden select-none", className)}>
      <motion.div
        className={cn("flex whitespace-nowrap", isActive && "will-change-transform")}
        style={{ x: baseX }}
      >
        {Array.from({ length: numCopies }).map((_, i) => (
          <div
            key={i}
            ref={i === 0 ? blockRef : undefined}
            className="flex shrink-0 items-center"
          >
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
