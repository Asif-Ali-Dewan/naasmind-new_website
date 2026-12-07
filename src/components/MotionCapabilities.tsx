import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

import { BlurFade } from "@/components/ui/blur-fade";
import { isLightColor, useThemeColors } from "@/context/ThemeColorContext";

interface PillarCard {
  label: string;
  title: string;
  description: string;
  capability: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  border: string;
}

const PILLARS: PillarCard[] = [
  {
    label: "Discipline",
    title: "Done right from the start.",
    description:
      "Clean design, smooth animations, and reliable code—built with care so everything works well.",
    capability: "UI Design · Engineering",
    surface: "#FFFFFF",
    text: "#111315",
    muted: "#525860",
    accent: "#00D664",
    border: "#E5E7EB",
  },
  {
    label: "Perspective",
    title: "Made easy for every user.",
    description:
      "Simple, clear screens that feel natural to use on any phone, laptop, or 3D experience.",
    capability: "Mobile & Web · Motion",
    surface: "#146EF5",
    text: "#FFFFFF",
    muted: "#DBEAFE",
    accent: "#FFFFFF",
    border: "#115CD0",
  },
  {
    label: "Growth",
    title: "Ready to grow with you.",
    description:
      "Flexible building blocks and a clean setup so your team can easily add new features after launch.",
    capability: "Architecture · Scale",
    surface: "#14161A",
    text: "#FFFFFF",
    muted: "#9CA3AF",
    accent: "#00D664",
    border: "#23272B",
  },
];

export function MotionCapabilities() {
  const { colors } = useThemeColors();
  const isLightBg = isLightColor(colors.motion);

  return (
    <section
      id="bento"
      style={{ backgroundColor: colors.motion }}
      className="relative px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Clean Minimal Header */}
        <BlurFade inView>
          <div className="mb-14">
            <p
              className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: isLightBg ? "#047857" : "#00D664" }}
            >
              What Value Means To Us
            </p>
            <h2
              className={`text-4xl font-semibold tracking-tight sm:text-5xl ${
                isLightBg ? "text-[#111315]" : "text-white"
              }`}
            >
              Discipline,
              <br />
              Perspective, Growth.
            </h2>
          </div>
        </BlurFade>

        {/* Three Minimal Solid Cards Matching Site Palette */}
        <BlurFade delay={0.08} inView>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <motion.article
                key={pillar.label}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                style={{
                  backgroundColor: pillar.surface,
                  borderColor: pillar.border,
                  color: pillar.text,
                }}
                className="group flex min-h-[304px] flex-col justify-between rounded-2xl border p-7 sm:p-8"
              >
                <div>
                  <div className="mb-10 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: pillar.accent }}
                      />
                      <span
                        className="font-mono text-xs font-semibold uppercase tracking-[0.14em]"
                        style={{ color: pillar.muted }}
                      >
                        {pillar.label}
                      </span>
                    </div>

                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: pillar.muted }}
                    />
                  </div>

                  <h3 className="mb-3 text-2xl font-semibold leading-snug tracking-tight">
                    {pillar.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: pillar.muted }}
                  >
                    {pillar.description}
                  </p>
                </div>

                <div
                  className="mt-10 border-t pt-4 font-mono text-xs tracking-wide"
                  style={{
                    borderColor: pillar.border,
                    color: pillar.muted,
                  }}
                >
                  {pillar.capability}
                </div>
              </motion.article>
            ))}
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
