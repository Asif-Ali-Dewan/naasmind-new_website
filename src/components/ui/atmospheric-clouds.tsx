import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "motion/react"

function CloudBankSVG({ gradId }: { gradId: string }) {
  const softGradId = `${gradId}-soft`
  return (
    <svg
      viewBox="0 0 1440 260"
      preserveAspectRatio="none"
      className="h-full w-1/2 shrink-0 overflow-visible"
    >
      <defs>
        <linearGradient id={softGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.30" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.11" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Soft atmospheric halo around crests without expensive SVG turbulence filters */}
      <path
        fill={`url(#${softGradId})`}
        d="M0,164 C68,148 112,96 184,108 C238,56 328,58 380,104 C440,84 508,100 554,134 C618,76 720,64 794,112 C854,84 934,94 984,128 C1052,68 1166,62 1238,110 C1308,86 1382,108 1440,164 L1440,260 L0,260 Z"
      />
      <path
        fill={`url(#${gradId})`}
        d="M0,175 C70,162 115,112 185,122 C240,72 325,74 378,118 C438,98 505,115 552,148 C615,92 718,80 792,126 C852,100 932,108 982,142 C1050,84 1162,78 1236,124 C1305,102 1380,122 1440,175 L1440,260 L0,260 Z"
      />
    </svg>
  )
}

interface BirdSpec {
  id: number
  startX: string
  endX: string
  startY: number
  midY: number
  endY: number
  size: number
  duration: number
  delay: number
  flapSpeed: number
  flip?: boolean
  opacity: number
}

const BIRDS: BirdSpec[] = [
  { id: 1, startX: "-8vw", endX: "108vw", startY: 50, midY: 20, endY: 38, size: 36, duration: 22, delay: 0, flapSpeed: 1.2, opacity: 0.78 },
  { id: 2, startX: "-12vw", endX: "108vw", startY: 78, midY: 46, endY: 60, size: 28, duration: 26, delay: 3, flapSpeed: 1.05, opacity: 0.62 },
  { id: 3, startX: "-10vw", endX: "108vw", startY: 32, midY: 64, endY: 26, size: 24, duration: 30, delay: 8, flapSpeed: 1.35, opacity: 0.5 },
  { id: 4, startX: "108vw", endX: "-10vw", startY: 86, midY: 44, endY: 68, size: 32, duration: 24, delay: 5, flapSpeed: 1.15, flip: true, opacity: 0.7 },
  { id: 5, startX: "108vw", endX: "-12vw", startY: 44, midY: 76, endY: 34, size: 26, duration: 29, delay: 12, flapSpeed: 1.25, flip: true, opacity: 0.54 },
]

function FlyingBird({ bird, isActive }: { bird: BirdSpec; isActive: boolean }) {
  return (
    <motion.div
      initial={{ x: bird.startX, y: bird.startY }}
      animate={
        isActive
          ? {
              x: [bird.startX, bird.endX],
              y: [bird.startY, bird.midY, bird.endY],
            }
          : false
      }
      transition={{
        x: { duration: bird.duration, repeat: Infinity, ease: "linear", delay: bird.delay },
        y: { duration: bird.duration, repeat: Infinity, ease: "easeInOut", delay: bird.delay },
      }}
      style={{
        width: bird.size,
        opacity: bird.opacity,
      }}
      className="pointer-events-none absolute top-0 left-0 will-change-transform"
    >
      <svg
        viewBox="0 0 40 26"
        fill="none"
        className="h-auto w-full overflow-visible"
        style={{ transform: bird.flip ? "scaleX(-1)" : undefined }}
      >
        <motion.path
          d="M2 18 Q11 0 20 13 Q29 0 38 18"
          stroke="#0B1215"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={
            isActive
              ? {
                  d: [
                    // Full high upstroke
                    "M2 18 Q11 0 20 13 Q29 0 38 18",
                    // Level soar
                    "M1 12 Q11 8 20 13 Q29 8 39 12",
                    // Full deep downstroke
                    "M2 7 Q11 24 20 13 Q29 24 38 7",
                    // Back to level soar
                    "M1 12 Q11 8 20 13 Q29 8 39 12",
                    // Back to high upstroke
                    "M2 18 Q11 0 20 13 Q29 0 38 18",
                  ],
                }
              : false
          }
          transition={{
            duration: bird.flapSpeed,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </svg>
    </motion.div>
  )
}

export function AtmosphericClouds() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { margin: "120px" })
  const shouldReduceMotion = useReducedMotion()
  const isActive = isInView && !shouldReduceMotion

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-20 w-full overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent 0%, black 18%, black 84%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, black 18%, black 84%, transparent 100%)",
      }}
    >
      {/* Light, airy single-layer cumulus clouds */}
      <motion.div
        animate={isActive ? { x: ["0%", "-50%"] } : false}
        transition={{ duration: 54, repeat: Infinity, ease: "linear" }}
        className="absolute inset-x-0 top-0 flex h-full w-[200%] will-change-transform"
      >
        <CloudBankSVG gradId="cloud-grad-a-1" />
        <CloudBankSVG gradId="cloud-grad-a-2" />
      </motion.div>

      {/* Subtle secondary distant wisp */}
      <motion.div
        animate={isActive ? { x: ["-50%", "0%"] } : false}
        transition={{ duration: 78, repeat: Infinity, ease: "linear" }}
        className="absolute inset-x-0 top-8 flex h-full w-[200%] opacity-40 will-change-transform"
      >
        <CloudBankSVG gradId="cloud-grad-b-1" />
        <CloudBankSVG gradId="cloud-grad-b-2" />
      </motion.div>

      {/* Vectorized Flying Birds */}
      {BIRDS.map((bird) => (
        <FlyingBird key={bird.id} bird={bird} isActive={isActive} />
      ))}
    </div>
  )
}
