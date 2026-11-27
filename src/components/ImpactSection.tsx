import { useState } from "react"
import { motion } from "motion/react"
import { BlurFade } from "@/components/ui/blur-fade"
import { Marquee } from "@/components/ui/marquee"

const EXPERTISE_COLUMNS = [
  {
    label: "[ UI/UX DESIGN ]",
    items: [
      "UX Research",
      "User Flows",
      "Wireframing",
      "Interactive Prototypes",
      "High-Fidelity UI Design",
      "Design Systems",
    ],
  },
  {
    label: "[ WEB & APP DEVELOPMENT ]",
    items: [
      "Flutter Mobile Apps",
      "React & Next.js",
      "WordPress Development",
      "SaaS Architecture",
      "Responsive Systems",
      "Performance Optimization",
    ],
  },
  {
    label: "[ MOTION & 3D CRAFT ]",
    items: [
      "2D & 3D Animation",
      "3D Product Modeling",
      "Micro-Interactions",
      "Lottie & Motion UI",
      "Brand Storytelling",
      "Video Production",
    ],
  },
]

const TESTIMONIALS = [
  {
    name: "Kenji Takahashi",
    role: "Product Lead, Tokyo",
    quote:
      "Naasmind turned a complex EV charging workflow into a fast, intuitive mobile experience our drivers love.",
  },
  {
    name: "Sarah Rahman",
    role: "Founder, UltraWash",
    quote:
      "Their Flutter engineering and motion craft cut our booking friction in half within the first month.",
  },
  {
    name: "Daniel Reyes",
    role: "VP Engineering, FinTrust",
    quote:
      "Clean architecture, zero bloat, and a design system that our internal team adopted immediately.",
  },
  {
    name: "Amina Karim",
    role: "Director, FitHome",
    quote:
      "From 3D workout visuals to mobile polish, Naasmind delivered beyond every milestone.",
  },
]

const TECH_TAGS = [
  "Flutter",
  "React & Next.js",
  "TypeScript",
  "Motion Graphics",
  "3D Modeling",
  "UI/UX Systems",
  "WordPress",
  "Fintech Apps",
  "On-Demand SaaS",
]

export function ImpactSection() {
  const [activeQuote, setActiveQuote] = useState(0)

  return (
    <section
      id="impact"
      data-cursor-color="#FDE047"
      className="bg-[#F43F5E] py-24 text-white md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* 3-Column Areas of Expertise */}
        <BlurFade className="mb-24">
          <span className="font-mono text-xs font-semibold tracking-wider text-white/80 uppercase">
            Areas of Expertise
          </span>
          <h2 className="mt-2 text-4xl font-semibold tracking-tight text-white md:text-5xl">
            Full-spectrum craft.
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-10 border-t border-white/25 pt-10 md:grid-cols-3">
            {EXPERTISE_COLUMNS.map((col) => (
              <div key={col.label}>
                <div className="mb-5 font-mono text-xs font-semibold tracking-wider text-[#FDE047]">
                  {col.label}
                </div>
                <ul className="space-y-3">
                  {col.items.map((item) => (
                    <li
                      key={item}
                      className="text-base font-medium text-white transition-transform duration-150 hover:translate-x-1"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </BlurFade>

        {/* Testimonials Strip */}
        <BlurFade delay={0.08}>
          <div className="mb-8 flex items-end justify-between">
            <div>
              <span className="font-mono text-xs font-semibold tracking-wider text-white/80 uppercase">
                Client Voices
              </span>
              <h3 className="mt-1 text-3xl font-semibold tracking-tight text-white">
                Trusted across borders.
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((t, i) => {
              const isActive = i === activeQuote
              return (
                <motion.button
                  key={t.name}
                  type="button"
                  onClick={() => setActiveQuote(i)}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col justify-between rounded-3xl p-6 text-left transition-colors duration-200"
                  style={{
                    backgroundColor: isActive ? "#FDE047" : "#FFFFFF",
                    color: "#111315",
                  }}
                >
                  <p className="text-sm leading-relaxed font-medium">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-6 border-t border-black/10 pt-4">
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs opacity-75">{t.role}</div>
                  </div>
                </motion.button>
              )
            })}
          </div>
        </BlurFade>
      </div>

      <div className="mt-16">
        <Marquee pauseOnHover className="[--duration:28s]">
          {TECH_TAGS.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/15 px-5 py-2 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-[#111315]"
            >
              {tag}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
