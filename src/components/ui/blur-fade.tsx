import { useEffect, useRef, useState } from "react"
import {
  motion,
  useInView,
  useReducedMotion,
  type MotionProps,
  type UseInViewOptions,
  type Variants,
} from "motion/react"

type MarginType = UseInViewOptions["margin"]

interface BlurFadeProps extends MotionProps {
  children: React.ReactNode
  className?: string
  variant?: {
    hidden: { y: number }
    visible: { y: number }
  }
  duration?: number
  delay?: number
  offset?: number
  direction?: "up" | "down" | "left" | "right"
  inView?: boolean
  inViewMargin?: MarginType
  blur?: string
  initialScale?: number
}

export function BlurFade({
  children,
  className,
  variant,
  duration = 0.55,
  delay = 0,
  offset = 28,
  direction = "up",
  inView = true,
  inViewMargin = "-12px",
  initialScale = 0.96,
  style,
  ...props
}: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const inViewResult = useInView(ref, { once: true, margin: inViewMargin })
  const isInView = !inView || inViewResult || Boolean(shouldReduceMotion)
  const [hasSettled, setHasSettled] = useState(Boolean(shouldReduceMotion))

  useEffect(() => {
    if (!isInView || hasSettled) return
    const timer = window.setTimeout(
      () => setHasSettled(true),
      Math.round((0.04 + delay + duration) * 1000) + 120
    )
    return () => window.clearTimeout(timer)
  }, [isInView, hasSettled, delay, duration])

  const defaultVariants: Variants = {
    hidden: {
      [direction === "left" || direction === "right" ? "x" : "y"]:
        direction === "right" || direction === "down" ? -offset : offset,
      opacity: 0,
      scale: initialScale,
    },
    visible: {
      [direction === "left" || direction === "right" ? "x" : "y"]: 0,
      opacity: 1,
      scale: 1,
    },
  }
  const combinedVariants = variant ?? defaultVariants

  return (
    <motion.div
      ref={ref}
      initial={shouldReduceMotion ? false : "hidden"}
      animate={isInView ? "visible" : "hidden"}
      variants={combinedVariants}
      transition={{
        delay: shouldReduceMotion ? 0 : 0.04 + delay,
        duration: shouldReduceMotion ? 0 : duration,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        willChange: hasSettled ? "auto" : "transform, opacity",
        ...style,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}
