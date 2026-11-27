import { useEffect, useState } from "react"
import { motion, useScroll } from "motion/react"

export function ScrollPercentageRing() {
  const { scrollYProgress } = useScroll()
  const [percent, setPercent] = useState(0)

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      setPercent(Math.round(latest * 100))
    })
  }, [scrollYProgress])

  return (
    <div className="fixed right-6 bottom-6 z-40 hidden items-center gap-2 rounded-full bg-white/95 px-3 py-2 shadow-[0_8px_24px_rgba(17,19,21,0.1)] ring-1 ring-black/[0.08] backdrop-blur-md sm:flex">
      <svg className="h-6 w-6 -rotate-90" viewBox="0 0 24 24">
        <circle
          cx="12"
          cy="12"
          r="9"
          fill="none"
          stroke="rgba(17,19,21,0.1)"
          strokeWidth="2.5"
        />
        <motion.circle
          cx="12"
          cy="12"
          r="9"
          fill="none"
          stroke="#00D664"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ pathLength: scrollYProgress }}
        />
      </svg>
      <span className="min-w-[3ch] font-mono text-xs font-semibold text-[#111315] tabular-nums">
        {percent}%
      </span>
    </div>
  )
}
