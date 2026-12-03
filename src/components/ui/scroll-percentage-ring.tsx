import { useEffect } from "react"
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react"

export function ScrollPercentageRing() {
  const { scrollYProgress } = useScroll()
  const swipeContribution = useMotionValue(0)

  useEffect(() => {
    const handleSwipe = (e: Event) => {
      const custom = e as CustomEvent<{ progress?: number }>
      const progress = custom.detail?.progress ?? 0
      swipeContribution.set(Math.max(0, Math.min(1, progress)) * 0.12)
    }

    window.addEventListener("naasmind:flagship-swipe", handleSwipe)
    return () => window.removeEventListener("naasmind:flagship-swipe", handleSwipe)
  }, [swipeContribution])

  const combinedProgress = useTransform(
    [scrollYProgress, swipeContribution],
    ([scrollVal, swipeVal]: number[]) => Math.max(0, Math.min(1, scrollVal + swipeVal))
  )

  const ringProgress = useSpring(combinedProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.4,
  })

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="Scroll back to top"
      title="Back to top"
      className="group fixed right-5 bottom-5 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#111315] shadow-[0_8px_24px_rgba(17,19,21,0.12)] ring-1 ring-black/[0.08] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_12px_28px_rgba(17,19,21,0.16)] active:scale-95 sm:right-6 sm:bottom-6"
    >
      {/* Circular scroll & card-swipe progress stroke */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        viewBox="0 0 44 44"
        aria-hidden="true"
      >
        <circle
          cx="22"
          cy="22"
          r="19"
          fill="none"
          stroke="rgba(17,19,21,0.09)"
          strokeWidth="2.5"
        />
        <motion.circle
          cx="22"
          cy="22"
          r="19"
          fill="none"
          stroke="#00D664"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ pathLength: ringProgress }}
        />
      </svg>

      {/* Upward arrow to return to Hero section */}
      <svg
        className="relative h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  )
}
