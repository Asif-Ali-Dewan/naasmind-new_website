import { ArrowLeft } from "lucide-react"
import { motion } from "motion/react"
import { useThemeColors } from "@/context/ThemeColorContext"
import { useContactSettings } from "@/hooks/useContactSettings"

interface PolicyPageProps {
  onBackHome: () => void
}

export function PolicyPage({ onBackHome }: PolicyPageProps) {
  const { colors } = useThemeColors()
  const contact = useContactSettings()

  const sections = [
    {
      title: "1. Information We Collect",
      body: "When you contact Naasmind Limited, apply for a role, or submit a project inquiry, we may collect your name, email address, phone number, portfolio links, and any project details you choose to share.",
    },
    {
      title: "2. How We Use Information",
      body: "We use your information strictly to respond to project inquiries, evaluate career applications, deliver contracted digital product services, and improve our website performance.",
    },
    {
      title: "3. Data Protection & Retention",
      body: "We do not sell, rent, or trade your personal information to third parties. Project and recruitment records are retained only as long as necessary for active collaboration or legal compliance.",
    },
    {
      title: "4. Cookies & Analytics",
      body: "Our site uses minimal technical storage and privacy-respecting telemetry to ensure smooth 60fps rendering, navigation state, and responsive performance across devices.",
    },
    {
      title: "5. Contact Regarding Privacy",
      body: `If you would like to request access to, correction of, or deletion of your personal data, please email us directly at ${contact.email}.`,
    },
  ]

  return (
    <div
      className="min-h-screen text-[#111315] transition-colors duration-300"
      style={{ backgroundColor: colors.hero }}
    >
      <section className="mx-auto max-w-4xl px-6 pt-28 pb-16 md:pt-36 md:pb-24 lg:px-10">
        <button
          type="button"
          onClick={onBackHome}
          className="surface-card inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#111315] transition-transform duration-150 hover:-translate-x-0.5 active:scale-[0.97]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Studio</span>
        </button>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          <span className="inline-block rounded-full bg-[#111315] px-4 py-1.5 font-mono text-xs font-semibold text-[#00EA6A]">
            Legal &amp; Privacy
          </span>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#111315] md:text-6xl">
            Privacy Policy
          </h1>
          <p className="mt-3 font-mono text-xs text-[#525860]">
            Effective Date: November 2026 · Naasmind Limited
          </p>

          <div className="mt-10 space-y-5">
            {sections.map((sec) => (
              <div key={sec.title} className="surface-card rounded-3xl bg-white p-6 md:p-8">
                <h2 className="text-lg font-semibold tracking-tight text-[#111315]">
                  {sec.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525860]">{sec.body}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  )
}
