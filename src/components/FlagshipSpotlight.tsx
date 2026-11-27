import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { ArrowUpRight } from "lucide-react"

interface FlagshipItem {
  index: string
  title: string
  category: string
  date: string
  description: string
  stats: string[]
  bg: string
  accent: string
  accentText: string
  image: string
}

const FLAGSHIPS: FlagshipItem[] = [
  {
    index: "01",
    title: "UltraWash",
    category: "On-Demand Platform · Mobile & Admin",
    date: "2026",
    description:
      "Multi-store laundry booking ecosystem with live rider dispatch, order tracking, and vendor management.",
    stats: ["140+ Stores", "4.9 Rating"],
    bg: "#DCFCE7",
    accent: "#00D664",
    accentText: "#111315",
    image: "/images/project-mobile.jpg",
  },
  {
    index: "02",
    title: "FinTrust",
    category: "Fintech SaaS · Web & Design System",
    date: "2026",
    description:
      "Real-time treasury telemetry, multi-currency cards, and instant settlement analytics built for speed.",
    stats: ["1.8s Transfers", "99.99% Uptime"],
    bg: "#DBEAFE",
    accent: "#2563EB",
    accentText: "#FFFFFF",
    image: "/images/project-dashboard.jpg",
  },
  {
    index: "03",
    title: "FitHome",
    category: "Health & 3D Motion · iOS & Android",
    date: "2025",
    description:
      "Adaptive home workout programs powered by 3D form guides, wearable sync, and daily habit streaks.",
    stats: ["92% Retention", "3D Motion"],
    bg: "#FFEDD5",
    accent: "#F97316",
    accentText: "#FFFFFF",
    image: "/images/hero-studio.jpg",
  },
  {
    index: "04",
    title: "EV Charge",
    category: "Smart Mobility · Live Map & Booking",
    date: "2025",
    description:
      "Live charging station availability, smart route planning, and instant slot reservation across cities.",
    stats: ["140+ Cities", "60fps Map"],
    bg: "#ECFEFF",
    accent: "#0891B2",
    accentText: "#FFFFFF",
    image: "/images/studio-culture.jpg",
  },
]

export function FlagshipSpotlight() {
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  })

  // Smooth horizontal scroll-left translation as user scrolls down
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-64%"])

  return (
    <section
      id="flagship"
      ref={trackRef}
      className="relative h-[280vh] bg-white"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-12">
        <div className="mx-auto mb-8 flex w-full max-w-7xl items-end justify-between px-6 lg:px-10">
          <div>
            <span className="inline-block rounded-full bg-[#111315] px-4 py-1.5 font-mono text-xs font-semibold text-[#00EA6A]">
              Portfolio
            </span>
            <h2 className="mt-3 text-4xl font-bold tracking-[-0.04em] text-[#111315] md:text-6xl">
              Key Brands.
            </h2>
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <span className="font-mono text-xs font-medium text-[#525860]">
              Scroll to explore
            </span>
            <div className="h-1.5 w-28 overflow-hidden rounded-full bg-black/10">
              <motion.div
                style={{ scaleX: scrollYProgress }}
                className="h-full origin-left rounded-full bg-[#00D664]"
              />
            </div>
          </div>
        </div>

        {/* Horizontal Scroll-Left Track */}
        <div className="pl-6 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
          <motion.div style={{ x }} className="flex gap-6 will-change-transform">
            {FLAGSHIPS.map((item) => (
              <div
                key={item.index}
                data-cursor="View"
                data-cursor-color={item.accent}
                style={{ backgroundColor: item.bg }}
                className="surface-card group flex w-[84vw] shrink-0 flex-col justify-between overflow-hidden rounded-[32px] p-6 sm:w-[70vw] md:p-8 lg:w-[56vw]"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-bold"
                      style={{ backgroundColor: item.accent, color: item.accentText }}
                    >
                      {item.index}
                    </span>
                    <span className="font-mono text-xs font-semibold tracking-wider text-[#111315]/75 uppercase">
                      {item.category}
                    </span>
                  </div>

                  <div className="hidden items-center gap-2 sm:flex">
                    {item.stats.map((stat) => (
                      <span
                        key={stat}
                        className="rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-[#111315] shadow-xs"
                      >
                        {stat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="h-[220px] w-full overflow-hidden rounded-2xl bg-white outline-1 outline-black/10 md:h-[300px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-[#111315] md:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 max-w-md text-xs leading-relaxed text-[#111315]/80 md:text-sm">
                      {item.description}
                    </p>
                  </div>

                  <a
                    href="#projects"
                    className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#111315] px-5 py-2.5 text-xs font-semibold text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.96] sm:self-auto"
                  >
                    <span>{item.date} · Explore</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#00EA6A]" />
                  </a>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
