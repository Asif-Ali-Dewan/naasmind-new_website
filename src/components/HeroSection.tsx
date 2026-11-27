import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowDownRight, ArrowUpRight, Play, Sparkles, Star } from "lucide-react"

const ROTATING_FOCUS = ["Experiences", "Mobile Apps", "3D Motion", "SaaS Systems"]

function useLiveClock() {
  const [time, setTime] = useState(() =>
    new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    })
  )

  useEffect(() => {
    const id = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      )
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return time
}

export function HeroSection() {
  const [wordIdx, setWordIdx] = useState(0)
  const liveTime = useLiveClock()

  useEffect(() => {
    const id = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % ROTATING_FOCUS.length)
    }, 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative flex min-h-[calc(100vh-5rem)] flex-col justify-between overflow-hidden bg-[#F7F8F6] pt-10 pb-8 md:pt-16">
      {/* Subtle Architectural Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(17,19,21,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,21,0.04) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Dynamic Kinetic Headline + Multi-Tone Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            className="lg:col-span-6"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
                visible: { opacity: 1, y: 0, filter: "blur(0px)" },
              }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-1.5 shadow-xs"
            >
              <span className="h-2 w-2 rounded-full bg-[#00D664]" />
              <span className="font-mono text-xs font-medium text-[#111315]">
                Connecting Tech &amp; People
              </span>
            </motion.div>

            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 18, filter: "blur(4px)" },
                visible: { opacity: 1, y: 0, filter: "blur(0px)" },
              }}
              className="text-5xl leading-[0.98] font-semibold tracking-[-0.045em] text-[#111315] sm:text-6xl lg:text-[74px]"
            >
              Crafting Bold
              <br />
              <span className="relative inline-block min-w-[8ch] text-[#2563EB]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={ROTATING_FOCUS[wordIdx]}
                    initial={{ y: 18, opacity: 0, filter: "blur(4px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: -16, opacity: 0, filter: "blur(4px)" }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block"
                  >
                    {ROTATING_FOCUS[wordIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <br />
              That Scale
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
                visible: { opacity: 1, y: 0, filter: "blur(0px)" },
              }}
              className="mt-6 max-w-md text-base leading-relaxed text-[#525860]"
            >
              A multidisciplinary product studio turning complex ideas into fast mobile apps,
              human-centered UI, and tactile 3D motion.
            </motion.p>

            {/* Trust Stack + Dual CTAs */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
                visible: { opacity: 1, y: 0, filter: "blur(0px)" },
              }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#contact"
                data-cursor="Start"
                className="group inline-flex h-13 items-center gap-2 rounded-full bg-[#00D664] pl-6 pr-5 text-sm font-semibold text-[#111315] transition-transform duration-150 hover:bg-[#00EA6A] active:scale-[0.96]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#flagship"
                data-cursor="Scroll"
                className="surface-card group inline-flex h-13 items-center gap-2 rounded-full bg-white pl-6 pr-5 text-sm font-semibold text-[#111315] transition-transform duration-150 hover:bg-[#111315] hover:text-white active:scale-[0.96]"
              >
                <span>Explore Key Brands</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 },
              }}
              className="mt-8 flex items-center gap-3"
            >
              <div className="flex -space-x-2">
                {["#00D664", "#2563EB", "#6366F1", "#F43F5E"].map((bg, i) => (
                  <span
                    key={i}
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#F7F8F6] font-mono text-[10px] font-bold text-white"
                    style={{ backgroundColor: bg }}
                  >
                    {["K", "S", "D", "A"][i]}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#525860]">
                <Star className="h-3.5 w-3.5 fill-[#F97316] text-[#F97316]" />
                <span>4.9/5 across 60+ shipped products</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Attractive 3-Card Interactive Bento Collage */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-12 gap-4 lg:col-span-6"
          >
            {/* Card A: Main 3D Studio Visual */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              data-cursor="Studio"
              className="surface-card relative col-span-12 h-64 overflow-hidden rounded-3xl bg-white p-2 sm:col-span-8 sm:h-72"
            >
              <img
                src="/images/hero-studio.jpg"
                alt="Naasmind 3D Studio"
                className="h-full w-full rounded-2xl object-cover"
              />
              <span className="absolute top-5 left-5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#111315] shadow-xs backdrop-blur-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#00D664]" />
                Interactive 3D &amp; UI
              </span>
            </motion.div>

            {/* Card B: Solid Indigo Metric Tile */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="col-span-12 flex flex-col justify-between rounded-3xl bg-[#6366F1] p-5 text-white sm:col-span-4 sm:h-72"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
                <Play className="ml-0.5 h-4 w-4 fill-white text-white" />
              </span>
              <div>
                <div className="text-4xl font-bold tracking-tight">60+</div>
                <div className="mt-1 text-xs font-medium text-white/85">
                  Apps &amp; Platforms Launched
                </div>
              </div>
            </motion.div>

            {/* Card C: Solid Coral Mobile Preview Tile */}
            <motion.a
              href="#flagship"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              data-cursor="View"
              className="col-span-6 flex h-44 items-center justify-between overflow-hidden rounded-3xl bg-[#F43F5E] p-5 text-white"
            >
              <div className="flex h-full flex-col justify-between">
                <span className="font-mono text-[10px] font-semibold uppercase text-white/80">
                  Mobile Craft
                </span>
                <div>
                  <div className="text-xl font-bold">Flutter &amp; iOS</div>
                  <div className="text-xs text-white/85">60fps Native</div>
                </div>
              </div>
            </motion.a>

            {/* Card D: Dashboard Thumbnail Tile */}
            <motion.a
              href="#projects"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              data-cursor="Explore"
              className="surface-card col-span-6 h-44 overflow-hidden rounded-3xl bg-white p-2"
            >
              <img
                src="/images/project-dashboard.jpg"
                alt="Dashboard showcase"
                className="h-full w-full rounded-2xl object-cover"
              />
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Studio Info Strip */}
      <div className="relative z-10 mx-auto mt-10 w-full max-w-7xl border-t border-black/[0.08] px-6 pt-5 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#525860]">
          <span>Dhaka, Bangladesh · Saitama, Japan</span>
          <span className="tabular-nums text-[#111315]">{liveTime}</span>
        </div>
      </div>
    </section>
  )
}
