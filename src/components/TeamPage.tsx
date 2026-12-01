import { useEffect, useMemo, useRef, useState } from "react"
import { motion } from "motion/react"
import { ArrowLeft, ArrowRight, ArrowUpRight, Globe, Mail, MapPin } from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"
import { NumberTicker } from "@/components/ui/number-ticker"
import { isLightColor, useThemeColors } from "@/context/ThemeColorContext"
import { useSupabaseTable } from "@/hooks/useSupabaseTable"

export interface TeamDepartmentItem {
  id: string
  name: string
  sortOrder: number
}

export interface TeamMember {
  id: string
  name: string
  role: string
  department: string
  badgeLabel?: string | null
  location: string
  experienceLabel?: string | null
  bio: string
  skills: string[]
  avatarUrl?: string | null
  linkedinUrl?: string | null
  portfolioUrl?: string | null
  email?: string | null
  accent: string
  accentText: string
}

const DEFAULT_DEPARTMENTS: TeamDepartmentItem[] = [
  { id: "leadership", name: "Leadership", sortOrder: 1 },
  { id: "design", name: "Design", sortOrder: 2 },
  { id: "engineering", name: "Engineering", sortOrder: 3 },
  { id: "product", name: "Product", sortOrder: 4 },
  { id: "motion-3d", name: "Motion & 3D", sortOrder: 5 },
]

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "zahin-mahmud",
    name: "Zahin Mahmud",
    role: "Founder & Managing Director",
    department: "Leadership",
    location: "Dhaka",
    bio: "Guides product strategy, studio vision, and multi-market client partnerships across mobile apps, SaaS platforms, and digital brands.",
    skills: ["Product Vision", "Client Strategy", "Venture Building"],
    accent: "#00D664",
    accentText: "#111315",
  },
  {
    id: "nayeem-ahmed",
    name: "Md. Nayeem Ahmed",
    role: "Lead Product & Interactive Engineer",
    department: "Engineering",
    location: "Dhaka",
    bio: "Architects high-speed React, TypeScript, and motion-driven web platforms with sharp attention to interaction craft and performance.",
    skills: ["React & Next.js", "TypeScript", "Motion UI"],
    accent: "#2563EB",
    accentText: "#FFFFFF",
  },
  {
    id: "tanvir-hasan",
    name: "Tanvir Hasan",
    role: "Head of Mobile & Flutter",
    department: "Engineering",
    location: "Dhaka / Hybrid",
    bio: "Leads cross-platform iOS and Android development in Flutter, shipping resilient real-time consumer and mobility apps at 60fps.",
    skills: ["Flutter & Dart", "Realtime APIs", "Mobile Architecture"],
    accent: "#00D664",
    accentText: "#111315",
  },
  {
    id: "farhana-rahman",
    name: "Farhana Rahman",
    role: "Principal UI/UX Designer",
    department: "Design",
    location: "Dhaka / Hybrid",
    bio: "Crafts intuitive user journeys, scalable Figma design systems, and clear interfaces for fintech, logistics, and SaaS teams.",
    skills: ["Design Systems", "Figma", "UX Research"],
    accent: "#2563EB",
    accentText: "#FFFFFF",
  },
  {
    id: "rafiul-karim",
    name: "Rafiul Karim",
    role: "3D & Motion Creative Lead",
    department: "Motion & 3D",
    location: "Dhaka / Remote",
    bio: "Directs tactile 3D product modeling, cinema-grade renders, and interactive Lottie micro-animations that make launches stand out.",
    skills: ["Blender 3D", "Motion Craft", "Lottie UI"],
    accent: "#F43F5E",
    accentText: "#FFFFFF",
  },
  {
    id: "nadia-islam",
    name: "Nadia Islam",
    role: "Technical Product Manager",
    department: "Product",
    location: "Dhaka / Remote",
    bio: "Translates complex founder goals into structured roadmaps, crisp sprint cadences, and calm end-to-end product delivery.",
    skills: ["Product Roadmaps", "PRDs", "Agile Delivery"],
    accent: "#6366F1",
    accentText: "#FFFFFF",
  },
  {
    id: "sabbir-hossain",
    name: "Sabbir Hossain",
    role: "Senior Backend & Cloud Engineer",
    department: "Engineering",
    location: "Remote",
    bio: "Builds reliable Postgres schemas, payment workflows, and low-latency API infrastructure engineered to scale cleanly.",
    skills: ["Postgres & Supabase", "Node.js", "Cloud Ops"],
    accent: "#0891B2",
    accentText: "#FFFFFF",
  },
  {
    id: "tania-sultana",
    name: "Tania Sultana",
    role: "Senior Product Designer",
    department: "Design",
    location: "Dhaka",
    bio: "Shapes responsive web apps, mobile booking flows, and editorial visual systems balanced for speed and everyday readability.",
    skills: ["UI Design", "Prototyping", "Design Tokens"],
    accent: "#6366F1",
    accentText: "#FFFFFF",
  },
]

const MILESTONES = [
  {
    year: "2018",
    title: "The Foundation",
    text: "Started in Dhaka as a tightly focused product & engineering collective building clean web tools.",
  },
  {
    year: "2020",
    title: "Mobile & SaaS Focus",
    text: "Expanded into cross-platform Flutter engineering and scalable design systems for early-stage ventures.",
  },
  {
    year: "2022",
    title: "Cross-Border Delivery",
    text: "Partnered with fintech, smart mobility, and e-commerce teams across 15+ countries worldwide.",
  },
  {
    year: "2024",
    title: "Motion & 3D Studio",
    text: "Added dedicated 3D modeling, spatial motion craft, and interactive storytelling alongside core code.",
  },
  {
    year: "2026",
    title: "Full-Stack Product Studio",
    text: "60+ shipped products uniting human UI/UX, Applied AI, WordPress, SaaS, and mobile craft.",
  },
]

const GALLERY_STRIP_IMAGES = [
  "/images/studio-culture.jpg",
  "/images/hero-studio.jpg",
  "/images/project-dashboard.jpg",
  "/images/project-mobile.jpg",
  "/images/studio-culture.jpg",
]

interface TeamDepartmentRow {
  id: string
  slug: string
  name: string
  sort_order: number
}

interface TeamMemberRow {
  id: string
  slug: string
  name: string
  role: string
  department: string
  badge_label: string | null
  location: string
  experience_label: string | null
  bio: string
  skills: string[] | null
  avatar_url: string | null
  linkedin_url: string | null
  portfolio_url: string | null
  email: string | null
  accent: string
  accent_text: string
}

function mapTeamDepartmentRow(row: TeamDepartmentRow): TeamDepartmentItem {
  return {
    id: row.slug || row.id,
    name: row.name,
    sortOrder: row.sort_order ?? 0,
  }
}

function mapTeamMemberRow(row: TeamMemberRow): TeamMember {
  return {
    id: row.slug || row.id,
    name: row.name,
    role: row.role,
    department: row.department,
    badgeLabel: row.badge_label,
    location: row.location,
    experienceLabel: row.experience_label,
    bio: row.bio,
    skills: row.skills ?? [],
    avatarUrl: row.avatar_url,
    linkedinUrl: row.linkedin_url,
    portfolioUrl: row.portfolio_url,
    email: row.email,
    accent: row.accent || "#00D664",
    accentText: row.accent_text || "#111315",
  }
}

function getInitials(name: string): string {
  const cleaned = name
    .trim()
    .split(/\s+/)
    .filter((p) => !/^(md|dr|mr|ms|mrs)\.?$/i.test(p))
  const parts = cleaned.length > 0 ? cleaned : name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase()
}

interface TeamPageProps {
  onBackHome: () => void
}

export function TeamPage({ onBackHome }: TeamPageProps) {
  const { items: supabaseDepartments, isLive: isDeptLive } = useSupabaseTable<
    TeamDepartmentRow,
    TeamDepartmentItem
  >({
    table: "team_departments",
    orderBy: "sort_order",
    filterColumn: "is_active",
    fallbackData: DEFAULT_DEPARTMENTS,
    mapRow: mapTeamDepartmentRow,
  })

  const { items: members } = useSupabaseTable<TeamMemberRow, TeamMember>({
    table: "team_members",
    orderBy: "sort_order",
    filterColumn: "is_published",
    fallbackData: TEAM_MEMBERS,
    mapRow: mapTeamMemberRow,
  })

  const [selectedDept, setSelectedDept] = useState<string>("All")
  const timelineRef = useRef<HTMLDivElement>(null)
  const { colors } = useThemeColors()
  const isStoryLight = isLightColor(colors.story)

  const filterOptions = useMemo(() => {
    const seen = new Set<string>()
    const ordered: string[] = ["All"]

    for (const dept of supabaseDepartments) {
      const trimmed = dept.name.trim()
      if (trimmed && !seen.has(trimmed.toLowerCase())) {
        seen.add(trimmed.toLowerCase())
        ordered.push(trimmed)
      }
    }

    if (!isDeptLive) {
      for (const m of members) {
        const trimmed = m.department.trim()
        if (trimmed && !seen.has(trimmed.toLowerCase())) {
          seen.add(trimmed.toLowerCase())
          ordered.push(trimmed)
        }
      }
    }

    return ordered
  }, [supabaseDepartments, members, isDeptLive])

  useEffect(() => {
    if (selectedDept !== "All" && !filterOptions.includes(selectedDept)) {
      setSelectedDept("All")
    }
  }, [filterOptions, selectedDept])

  const filteredMembers =
    selectedDept === "All"
      ? members
      : members.filter(
          (m) => m.department.trim().toLowerCase() === selectedDept.trim().toLowerCase()
        )

  const getCount = (dept: string) =>
    dept === "All"
      ? members.length
      : members.filter(
          (m) => m.department.trim().toLowerCase() === dept.trim().toLowerCase()
        ).length

  const scrollTimeline = (dir: -1 | 1) => {
    timelineRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" })
  }

  return (
    <div
      className="min-h-screen text-[#111315] transition-colors duration-300"
      style={{ backgroundColor: colors.hero }}
    >
      {/* 1. MONUMENTAL HERO + TWO-UP STUDIO PHOTOS */}
      <section className="relative overflow-hidden pt-10 pb-20 md:pt-14 md:pb-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(17,19,21,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,21,0.04) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          {/* Top Utility Row */}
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
              {members.length} Studio Builders
            </span>
          </div>

          {/* Centered Monumental Title + Brand Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 text-center md:mt-16"
          >
            <div className="relative inline-block">
              <h1 className="text-5xl leading-[0.92] font-bold tracking-[-0.055em] text-[#111315] uppercase sm:text-7xl lg:text-[104px]">
                We Are
                <br />
                Naasmind.
              </h1>
              <span className="mt-3 inline-block rounded-full bg-[#00D664] px-3.5 py-1 text-xs font-semibold text-[#111315] shadow-xs md:absolute md:right-2 md:bottom-2 md:mt-0">
                Our Team
              </span>
            </div>
          </motion.div>

          {/* Two-Up Asymmetric Rounded Studio Photos */}
          <BlurFade delay={0.08} className="mt-14 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-12">
            <div className="surface-card overflow-hidden rounded-3xl bg-white p-2 md:col-span-6">
              <img
                src="/images/studio-culture.jpg"
                alt="Naasmind Dhaka studio workspace"
                className="h-64 w-full rounded-2xl object-cover sm:h-80"
              />
            </div>
            <div className="surface-card overflow-hidden rounded-3xl bg-white p-2 md:col-span-6">
              <img
                src="/images/hero-studio.jpg"
                alt="Naasmind engineering and product design collaboration"
                className="h-64 w-full rounded-2xl object-cover sm:h-80"
              />
            </div>
          </BlurFade>
        </div>
      </section>

      {/* 2. OFFSET EDITORIAL MANIFESTO + SINGLE PILL CTA */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <BlurFade className="mx-auto max-w-3xl lg:ml-[24%]">
            <h2 className="text-3xl leading-[1.12] font-semibold tracking-[-0.035em] text-[#111315] sm:text-4xl md:text-[46px]">
              We believe great products come from clear thinking, honest craft, and teams who enjoy
              building together.
            </h2>

            <div className="mt-7 max-w-lg space-y-4 text-sm leading-relaxed text-[#525860] sm:text-base">
              <p>Naasmind started with a simple discipline: ship thoughtful software without bloat.</p>
              <p>
                From our studio in Dhaka and collaborating remotely worldwide, our multidisciplinary
                builders craft mobile apps, SaaS platforms, design systems, and tactile 3D motion
                relied on every day.
              </p>
            </div>

            <div className="mt-8">
              <a
                href="#career"
                className="inline-flex items-center gap-2 rounded-full bg-[#00D664] px-6 py-3 text-xs font-semibold text-[#111315] transition-transform duration-150 hover:scale-[1.03] hover:bg-[#00EA6A] active:scale-[0.97]"
              >
                <span>Explore open roles</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* 3. STUDIO PROOF STATS + ASYMMETRIC VISUAL COLLAGE */}
      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            {/* Left Portrait Frame */}
            <BlurFade className="lg:col-span-4">
              <div className="surface-card overflow-hidden rounded-3xl bg-white p-2">
                <img
                  src="/images/project-mobile.jpg"
                  alt="Mobile product craft at Naasmind"
                  className="h-72 w-full rounded-2xl object-cover lg:h-96"
                />
              </div>
            </BlurFade>

            {/* Right: 3 Clean Metrics + Asymmetric Collage */}
            <div className="space-y-8 lg:col-span-8">
              <BlurFade delay={0.06} className="grid grid-cols-3 gap-6 border-b border-black/[0.08] pb-8">
                <div>
                  <div className="font-mono text-[11px] font-medium text-[#525860]">
                    Products Shipped
                  </div>
                  <div className="mt-2 text-3xl font-bold tracking-tight text-[#111315] sm:text-5xl">
                    <NumberTicker value={60} />+
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[11px] font-medium text-[#525860]">
                    Countries Reached
                  </div>
                  <div className="mt-2 text-3xl font-bold tracking-tight text-[#111315] sm:text-5xl">
                    <NumberTicker value={15} />+
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[11px] font-medium text-[#525860]">
                    Client Retention
                  </div>
                  <div className="mt-2 text-3xl font-bold tracking-tight text-[#111315] sm:text-5xl">
                    <NumberTicker value={98} />%
                  </div>
                </div>
              </BlurFade>

              <BlurFade delay={0.12} className="grid grid-cols-12 gap-4">
                <div className="col-span-12 overflow-hidden rounded-2xl bg-white p-1.5 shadow-xs sm:col-span-6">
                  <img
                    src="/images/project-dashboard.jpg"
                    alt="SaaS product architecture"
                    className="h-44 w-full rounded-xl object-cover sm:h-52"
                  />
                </div>
                <div className="col-span-6 overflow-hidden rounded-2xl bg-white p-1.5 shadow-xs sm:col-span-3">
                  <img
                    src="/images/hero-studio.jpg"
                    alt="Studio collaboration"
                    className="h-44 w-full rounded-xl object-cover sm:h-52"
                  />
                </div>
                <div className="col-span-6 flex h-44 flex-col justify-between rounded-2xl bg-[#111315] p-4 text-white sm:col-span-3 sm:h-52">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#00EA6A]" />
                  <div>
                    <div className="font-mono text-[10px] tracking-wider text-white/60 uppercase">
                      Studio Base
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#00EA6A]">
                      Dhaka · Remote
                    </div>
                  </div>
                </div>
              </BlurFade>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HORIZONTAL MILESTONE EVOLUTION TIMELINE */}
      <section className="border-t border-black/[0.06] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <BlurFade className="grid grid-cols-1 items-end gap-8 pb-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <span className="font-mono text-xs font-semibold tracking-wider text-[#525860] uppercase">
                / Journey
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#111315] md:text-5xl">
                A steady evolution.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#525860] md:col-span-7 md:max-w-lg md:justify-self-end">
              Serving startups and enterprises across diverse industries while keeping clean
              design systems, native performance, and dependable engineering at the center.
            </p>
          </BlurFade>

          <div
            ref={timelineRef}
            className="flex snap-x gap-6 overflow-x-auto border-t border-black/[0.1] pt-8 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {MILESTONES.map((m, idx) => (
              <BlurFade
                key={m.year}
                delay={idx * 0.05}
                className="min-w-[230px] flex-1 snap-start space-y-3"
              >
                <span className="inline-block rounded-full bg-[#111315] px-3 py-1 font-mono text-xs font-semibold text-white">
                  {m.year}
                </span>
                <h3 className="text-sm font-semibold text-[#111315]">{m.title}</h3>
                <p className="text-xs leading-relaxed text-[#525860]">{m.text}</p>
              </BlurFade>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTimeline(-1)}
              aria-label="Scroll timeline left"
              className="surface-card flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#111315] transition-transform duration-150 hover:scale-105 active:scale-95"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTimeline(1)}
              aria-label="Scroll timeline right"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#00D664] text-[#111315] transition-transform duration-150 hover:scale-105 hover:bg-[#00EA6A] active:scale-95"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. BOLD BRAND COLOR BREAK BANNER + OVERLAPPING FEATURE STUDIO PHOTO */}
      <section className="relative pt-10">
        <div
          className="relative overflow-hidden pt-20 pb-36 md:pt-28 md:pb-44"
          style={{ backgroundColor: colors.story }}
        >
          {/* Subtle Architectural Squares Backdrop */}
          <div className="pointer-events-none absolute inset-0 opacity-15">
            <div className="absolute top-10 left-[8%] h-24 w-24 rotate-12 rounded-2xl bg-black" />
            <div className="absolute right-[10%] bottom-16 h-32 w-32 -rotate-12 rounded-3xl bg-black" />
            <div className="absolute top-1/3 right-[22%] h-14 w-14 rotate-6 rounded-xl bg-white" />
          </div>

          <BlurFade
            className={`relative z-10 mx-auto max-w-4xl px-6 text-center ${
              isStoryLight ? "text-[#111315]" : "text-white"
            }`}
          >
            <h2 className="text-3xl leading-[1.08] font-semibold tracking-[-0.04em] sm:text-5xl md:text-[58px]">
              Step inside the craft that shapes our builders, our culture, and our work at Naasmind.
            </h2>
            <div className="mt-8">
              <span className="inline-block rounded-full bg-[#111315] px-5 py-2 text-xs font-semibold text-[#00EA6A]">
                Life at Naasmind
              </span>
            </div>
          </BlurFade>
        </div>

        {/* Overlapping Feature Studio Photo */}
        <div className="relative z-10 mx-auto -mt-24 max-w-5xl px-6 md:-mt-32 lg:px-10">
          <BlurFade delay={0.08} className="surface-card overflow-hidden rounded-3xl bg-white p-2.5">
            <img
              src="/images/studio-culture.jpg"
              alt="Inside Naasmind studio culture"
              className="h-64 w-full rounded-2xl object-cover sm:h-[400px]"
            />
          </BlurFade>
        </div>
      </section>

      {/* 6. SUPABASE-CONTROLLED TEAM FILTERS & MEMBER DIRECTORY GRID */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28">
        <BlurFade className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#00D664] px-3.5 py-1 text-xs font-semibold text-[#111315]">
            {selectedDept === "All" ? "Studio Directory" : selectedDept}
          </span>
          <h2 className="mt-4 text-3xl leading-[1.1] font-semibold tracking-[-0.04em] text-[#111315] sm:text-5xl">
            We believe growth happens through real work. Builders here learn by crafting, shipping,
            and owning outcomes.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#525860] sm:text-base">
            Meet the multidisciplinary team behind every mobile app, web platform, and 3D launch—all
            filterable by craft and updated live from Supabase.
          </p>
        </BlurFade>

        {/* Dynamic Department Filter Pills Controlled via Supabase */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5 pb-12">
          {filterOptions.map((dept) => {
            const active = selectedDept === dept
            return (
              <button
                key={dept}
                type="button"
                onClick={() => setSelectedDept(dept)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-150 active:scale-[0.97] ${
                  active
                    ? "bg-[#111315] text-[#00EA6A] shadow-sm"
                    : "surface-card bg-white text-[#525860] hover:text-[#111315]"
                }`}
              >
                <span>{dept}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    active ? "bg-white/15 text-white" : "bg-black/[0.06] text-[#525860]"
                  }`}
                >
                  {getCount(dept)}
                </span>
              </button>
            )
          })}
        </div>

        {/* Aligned Uniform Team Member Grid */}
        {filteredMembers.length === 0 ? (
          <div className="surface-card rounded-3xl bg-white p-10 text-center text-sm text-[#525860]">
            No published team members match the{" "}
            <span className="font-semibold text-[#111315]">{selectedDept}</span> filter yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredMembers.map((member, idx) => (
              <BlurFade key={member.id} delay={(idx % 8) * 0.04} className="h-full">
                <article className="surface-card group flex h-full flex-col justify-between rounded-3xl bg-white p-5 transition-transform duration-200 hover:-translate-y-1">
                  <div>
                    {/* Uniform Top Visual Frame (aligned across every card in row) */}
                    <div
                      className="relative aspect-[4/3.1] w-full overflow-hidden rounded-2xl"
                      style={{
                        backgroundColor: member.avatarUrl ? "#F6F8F7" : `${member.accent}14`,
                      }}
                    >
                      {member.avatarUrl ? (
                        <img
                          src={member.avatarUrl}
                          alt={member.name}
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="relative flex h-full w-full items-center justify-center">
                          {/* Subtle Editorial Center Portrait Emblem */}
                          <div
                            className="flex h-16 w-16 items-center justify-center rounded-2xl font-mono text-lg font-bold tracking-tight shadow-xs transition-transform duration-300 group-hover:scale-105"
                            style={{
                              backgroundColor: member.accent,
                              color: member.accentText,
                            }}
                          >
                            {getInitials(member.name)}
                          </div>
                        </div>
                      )}

                      {/* Aligned Top Corner Metadata Badges */}
                      <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                        <span
                          className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide uppercase shadow-2xs"
                          style={{
                            backgroundColor: member.accent,
                            color: member.accentText,
                          }}
                        >
                          {member.badgeLabel || member.department}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#111315] backdrop-blur-xs">
                          <MapPin className="h-2.5 w-2.5 shrink-0" />
                          {member.location}
                        </span>
                      </div>
                    </div>

                    {/* Fixed-Rhythm Identity & Bio */}
                    <div className="mt-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="truncate text-base font-semibold tracking-tight text-[#111315]">
                          {member.name}
                        </h3>
                        {member.experienceLabel && (
                          <span className="shrink-0 font-mono text-[10px] font-medium text-[#868E96]">
                            {member.experienceLabel}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 min-h-[2.1rem] text-xs leading-snug font-medium text-[#525860]">
                        {member.role}
                      </p>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#525860]">
                        {member.bio}
                      </p>
                    </div>
                  </div>

                  {/* Aligned Bottom Skills & Actions Footer */}
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-black/[0.06] pt-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {member.skills.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-[#F6F8F7] px-2.5 py-1 font-mono text-[10px] font-medium text-[#111315]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {(member.email || member.portfolioUrl || member.linkedinUrl) && (
                      <div className="flex shrink-0 items-center gap-1">
                        {member.email && (
                          <a
                            href={`mailto:${member.email}`}
                            aria-label={`Email ${member.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F6F8F7] text-[#111315] transition-colors hover:bg-[#111315] hover:text-white"
                          >
                            <Mail className="h-3 w-3" />
                          </a>
                        )}
                        {member.portfolioUrl && (
                          <a
                            href={member.portfolioUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${member.name} portfolio`}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F6F8F7] text-[#111315] transition-colors hover:bg-[#111315] hover:text-white"
                          >
                            <Globe className="h-3 w-3" />
                          </a>
                        )}
                        {member.linkedinUrl && (
                          <a
                            href={member.linkedinUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${member.name} profile`}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111315] text-[#00EA6A] transition-transform duration-150 hover:scale-105"
                          >
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </BlurFade>
            ))}
          </div>
        )}
      </section>

      {/* 7. PANORAMIC GALLERY STRIP + CLOSING STATEMENT & CTA */}
      <section className="overflow-hidden border-t border-black/[0.06] bg-white py-20 md:py-24">
        <BlurFade className="mx-auto mb-12 grid max-w-7xl grid-cols-5 gap-3 px-6 lg:px-10">
          {GALLERY_STRIP_IMAGES.map((src, i) => (
            <div key={`${src}-${i}`} className="overflow-hidden rounded-xl bg-[#F6F8F7]">
              <img
                src={src}
                alt={`Naasmind studio snapshot ${i + 1}`}
                className="h-24 w-full object-cover transition-transform duration-300 hover:scale-105 sm:h-36"
              />
            </div>
          ))}
        </BlurFade>

        <BlurFade delay={0.08} className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-4xl leading-[0.95] font-bold tracking-[-0.045em] text-[#111315] sm:text-6xl lg:text-[84px]">
            built thoughtfully, every day.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#525860] sm:text-base">
            We don&apos;t build products to impress in screenshots. We build software engineered to
            perform quietly for years.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#career"
              className="inline-flex items-center gap-2 rounded-full bg-[#111315] px-6 py-3 text-xs font-semibold text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
            >
              <span>Join our team</span>
              <ArrowUpRight className="h-4 w-4 text-[#00EA6A]" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#00D664] px-6 py-3 text-xs font-semibold text-[#111315] transition-transform duration-150 hover:scale-[1.03] hover:bg-[#00EA6A] active:scale-[0.97]"
            >
              <span>Start a project</span>
            </a>
          </div>
        </BlurFade>
      </section>
    </div>
  )
}
