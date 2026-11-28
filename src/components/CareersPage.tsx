import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowLeft, ArrowUpRight, Briefcase, Clock, MapPin } from "lucide-react"

export type JobCategory = "All" | "Design" | "Development" | "Product" | "Marketing" | "Content"

interface JobOpening {
  id: string
  title: string
  category: Exclude<JobCategory, "All">
  location: string
  type: string
  experience: string
  summary: string
  tags: string[]
  accent: string
  accentText: string
}

const CATEGORIES: JobCategory[] = [
  "All",
  "Design",
  "Development",
  "Product",
  "Marketing",
  "Content",
]

const JOB_OPENINGS: JobOpening[] = [
  {
    id: "ui-ux-designer",
    title: "Senior UI/UX & Product Designer",
    category: "Design",
    location: "Dhaka / Hybrid",
    type: "Full-time",
    experience: "3+ yrs",
    summary:
      "Lead end-to-end product design across mobile apps, SaaS dashboards, and scalable Figma design systems.",
    tags: ["Figma", "Design Systems", "Prototyping"],
    accent: "#2563EB",
    accentText: "#FFFFFF",
  },
  {
    id: "3d-motion-designer",
    title: "3D Motion & Visual Designer",
    category: "Design",
    location: "Dhaka / Remote",
    type: "Full-time",
    experience: "2+ yrs",
    summary:
      "Craft tactile 3D product renders, brand motion identities, and 60fps launch visuals for web and mobile.",
    tags: ["Blender", "After Effects", "Three.js"],
    accent: "#2563EB",
    accentText: "#FFFFFF",
  },
  {
    id: "flutter-engineer",
    title: "Senior Flutter & Mobile Engineer",
    category: "Development",
    location: "Dhaka / Hybrid",
    type: "Full-time",
    experience: "3+ yrs",
    summary:
      "Architect native-feel iOS and Android applications with real-time tracking, smooth animations, and clean state.",
    tags: ["Flutter", "Dart", "iOS & Android"],
    accent: "#00D664",
    accentText: "#111315",
  },
  {
    id: "fullstack-engineer",
    title: "Full-Stack React & TypeScript Engineer",
    category: "Development",
    location: "Dhaka / Saitama",
    type: "Full-time",
    experience: "2+ yrs",
    summary:
      "Build high-speed web platforms, interactive Motion UIs, and resilient APIs for global SaaS clients.",
    tags: ["React", "TypeScript", "Node.js"],
    accent: "#00D664",
    accentText: "#111315",
  },
  {
    id: "product-manager",
    title: "Technical Product Manager",
    category: "Product",
    location: "Dhaka / Remote",
    type: "Full-time",
    experience: "3+ yrs",
    summary:
      "Own product roadmaps from discovery workshops to App Store & web launches alongside design and engineering.",
    tags: ["Roadmaps", "User Research", "Agile"],
    accent: "#6366F1",
    accentText: "#FFFFFF",
  },
  {
    id: "product-strategist",
    title: "Product Strategist & UX Researcher",
    category: "Product",
    location: "Hybrid",
    type: "Full-time",
    experience: "2+ yrs",
    summary:
      "Translate complex user workflows into clear product specs, usability benchmarks, and validation sprints.",
    tags: ["Discovery", "Analytics", "Wireframing"],
    accent: "#6366F1",
    accentText: "#FFFFFF",
  },
  {
    id: "growth-marketing-lead",
    title: "Growth & Performance Marketing Lead",
    category: "Marketing",
    location: "Dhaka / Remote",
    type: "Full-time",
    experience: "3+ yrs",
    summary:
      "Drive user acquisition, funnel optimization, and launch campaigns for our flagship SaaS and consumer apps.",
    tags: ["Growth", "Paid Media", "SEO / ASO"],
    accent: "#F43F5E",
    accentText: "#FFFFFF",
  },
  {
    id: "brand-partnerships",
    title: "Brand Partnerships & Outreach Specialist",
    category: "Marketing",
    location: "Remote",
    type: "Full-time",
    experience: "2+ yrs",
    summary:
      "Connect with global founders and enterprise teams in Japan, Europe, and North America to grow studio partnerships.",
    tags: ["B2B Outreach", "Positioning", "CRM"],
    accent: "#F43F5E",
    accentText: "#FFFFFF",
  },
  {
    id: "product-copywriter",
    title: "Technical & Product Copywriter",
    category: "Content",
    location: "Remote",
    type: "Full-time",
    experience: "2+ yrs",
    summary:
      "Write crisp UX microcopy, case studies, launch narratives, and documentation that make complex tech human.",
    tags: ["UX Writing", "Case Studies", "Storytelling"],
    accent: "#0891B2",
    accentText: "#FFFFFF",
  },
  {
    id: "video-content-creator",
    title: "Social Media & Video Content Creator",
    category: "Content",
    location: "Dhaka",
    type: "Full-time",
    experience: "1+ yrs",
    summary:
      "Produce short-form product reels, studio culture stories, and visual launch teasers across social channels.",
    tags: ["Short-Form Video", "Reels", "Editing"],
    accent: "#0891B2",
    accentText: "#FFFFFF",
  },
]

interface CareersPageProps {
  onBackHome: () => void
}

export function CareersPage({ onBackHome }: CareersPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<JobCategory>("All")

  const filteredJobs =
    selectedCategory === "All"
      ? JOB_OPENINGS
      : JOB_OPENINGS.filter((job) => job.category === selectedCategory)

  const getCount = (cat: JobCategory) =>
    cat === "All"
      ? JOB_OPENINGS.length
      : JOB_OPENINGS.filter((job) => job.category === cat).length

  return (
    <div className="min-h-screen bg-[#F7F8F6] text-[#111315]">
      {/* Architectural Hero Band */}
      <section className="relative overflow-hidden border-b border-black/[0.06] pt-14 pb-16 md:pt-20 md:pb-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(17,19,21,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,21,0.04) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="surface-card inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#111315] transition-transform duration-150 hover:-translate-x-0.5 active:scale-[0.97]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Studio</span>
            </button>

            <span className="inline-flex items-center gap-2 rounded-full bg-[#111315] px-4 py-1.5 font-mono text-xs font-semibold text-[#00EA6A]">
              <span className="h-2 w-2 rounded-full bg-[#00EA6A]" />
              {JOB_OPENINGS.length} Open Positions
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 max-w-3xl"
          >
            <h1 className="text-5xl leading-[0.98] font-semibold tracking-[-0.045em] text-[#111315] sm:text-6xl lg:text-[68px]">
              Build bold products
              <br />
              with <span className="text-[#2563EB]">Naasmind.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#525860]">
              We&apos;re a multidisciplinary team across Dhaka, Saitama, and remote hubs—hiring
              curious builders across design, engineering, product, marketing, and content.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Job Openings Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-10">
          <div className="flex flex-wrap items-center gap-2.5">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-150 active:scale-[0.97] ${
                    active
                      ? "bg-[#111315] text-[#00EA6A] shadow-sm"
                      : "surface-card bg-white text-[#525860] hover:text-[#111315]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      active ? "bg-white/15 text-white" : "bg-black/[0.06] text-[#525860]"
                    }`}
                  >
                    {getCount(category)}
                  </span>
                </button>
              )
            })}
          </div>

          <span className="font-mono text-xs text-[#525860]">
            Showing {filteredJobs.length} {filteredJobs.length === 1 ? "role" : "roles"}
          </span>
        </div>

        {/* Openings Grid */}
        <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredJobs.map((job) => (
              <motion.article
                key={job.id}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="surface-card group flex flex-col justify-between rounded-3xl bg-white p-6 md:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase"
                      style={{ backgroundColor: job.accent, color: job.accentText }}
                    >
                      {job.category}
                    </span>

                    <div className="flex items-center gap-3 font-mono text-[11px] text-[#525860]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {job.type}
                      </span>
                    </div>
                  </div>

                  <h2 className="mt-5 text-2xl font-semibold tracking-tight text-[#111315]">
                    {job.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#525860]">{job.summary}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.06] pt-5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F7F8F6] px-2.5 py-1 font-mono text-[11px] font-medium text-[#111315]">
                      <Briefcase className="h-3 w-3 text-[#00D664]" />
                      {job.experience}
                    </span>
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#F7F8F6] px-2.5 py-1 text-[11px] font-medium text-[#525860]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={`mailto:info@naasmind.com?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
                    data-cursor="Apply"
                    data-cursor-color={job.accent}
                    className="inline-flex items-center gap-2 rounded-full bg-[#111315] py-2 pr-3 pl-4 text-xs font-semibold text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
                  >
                    <span>Apply Now</span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#00D664] text-[#111315]">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  )
}
