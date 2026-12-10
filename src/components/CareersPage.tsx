import { useEffect, useMemo, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowLeft, ArrowUpRight, Minus, Plus } from "lucide-react"
import { useThemeColors } from "@/context/ThemeColorContext"
import { useContactSettings } from "@/hooks/useContactSettings"
import { useSupabaseTable } from "@/hooks/useSupabaseTable"
import {
  buildDepartmentTabs,
  DEFAULT_DEPARTMENTS,
  mapDepartmentRow,
  resolveDepartmentName,
  type DepartmentOption,
  type DepartmentRow,
  type EmbeddedDepartment,
} from "@/lib/departments"

export type JobCategory = string

interface JobOpening {
  id: string
  title: string
  departmentId?: string | null
  category: string
  location: string
  jobType: string
  level: string
  compensation: string
  about: string
  responsibilities: string[]
  qualifications: string[]
  accent: string
  accentText: string
}

const JOB_OPENINGS: JobOpening[] = [
  {
    id: "ui-ux-designer",
    title: "Senior UI/UX & Product Designer",
    category: "Design",
    location: "Dhaka / Hybrid",
    jobType: "Full-time",
    level: "Senior (3+ yrs)",
    compensation: "Competitive · Performance Bonus",
    about:
      "Lead end-to-end product design across mobile apps, SaaS dashboards, and scalable Figma design systems for global clients.",
    responsibilities: [
      "Own user flows, wireframes, high-fidelity UI, and interactive prototypes from concept to launch.",
      "Maintain and evolve multi-brand component libraries and design tokens in Figma.",
      "Collaborate directly with Flutter, React, and 3D motion engineers during sprint handoffs.",
    ],
    qualifications: [
      "3+ years designing shipped mobile or SaaS web products with a strong portfolio.",
      "Deep mastery of Figma, auto-layout systems, typography, and micro-interaction specs.",
      "Clear communication skills and comfort presenting design rationale to stakeholders.",
    ],
    accent: "#2563EB",
    accentText: "#FFFFFF",
  },
  {
    id: "3d-motion-designer",
    title: "3D Motion & Visual Designer",
    category: "Design",
    location: "Dhaka / Remote",
    jobType: "Full-time",
    level: "Mid – Senior (2+ yrs)",
    compensation: "Competitive · Gear Allowance",
    about:
      "Craft tactile 3D product renders, brand motion identities, and 60fps launch visuals that give digital products a distinct edge.",
    responsibilities: [
      "Design and animate 3D assets, hero scenes, and product launch films.",
      "Partner with frontend engineers to translate motion concepts into lightweight web animations.",
      "Establish motion guidelines and visual language across client brand identities.",
    ],
    qualifications: [
      "2+ years in Blender, Cinema 4D, or After Effects with a reel of shipped work.",
      "Understanding of real-time web 3D constraints (Three.js / WebGL / Lottie).",
      "Strong eye for lighting, materials, pacing, and editorial composition.",
    ],
    accent: "#2563EB",
    accentText: "#FFFFFF",
  },
  {
    id: "flutter-engineer",
    title: "Senior Flutter & Mobile Engineer",
    category: "Development",
    location: "Dhaka / Hybrid",
    jobType: "Full-time",
    level: "Senior (3+ yrs)",
    compensation: "Competitive · Annual Review",
    about:
      "Architect native-feel iOS and Android applications with real-time tracking, smooth 60fps animations, and resilient state management.",
    responsibilities: [
      "Build and ship production Flutter apps with clean architecture and modular packages.",
      "Integrate real-time APIs, maps, push notifications, and payment gateways.",
      "Optimize app startup, frame rendering, and handle App Store & Play Store releases.",
    ],
    qualifications: [
      "3+ years building production mobile apps in Flutter & Dart.",
      "Solid experience with state management (Riverpod/Bloc), REST/GraphQL, and native bridges.",
      "Track record of shipping polished, high-retention consumer or on-demand apps.",
    ],
    accent: "#00D664",
    accentText: "#111315",
  },
  {
    id: "fullstack-engineer",
    title: "Full-Stack React & TypeScript Engineer",
    category: "Development",
    location: "Dhaka / Remote",
    jobType: "Full-time",
    level: "Mid – Senior (2+ yrs)",
    compensation: "Competitive · Remote Flexibility",
    about:
      "Build high-speed web platforms, interactive Motion UIs, and scalable backend APIs for global SaaS and enterprise products.",
    responsibilities: [
      "Develop responsive, accessible React & TypeScript interfaces with Tailwind and Motion.",
      "Design and maintain backend services, databases, and third-party API integrations.",
      "Ensure high Core Web Vitals, clean code reviews, and automated build reliability.",
    ],
    qualifications: [
      "2+ years with React, TypeScript, and modern Node.js or full-stack frameworks.",
      "Strong grasp of CSS architecture, state management, and REST/SQL fundamentals.",
      "Comfort working across both frontend polish and backend reliability.",
    ],
    accent: "#00D664",
    accentText: "#111315",
  },
  {
    id: "product-manager",
    title: "Technical Product Manager",
    category: "Product",
    location: "Dhaka / Remote",
    jobType: "Full-time",
    level: "Mid – Senior (3+ yrs)",
    compensation: "Competitive · Leadership Track",
    about:
      "Own product roadmaps from discovery workshops to App Store and web launches alongside our engineering and design teams.",
    responsibilities: [
      "Define PRDs, sprint priorities, and release milestones across multi-platform builds.",
      "Run weekly client and stakeholder syncs to align scope, timeline, and product goals.",
      "Track post-launch metrics and iterate on user feedback to drive retention.",
    ],
    qualifications: [
      "3+ years managing software or digital agency products from 0-to-1.",
      "Ability to read technical architecture, API flows, and UX prototypes fluently.",
      "Structured communication, sharp prioritization, and calm execution under deadlines.",
    ],
    accent: "#6366F1",
    accentText: "#FFFFFF",
  },
  {
    id: "product-strategist",
    title: "Product Strategist & UX Researcher",
    category: "Product",
    location: "Hybrid",
    jobType: "Full-time",
    level: "Mid-Level (2+ yrs)",
    compensation: "Competitive · Research Budget",
    about:
      "Translate complex business problems and user behaviors into clear product specs, usability benchmarks, and validation sprints.",
    responsibilities: [
      "Conduct user interviews, competitive audits, and usability testing sessions.",
      "Synthesize insights into actionable product briefs, user journeys, and IA maps.",
      "Support discovery workshops for new SaaS, fintech, and mobility ventures.",
    ],
    qualifications: [
      "2+ years in product strategy, UX research, or business analysis for digital products.",
      "Experience turning qualitative and quantitative data into clear product decisions.",
      "Strong analytical writing and workshop facilitation skills.",
    ],
    accent: "#6366F1",
    accentText: "#FFFFFF",
  },
  {
    id: "growth-marketing-lead",
    title: "Growth & Performance Marketing Lead",
    category: "Marketing",
    location: "Dhaka / Remote",
    jobType: "Full-time",
    level: "Senior (3+ yrs)",
    compensation: "Competitive · Performance Incentives",
    about:
      "Drive user acquisition, funnel optimization, and launch campaigns for our flagship SaaS platforms and consumer mobile apps.",
    responsibilities: [
      "Plan and execute multi-channel acquisition campaigns across search, social, and ASO.",
      "Analyze conversion funnels, CAC/LTV, and retention cohorts to scale winning channels.",
      "Collaborate with product and content teams on high-converting launch pages.",
    ],
    qualifications: [
      "3+ years in growth or performance marketing for SaaS or mobile applications.",
      "Hands-on experience with analytics, A/B testing, SEO/ASO, and paid media.",
      "Data-driven mindset paired with strong creative instincts.",
    ],
    accent: "#F43F5E",
    accentText: "#FFFFFF",
  },
  {
    id: "brand-partnerships",
    title: "Brand Partnerships & Outreach Specialist",
    category: "Marketing",
    location: "Remote",
    jobType: "Full-time",
    level: "Mid-Level (2+ yrs)",
    compensation: "Base + Commission",
    about:
      "Connect with global founders and enterprise teams across Asia, Europe, and North America to grow Naasmind studio partnerships.",
    responsibilities: [
      "Identify and qualify high-fit product and engineering partnership opportunities.",
      "Craft tailored outreach sequences, pitch decks, and capability proposals.",
      "Manage pipeline health and coordinate discovery calls with studio leads.",
    ],
    qualifications: [
      "2+ years in B2B partnerships, agency business development, or SaaS sales.",
      "Excellent written and spoken English communication.",
      "Self-starter who understands web, mobile, and product design value propositions.",
    ],
    accent: "#F43F5E",
    accentText: "#FFFFFF",
  },
  {
    id: "product-copywriter",
    title: "Technical & Product Copywriter",
    category: "Content",
    location: "Remote",
    jobType: "Full-time",
    level: "Mid-Level (2+ yrs)",
    compensation: "Competitive · Flexible Hours",
    about:
      "Write crisp UX microcopy, deep-dive case studies, launch narratives, and documentation that make complex technology feel human.",
    responsibilities: [
      "Author product case studies, landing page copy, and UX interface microcopy.",
      "Interview engineers and designers to turn technical builds into clear stories.",
      "Maintain consistent editorial tone across web, pitch decks, and product docs.",
    ],
    qualifications: [
      "2+ years writing for tech products, software studios, or SaaS brands.",
      "Portfolio demonstrating clear, concise, jargon-free product storytelling.",
      "Strong research habits and attention to rhythm and structure.",
    ],
    accent: "#0891B2",
    accentText: "#FFFFFF",
  },
  {
    id: "video-content-creator",
    title: "Social Media & Video Content Creator",
    category: "Content",
    location: "Dhaka",
    jobType: "Full-time",
    level: "Junior – Mid (1+ yrs)",
    compensation: "Competitive · Studio Equipment",
    about:
      "Produce short-form product reels, studio culture stories, and visual launch teasers that showcase our craft across social channels.",
    responsibilities: [
      "Script, shoot, and edit short-form product demos and behind-the-scenes studio reels.",
      "Manage publishing calendars and community engagement across LinkedIn, Instagram, and X.",
      "Partner with designers to keep every visual frame on-brand.",
    ],
    qualifications: [
      "1+ years creating engaging tech, design, or brand video content.",
      "Proficiency in Premiere Pro, CapCut, or DaVinci Resolve plus basic motion graphics.",
      "Strong sense of visual storytelling, pacing, and social trends.",
    ],
    accent: "#0891B2",
    accentText: "#FFFFFF",
  },
]

interface CareersPageProps {
  onBackHome: () => void
}

interface CareerRow {
  id: string
  slug: string
  title: string
  department_id: string
  department?: EmbeddedDepartment | EmbeddedDepartment[] | null
  location: string
  job_type: string
  level: string
  compensation: string
  about: string
  responsibilities: string[] | null
  qualifications: string[] | null
  accent: string
  accent_text: string
}

function mapCareerRow(row: CareerRow): JobOpening {
  const rel = Array.isArray(row.department) ? row.department[0] : row.department
  return {
    id: row.slug || row.id,
    title: row.title,
    departmentId: row.department_id,
    category: rel?.name?.trim() || "General",
    location: row.location,
    jobType: row.job_type,
    level: row.level,
    compensation: row.compensation,
    about: row.about,
    responsibilities: row.responsibilities ?? [],
    qualifications: row.qualifications ?? [],
    accent: row.accent,
    accentText: row.accent_text,
  }
}

export function CareersPage({ onBackHome }: CareersPageProps) {
  const { items: supabaseDepartments } = useSupabaseTable<
    DepartmentRow,
    DepartmentOption
  >({
    table: "departments",
    orderBy: "sort_order",
    filterColumn: "is_active",
    fallbackData: DEFAULT_DEPARTMENTS,
    mapRow: mapDepartmentRow,
  })

  const { items: rawJobs } = useSupabaseTable<CareerRow, JobOpening>({
    table: "careers",
    select: "*, department:departments(id, slug, name)",
    orderBy: "sort_order",
    filterColumn: "is_active",
    fallbackData: JOB_OPENINGS,
    mapRow: mapCareerRow,
  })

  const departmentsById = useMemo(
    () => new Map(supabaseDepartments.map((d) => [d.id, d.name])),
    [supabaseDepartments]
  )

  const jobs = useMemo(
    () =>
      rawJobs.map((job) => ({
        ...job,
        category: resolveDepartmentName(undefined, departmentsById, job.departmentId, job.category),
      })),
    [rawJobs, departmentsById]
  )

  const categories = useMemo(() => {
    const activeJobDepts = new Set(jobs.map((j) => j.category.trim().toLowerCase()))
    const allTabs = buildDepartmentTabs(
      supabaseDepartments.filter((d) => activeJobDepts.has(d.name.trim().toLowerCase())),
      jobs.map((j) => j.category)
    )
    return allTabs
  }, [supabaseDepartments, jobs])

  const [selectedCategory, setSelectedCategory] = useState<JobCategory>("All")
  const [openJobId, setOpenJobId] = useState<string>("")
  const { colors } = useThemeColors()
  const contact = useContactSettings()

  useEffect(() => {
    if (
      selectedCategory !== "All" &&
      !categories.some((c) => c.toLowerCase() === selectedCategory.toLowerCase())
    ) {
      setSelectedCategory("All")
    }
  }, [categories, selectedCategory])

  const filteredJobs =
    selectedCategory === "All"
      ? jobs
      : jobs.filter(
          (job) => job.category.trim().toLowerCase() === selectedCategory.trim().toLowerCase()
        )

  useEffect(() => {
    if (openJobId && !filteredJobs.some((j) => j.id === openJobId)) {
      setOpenJobId("")
    }
  }, [filteredJobs, openJobId])

  const getCount = (cat: JobCategory) =>
    cat === "All"
      ? jobs.length
      : jobs.filter((job) => job.category.trim().toLowerCase() === cat.trim().toLowerCase()).length

  const handleSelectCategory = (category: JobCategory) => {
    setSelectedCategory(category)
    const nextList =
      category === "All"
        ? jobs
        : jobs.filter((job) => job.category.trim().toLowerCase() === category.trim().toLowerCase())
    if (openJobId && !nextList.some((j) => j.id === openJobId)) {
      setOpenJobId("")
    }
  }

  return (
    <div
      className="min-h-screen text-[#111315] transition-colors duration-300"
      style={{ backgroundColor: colors.hero }}
    >
      {/* Architectural Hero Band */}
      <section className="relative overflow-hidden border-b border-black/[0.06] pt-28 pb-16 md:pt-32 md:pb-20">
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
              {jobs.length} Open Positions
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
              with <span className="text-[#00D664]">Naasmind.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#525860]">
              We&apos;re a multidisciplinary team based in Dhaka and remote hubs—hiring
              curious builders across design, engineering, product, marketing, and content.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Editorial Job Directory */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-10">
          <div className="flex flex-wrap items-center gap-2.5">
            {categories.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleSelectCategory(category)}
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

        {/* Clean Divided List (No Boxy Cards) */}
        <div className="divide-y divide-black/10 border-y border-black/10">
          {filteredJobs.map((job) => {
            const isOpen = openJobId === job.id
            return (
              <div key={job.id} className="py-6 md:py-7">
                {/* Summary Row */}
                <div className="flex w-full flex-col justify-between gap-4 text-left md:flex-row md:items-center">
                  <div className="flex flex-wrap items-center gap-3 md:gap-5">
                    <span
                      className="rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase"
                      style={{ backgroundColor: job.accent, color: job.accentText }}
                    >
                      {job.category}
                    </span>
                    <h2 className="text-xl font-semibold tracking-tight text-[#111315] md:text-2xl">
                      {job.title}
                    </h2>
                  </div>

                  <div className="flex items-center justify-between gap-6 md:justify-end">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#525860]">
                      <span>{job.location}</span>
                      <span className="text-black/20">·</span>
                      <span>{job.jobType}</span>
                      <span className="hidden text-black/20 sm:inline">·</span>
                      <span className="hidden sm:inline">{job.level}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setOpenJobId(isOpen ? "" : job.id)}
                      aria-expanded={isOpen}
                      aria-label={isOpen ? `Hide details for ${job.title}` : `Show details for ${job.title}`}
                      className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-[#111315] bg-[#111315] text-[#00EA6A]"
                          : "border-black/15 bg-white text-[#111315] hover:border-[#111315]"
                      }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {/* Expandable Full Role Details (Part 1 + Part 2) */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-6 rounded-3xl bg-white p-6 md:p-8">
                        {/* Part 1: Location, Job Type, Level, Compensation */}
                        <div className="grid grid-cols-2 gap-5 border-b border-black/[0.08] pb-6 sm:grid-cols-4">
                          <div>
                            <div className="font-mono text-[10px] font-semibold tracking-wider text-[#868E96] uppercase">
                              Location
                            </div>
                            <div className="mt-1.5 text-sm font-semibold text-[#111315]">
                              {job.location}
                            </div>
                          </div>

                          <div>
                            <div className="font-mono text-[10px] font-semibold tracking-wider text-[#868E96] uppercase">
                              Job Type
                            </div>
                            <div className="mt-1.5 text-sm font-semibold text-[#111315]">
                              {job.jobType}
                            </div>
                          </div>

                          <div>
                            <div className="font-mono text-[10px] font-semibold tracking-wider text-[#868E96] uppercase">
                              Level
                            </div>
                            <div className="mt-1.5 text-sm font-semibold text-[#111315]">
                              {job.level}
                            </div>
                          </div>

                          <div>
                            <div className="font-mono text-[10px] font-semibold tracking-wider text-[#868E96] uppercase">
                              Compensation
                            </div>
                            <div className="mt-1.5 text-sm font-semibold text-[#111315]">
                              {job.compensation}
                            </div>
                          </div>
                        </div>

                        {/* Part 2: About, Responsibilities, Qualifications */}
                        <div className="mt-6 space-y-6">
                          <div>
                            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#111315] uppercase">
                              About
                            </h3>
                            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#525860]">
                              {job.about}
                            </p>
                          </div>

                          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                            <div>
                              <h3 className="font-mono text-xs font-semibold tracking-wider text-[#111315] uppercase">
                                Responsibilities
                              </h3>
                              <ul className="mt-3 space-y-2.5">
                                {job.responsibilities.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#525860]"
                                  >
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D664]" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h3 className="font-mono text-xs font-semibold tracking-wider text-[#111315] uppercase">
                                Qualifications
                              </h3>
                              <ul className="mt-3 space-y-2.5">
                                {job.qualifications.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#525860]"
                                  >
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>

                        {/* Apply CTA */}
                        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.08] pt-6">
                          <span className="text-xs text-[#525860]">
                            Send your CV &amp; portfolio to{" "}
                            <span className="font-mono font-semibold text-[#111315]">
                              {contact.email}
                            </span>
                          </span>

                          <a
                            href={`mailto:${contact.email}?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
                            data-cursor="Apply"
                            data-cursor-color={job.accent}
                            className="inline-flex items-center gap-2 rounded-full bg-[#111315] py-2.5 pr-3.5 pl-5 text-xs font-semibold text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
                          >
                            <span>Apply for this role</span>
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#00D664] text-[#111315]">
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </span>
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
