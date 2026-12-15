import { motion } from "motion/react"
import { Globe2, Layers, Sparkles, Users } from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"
import { NumberTicker } from "@/components/ui/number-ticker"
import { useThemeColors } from "@/context/ThemeColorContext"

const STUDIO_STATS = [
  {
    icon: Users,
    value: 17,
    suffix: "+",
    label: "Products Shipped",
    iconColor: "text-[#146EF5]",
    valueColor: "text-[#146EF5]",
    labelColor: "text-[#525860]",
    delay: 0.06,
  },
  {
    icon: Sparkles,
    value: 4,
    suffix: "+",
    label: "Countries Reached",
    iconColor: "text-[#14161A]",
    valueColor: "text-[#111315]",
    labelColor: "text-[#525860]",
    delay: 0.12,
  },
  {
    icon: Globe2,
    value: 98,
    suffix: "%",
    label: "Client Retention",
    iconColor: "text-[#146EF5]",
    valueColor: "text-[#111315]",
    labelColor: "text-[#525860]",
    delay: 0.18,
  },
  {
    icon: Layers,
    value: 100,
    suffix: "%",
    label: "Dhaka Studio & Remote",
    iconColor: "text-[#146EF5]",
    valueColor: "text-[#14161A]",
    labelColor: "text-[#525860]",
    delay: 0.24,
  },
] as const

export function StudioCulture() {
  const { colors } = useThemeColors()
  return (
    <section
      id="culture"
      className="py-24 transition-colors duration-300 md:py-32"
      style={{ backgroundColor: colors.culture }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Photo Block + Cross-Axis Quadrant Stats */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <BlurFade className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-3xl bg-[#14161A] p-8 text-white lg:col-span-6">
            <img
              src="/images/studio-culture.jpg"
              alt="Naasmind Studio"
              className="absolute inset-0 h-full w-full object-cover opacity-55"
            />
            <div className="relative z-10 max-w-sm">
              <h2 className="text-4xl leading-[1.05] font-bold tracking-tight md:text-5xl">
                We&apos;ve Been Around for a While
              </h2>
            </div>
            <p className="relative z-10 max-w-sm text-sm leading-relaxed text-white/85">
              Every number tells a story of growth, collaboration, and products that shape digital
              experiences worldwide.
            </p>
          </BlurFade>

          {/* Cross-Axis 4-Quadrant Stats (No Cards, No Arrows, No Axis Numbers, No Center Point) */}
          <div className="relative grid min-h-[380px] grid-cols-2 grid-rows-2 lg:col-span-6">
            {/* Horizontal & Vertical Cross Axes using previous card colors */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#14161A]/40"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#146EF5]/55"
            />

            {STUDIO_STATS.map((stat) => {
              const Icon = stat.icon
              return (
                <BlurFade key={stat.label} delay={stat.delay} className="h-full">
                  <motion.div
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex h-full flex-col justify-between p-6 sm:p-8"
                  >
                    <Icon
                      className={`h-5 w-5 transition-transform duration-200 group-hover:scale-110 sm:h-6 sm:w-6 ${stat.iconColor}`}
                    />
                    <div>
                      <div
                        className={`text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl ${stat.valueColor}`}
                      >
                        <NumberTicker value={stat.value} />
                        {stat.suffix}
                      </div>
                      <div className={`mt-1.5 text-xs font-medium sm:text-sm ${stat.labelColor}`}>
                        {stat.label}
                      </div>
                    </div>
                  </motion.div>
                </BlurFade>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
