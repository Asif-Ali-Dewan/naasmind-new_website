import { motion, useScroll } from "motion/react"
import { cn } from "@/lib/utils"

interface ScrollProgressProps {
  className?: string
}

export function ScrollProgress({ className }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-[2.5px] origin-left bg-[#D3FF3B]",
        className
      )}
      style={{ scaleX: scrollYProgress }}
    />
  )
}
