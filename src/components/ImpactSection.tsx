import { motion } from "motion/react"
import { BlurFade } from "@/components/ui/blur-fade"
import { Marquee } from "@/components/ui/marquee"
import { isLightColor, useThemeColors } from "@/context/ThemeColorContext"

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
    name: "Hannah Lin",
    role: "Product Manager, VoltWay Singapore",
    quote:
      "We handed them a rough spec for our EV booking flow. They nailed the wireframes in days and caught edge cases we'd missed.",
  },
  {
    name: "Tariq Hasan",
    role: "Co-Founder, CleanDrop",
    quote:
      "They simplified our pickup scheduling and got both the mobile app and admin panel live right on schedule.",
  },
  {
    name: "David Okafor",
    role: "Engineering Lead, PayLedger",
    quote:
      "When our in-house devs took over the repo, everything was clean and easy to follow—no weird workarounds to untangle.",
  },
  {
    name: "Samira Rahman",
    role: "Founder, MoveWell",
    quote:
      "The 3D previews gave our fitness app real character, and any mid-sprint tweak was sorted out on a quick call.",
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
  const { colors } = useThemeColors()
  const isLight = isLightColor(colors.impact)

  return (
    <section
      id="impact"
      data-cursor-color={isLight ? "#111315" : "#146EF5"}
      className={`py-24 transition-colors duration-300 md:py-32 ${isLight ? "text-[#111315]" : "text-white"
        }`}
      style={{ backgroundColor: colors.impact }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* 3-Column Areas of Expertise */}
        <BlurFade className="mb-24">
          <span
            className={`font-mono text-xs font-semibold tracking-wider uppercase ${isLight ? "text-[#525860]" : "text-white/80"
              }`}
          >
            Areas of Expertise
          </span>
          <h2
            className={`mt-2 text-4xl font-semibold tracking-tight md:text-5xl ${isLight ? "text-[#111315]" : "text-white"
              }`}
          >
            Full-spectrum craft.
          </h2>

          <div
            className={`mt-12 grid grid-cols-1 gap-10 border-t pt-10 md:grid-cols-3 ${isLight ? "border-black/10" : "border-white/25"
              }`}
          >
            {EXPERTISE_COLUMNS.map((col) => (
              <div key={col.label}>
                <div
                  className={`mb-5 font-mono text-xs font-semibold tracking-wider ${isLight ? "text-[#146EF5]" : "text-[#60A5FA]"
                    }`}
                >
                  {col.label}
                </div>
                <ul className="space-y-3">
                  {col.items.map((item) => (
                    <li
                      key={item}
                      className={`text-base font-medium transition-transform duration-150 hover:translate-x-1 ${isLight ? "text-[#111315]" : "text-white"
                        }`}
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
              <span
                className={`font-mono text-xs font-semibold tracking-wider uppercase ${isLight ? "text-[#525860]" : "text-white/80"
                  }`}
              >
                Client Voices
              </span>
              <h3
                className={`mt-1 text-3xl font-semibold tracking-tight ${isLight ? "text-[#111315]" : "text-white"
                  }`}
              >
                Trusted across borders.
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((t, i) => (
              <BlurFade key={t.name} delay={i * 0.07} className="h-full">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="surface-card group flex h-full flex-col justify-between rounded-3xl bg-white p-6 text-left text-[#111315] transition-colors duration-200 hover:bg-[#146EF5] hover:text-white"
              >
                <p className="text-sm leading-relaxed font-medium">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 border-t border-black/10 pt-4 transition-colors duration-200 group-hover:border-white/20">
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs opacity-75">{t.role}</div>
                </div>
              </motion.div>
              </BlurFade>
            ))}
          </div>
        </BlurFade>
      </div>

      <div className="mt-16">
        <Marquee pauseOnHover className="[--duration:28s]">
          {TECH_TAGS.map((tag) => (
            <span
              key={tag}
              className={`rounded-full px-5 py-2 text-xs font-semibold backdrop-blur-xs transition-colors ${isLight
                ? "bg-black/[0.06] text-[#111315] hover:bg-[#111315] hover:text-white"
                : "bg-white/15 text-white hover:bg-white hover:text-[#111315]"
                }`}
            >
              {tag}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
