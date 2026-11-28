import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Minus, Plus } from "lucide-react"

const DISCIPLINES = [
  {
    num: "01",
    title: "Brand Identity",
    duration: "6–10 weeks",
    summary:
      "Visual systems, typography, and brand guidelines built to stand apart in crowded markets.",
    deliverables: ["Identity Systems", "Typography & Color", "Design Guidelines", "Launch Assets"],
    image: "/images/hero-studio.jpg",
  },
  {
    num: "02",
    title: "Websites & Digital",
    duration: "8–14 weeks",
    summary:
      "High-performance marketing sites, SaaS platforms, and WordPress ecosystems engineered for speed.",
    deliverables: ["React & Next.js", "WordPress Systems", "Design Systems", "CMS Architecture"],
    image: "/images/project-dashboard.jpg",
  },
  {
    num: "03",
    title: "Motion & 3D",
    duration: "3–8 weeks",
    summary:
      "Logos that move, 3D product renders, and 60fps micro-interactions that make launches feel alive.",
    deliverables: ["Motion Identity", "3D & CGI Modeling", "Product Films", "Social Motion Kits"],
    image: "/images/project-mobile.jpg",
  },
  {
    num: "04",
    title: "Mobile & SaaS Apps",
    duration: "4–12 weeks",
    summary:
      "Native-feel Flutter and React Native apps with real-time dashboards and seamless UX.",
    deliverables: ["iOS & Android", "Admin Consoles", "API Integration", "App Store Launch"],
    image: "/images/studio-culture.jpg",
  },
]

export function DisciplinesAccordion() {
  const [openNum, setOpenNum] = useState<string>("")

  return (
    <section
      data-cursor-color="#FFFFFF"
      className="bg-[#2563EB] py-24 text-white md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 max-w-2xl">
          <h2 className="text-4xl font-semibold tracking-tight text-white md:text-6xl">
            Four disciplines, one studio.
          </h2>
          <p className="mt-4 text-base text-white/80">
            Most projects combine two or three of them, with the same dedicated team from the
            first workshop to launch.
          </p>
        </div>

        <div className="divide-y divide-white/20 border-y border-white/20">
          {DISCIPLINES.map((item) => {
            const isOpen = openNum === item.num
            return (
              <div key={item.num} className="py-6 md:py-8">
                <div className="flex w-full items-center justify-between gap-4 text-left">
                  <div className="flex items-baseline gap-6 md:gap-10">
                    <span className="font-mono text-xs font-semibold text-white/70">
                      {item.num}
                    </span>
                    <span className="text-2xl font-semibold tracking-tight text-white md:text-4xl">
                      {item.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-6">
                    <span className="hidden font-mono text-xs text-white/80 sm:inline-block">
                      {item.duration}
                    </span>
                    <button
                      type="button"
                      onClick={() => setOpenNum(isOpen ? "" : item.num)}
                      aria-expanded={isOpen}
                      aria-label={isOpen ? `Collapse ${item.title}` : `Expand ${item.title}`}
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-[#2563EB]"
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-6 grid grid-cols-1 items-center gap-8 pl-0 md:grid-cols-12 md:pl-16">
                        <div className="md:col-span-6">
                          <p className="text-base leading-relaxed text-white/90">
                            {item.summary}
                          </p>
                          <div className="mt-6 grid grid-cols-2 gap-3">
                            {item.deliverables.map((del) => (
                              <div
                                key={del}
                                className="flex items-center gap-2 text-xs font-medium text-white/85"
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-[#00EA6A]" />
                                <span>{del}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="md:col-span-6">
                          <div className="h-52 w-full overflow-hidden rounded-2xl bg-white/10 outline-1 outline-white/25 md:h-64">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
