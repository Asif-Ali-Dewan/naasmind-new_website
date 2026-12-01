import { useEffect, useMemo, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"
import { NumberTicker } from "@/components/ui/number-ticker"
import { useThemeColors } from "@/context/ThemeColorContext"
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

const STUDIO_VALUES = [
  {
    num: "01",
    title: "Stay curious",
    description:
      "Ask why, explore unfamiliar tools across AI, 3D, and frontend engineering, and share what you discover with the studio.",
  },
  {
    num: "02",
    title: "Take ownership",
    description:
      "Follow through from first wireframe to live launch, surface blockers early, and treat every client release like our own.",
  },
  {
    num: "03",
    title: "Speak openly. Listen carefully.",
    description:
      "Share clear context, give constructive design and code feedback, and make room for teammates to do their best work.",
  },
  {
    num: "04",
    title: "Care about the details",
    description:
      "Sweat the subtle timings, spacing, typography, and tactile transitions that turn ordinary software into memorable products.",
  },
  {
    num: "05",
    title: "Help each other grow",
    description:
      "Ask for input without hesitation, unblock others generously, and celebrate quiet craft wins together every week.",
  },
]

const STUDIO_GALLERY = [
  { src: "/images/studio-culture.jpg", alt: "Naasmind Dhaka studio collaboration" },
  { src: "/images/hero-studio.jpg", alt: "Product design and engineering desk" },
  { src: "/images/project-dashboard.jpg", alt: "SaaS interface craft at Naasmind" },
  { src: "/images/project-mobile.jpg", alt: "Mobile product testing and motion UI" },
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

function MemberPortraitCard({
  member,
  index,
  isActive,
}: {
  member: TeamMember
  index: number
  isActive: boolean
}) {
  const initials = getInitials(member.name)
  const indexLabel = String(index + 1).padStart(2, "0")

  if (member.avatarUrl) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#181B1E]">
        <img
          src={member.avatarUrl}
          alt={member.name}
          loading="lazy"
          className={`h-full w-full transform-gpu object-cover object-[50%_20%] transition-[transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isActive
              ? "scale-100 brightness-100 saturate-100"
              : "scale-[1.04] brightness-[0.72] saturate-[0.8]"
          }`}
        />
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isActive ? "bg-[#111315]/0 opacity-0" : "bg-[#111315]/30 opacity-100"
          }`}
        />
      </div>
    )
  }

  return (
    <div
      className="relative flex h-full w-full items-end justify-center overflow-hidden transition-[background-color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
      style={{
        backgroundColor: isActive ? "#161A1D" : "#22262A",
        backgroundImage: isActive
          ? `radial-gradient(circle at 50% 24%, ${member.accent}38 0%, transparent 66%)`
          : `radial-gradient(circle at 50% 24%, ${member.accent}18 0%, transparent 62%)`,
      }}
    >
      {/* Subtle studio top index & initials */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold tracking-wider text-white/75">
          {indexLabel}
        </span>
        <span
          className={`h-2 w-2 rounded-full transition-opacity duration-500 ${
            isActive ? "opacity-100" : "opacity-55"
          }`}
          style={{ backgroundColor: member.accent }}
          aria-hidden="true"
        />
      </div>

      {/* Centered studio silhouette bust */}
      <svg
        viewBox="0 0 160 220"
        className={`h-[80%] w-[80%] max-w-[230px] translate-y-2 transform-gpu transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isActive ? "scale-100 text-white opacity-95" : "scale-95 text-white/75 opacity-60"
        }`}
        aria-hidden="true"
      >
        <circle cx="80" cy="70" r="28" fill="currentColor" fillOpacity="0.22" />
        <path
          d="M24 216c0-33.5 25-58 56-58s56 24.5 56 58"
          fill="currentColor"
          fillOpacity="0.18"
        />
      </svg>

      {/* Bottom subtle initials watermark when collapsed/no photo */}
      <div
        className={`pointer-events-none absolute bottom-4 left-4 font-mono text-xs font-semibold tracking-widest transition-opacity duration-300 ${
          isActive ? "text-white/55 opacity-100" : "text-white/40 opacity-80"
        }`}
      >
        {initials}
      </div>
    </div>
  )
}

const MEMBERS_PER_PAGE = 5

interface TeamPageProps {
  onBackHome: () => void
}

export function TeamPage({ onBackHome }: TeamPageProps) {
  const { items: supabaseDepartments } = useSupabaseTable<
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
  const [activeMemberId, setActiveMemberId] = useState<string>(TEAM_MEMBERS[0].id)
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1)
  const swipeStartXRef = useRef<number | null>(null)
  const lastWheelNavRef = useRef<number>(0)
  const { colors } = useThemeColors()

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

    for (const m of members) {
      const trimmed = m.department.trim()
      if (trimmed && !seen.has(trimmed.toLowerCase())) {
        seen.add(trimmed.toLowerCase())
        ordered.push(trimmed)
      }
    }

    return ordered
  }, [supabaseDepartments, members])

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

  const activeMemberIndex = Math.max(
    0,
    filteredMembers.findIndex((m) => m.id === activeMemberId)
  )
  const activeMember = filteredMembers[activeMemberIndex] ?? filteredMembers[0] ?? null
  const pageCount = Math.max(1, Math.ceil(filteredMembers.length / MEMBERS_PER_PAGE))
  const pageIndex = Math.floor(activeMemberIndex / MEMBERS_PER_PAGE)
  const pageStart = pageIndex * MEMBERS_PER_PAGE
  const visibleMembers = filteredMembers.slice(pageStart, pageStart + MEMBERS_PER_PAGE)

  const goToPage = (targetPage: number) => {
    if (pageCount <= 1) return
    const wrappedPage = ((targetPage % pageCount) + pageCount) % pageCount
    if (wrappedPage === pageIndex) return
    setSlideDirection(wrappedPage > pageIndex ? 1 : -1)
    const targetMember = filteredMembers[wrappedPage * MEMBERS_PER_PAGE]
    if (targetMember) setActiveMemberId(targetMember.id)
  }

  const stepMember = (delta: 1 | -1) => {
    if (filteredMembers.length <= 1) return
    setSlideDirection(delta)
    const nextIdx = (activeMemberIndex + delta + filteredMembers.length) % filteredMembers.length
    setActiveMemberId(filteredMembers[nextIdx].id)
  }

  useEffect(() => {
    if (filteredMembers.length > 0 && !filteredMembers.some((m) => m.id === activeMemberId)) {
      setActiveMemberId(filteredMembers[0].id)
    }
  }, [filteredMembers, activeMemberId])

  const getCount = (dept: string) =>
    dept === "All"
      ? members.length
      : members.filter(
          (m) => m.department.trim().toLowerCase() === dept.trim().toLowerCase()
        ).length

  return (
    <div
      className="min-h-screen text-[#111315] transition-colors duration-300"
      style={{ backgroundColor: colors.hero }}
    >
      {/* 1. EDITORIAL SPLIT HERO + FULL-WIDTH STUDIO PHOTO */}
      <section className="relative overflow-hidden pt-10 pb-20 md:pt-14 md:pb-24">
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

          {/* Asymmetric 12-Col Editorial Headline + Concise Intro */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#525860] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#00D664]" />
                <span>About Naasmind Team</span>
              </div>
              <h1 className="mt-3 text-5xl leading-[0.98] font-semibold tracking-[-0.045em] text-[#111315] sm:text-6xl lg:text-[72px]">
                Good products start
                <br />
                with good people.
              </h1>
            </div>

            <div className="lg:col-span-5 lg:pb-2">
              <p className="max-w-md text-sm leading-relaxed text-[#525860] sm:text-base">
                We&apos;re a team of curious builders in Dhaka and remote hubs bringing software
                engineering, Flutter mobile craft, UI/UX systems, and 3D motion together.
              </p>
            </div>
          </motion.div>

          {/* Wide Hero Studio Showcase Photo */}
          <BlurFade delay={0.08} className="mt-10">
            <div className="surface-card overflow-hidden rounded-3xl bg-white p-2.5">
              <img
                src="/images/studio-culture.jpg"
                alt="Naasmind engineering, product, and design team"
                className="h-64 w-full rounded-2xl object-cover sm:h-[420px]"
              />
            </div>
          </BlurFade>
        </div>
      </section>

      {/* 2. HIGH-CONTRAST DARK CONTRAST BAND + STUDIO PROOF + HORIZONTAL GALLERY */}
      <section className="bg-[#111315] py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <BlurFade className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-3xl leading-[1.08] font-semibold tracking-[-0.035em] text-white sm:text-5xl">
                Build useful products.
                <br />
                Create room for people to grow.
              </h2>
            </div>

            <div className="space-y-6 lg:col-span-6 lg:pl-8">
              <p className="max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
                Our part is to bring thoughtful engineers and designers together, understand the
                problems worth solving, and keep raising the bar on everything we ship.
              </p>
              <a
                href="#team-directory"
                className="inline-flex items-center gap-2 rounded-full bg-[#00D664] px-5 py-2.5 text-xs font-semibold text-[#111315] transition-transform duration-150 hover:scale-[1.03] hover:bg-[#00EA6A] active:scale-[0.97]"
              >
                <span>Meet the team</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </BlurFade>

          {/* Proof Metrics Strip */}
          <BlurFade
            delay={0.06}
            className="mt-14 grid grid-cols-3 gap-6 border-y border-white/10 py-8"
          >
            <div>
              <div className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                <NumberTicker value={60} />+
              </div>
              <div className="mt-1 font-mono text-[11px] text-white/60">Products Shipped</div>
            </div>
            <div>
              <div className="text-3xl font-bold tracking-tight text-[#00EA6A] sm:text-5xl">
                <NumberTicker value={15} />+
              </div>
              <div className="mt-1 font-mono text-[11px] text-white/60">Countries Reached</div>
            </div>
            <div>
              <div className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                <NumberTicker value={98} />%
              </div>
              <div className="mt-1 font-mono text-[11px] text-white/60">Client Retention</div>
            </div>
          </BlurFade>

          {/* Horizontal Studio Culture Strip */}
          <BlurFade delay={0.12} className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {STUDIO_GALLERY.map((item) => (
              <div
                key={item.alt}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-105 sm:h-48"
                />
              </div>
            ))}
          </BlurFade>
        </div>
      </section>

      {/* 3. STICKY VALUES SECTION (01 - 05) */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Sticky Intro */}
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <BlurFade>
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#525860] uppercase">
                  <span className="h-2 w-2 rounded-full bg-[#00D664]" />
                  <span>Studio Values</span>
                </div>
                <h2 className="mt-3 text-3xl leading-[1.06] font-semibold tracking-[-0.035em] text-[#111315] sm:text-5xl">
                  Our values live in the everyday.
                </h2>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-[#525860] sm:text-base">
                  In the questions we ask, the craft we polish, and the way we back each other
                  every sprint—these are the habits we bring to work.
                </p>
                <div className="mt-7">
                  <a
                    href="#career"
                    className="inline-flex items-center gap-2 rounded-full bg-[#111315] px-5 py-2.5 text-xs font-semibold text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
                  >
                    <span>Explore open roles</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#00EA6A]" />
                  </a>
                </div>
              </BlurFade>
            </div>

            {/* Right Numbered Cards (01 - 05) */}
            <div className="space-y-4 lg:col-span-7">
              {STUDIO_VALUES.map((val, idx) => (
                <BlurFade key={val.num} delay={idx * 0.05}>
                  <div className="surface-card rounded-2xl bg-white p-6 md:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="font-mono text-xs font-semibold text-[#00D664]">
                          {val.num}
                        </span>
                        <h3 className="mt-2 text-lg font-semibold tracking-tight text-[#111315] sm:text-xl">
                          {val.title}
                        </h3>
                        <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#525860] sm:text-sm">
                          {val.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </BlurFade>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. MEET THE TEAM — EXPANDABLE HORIZONTAL PORTRAIT GALLERY */}
      <section
        id="team-directory"
        className="scroll-mt-24 border-t border-black/[0.06] py-20 md:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Editorial Heading */}
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <BlurFade>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#525860] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#00D664]" />
                <span>Meet The Team</span>
              </div>
              <h2 className="mt-3 text-4xl leading-[1.02] font-semibold tracking-[-0.04em] text-[#111315] sm:text-5xl lg:text-[58px]">
                Different strengths.
                <br />
                Shared commitment.
              </h2>
            </BlurFade>

            <BlurFade delay={0.05} className="max-w-sm lg:pb-1">
              <p className="text-sm leading-relaxed text-[#525860]">
                One multidisciplinary crew across product strategy, interface design, mobile apps,
                cloud systems, and 3D craft.
              </p>
            </BlurFade>
          </div>

          {/* Single-Row Architectural Underline Filter Tabs (Controlled via Supabase) */}
          <BlurFade delay={0.08}>
            <div className="mt-10 flex items-center justify-between gap-6 border-b border-black/[0.08]">
              <nav
                aria-label="Team departments"
                className="-mb-px flex items-center gap-6 overflow-x-auto sm:gap-8"
              >
                {filterOptions.map((dept) => {
                  const active = selectedDept === dept
                  return (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => setSelectedDept(dept)}
                      className={`relative inline-flex shrink-0 cursor-pointer items-center gap-2 pb-3.5 text-sm font-medium whitespace-nowrap transition-colors ${
                        active
                          ? "text-[#111315]"
                          : "text-[#525860] hover:text-[#111315]"
                      }`}
                    >
                      <span>{dept}</span>
                      <span
                        className={`font-mono text-[11px] ${
                          active ? "font-semibold text-[#00A84E]" : "text-[#868E96]"
                        }`}
                      >
                        {String(getCount(dept)).padStart(2, "0")}
                      </span>
                      {active && (
                        <motion.span
                          layoutId="team-filter-tab"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                          className="absolute inset-x-0 bottom-0 h-[2px] bg-[#00D664]"
                        />
                      )}
                    </button>
                  )
                })}
              </nav>

              <span className="hidden shrink-0 pb-3.5 font-mono text-[11px] tracking-wider text-[#868E96] uppercase lg:inline-block">
                {String(filteredMembers.length).padStart(2, "0")} Members
              </span>
            </div>
          </BlurFade>

          {/* Horizontal Expandable Portrait Gallery */}
          {filteredMembers.length === 0 ? (
            <div className="border-b border-black/[0.08] py-14 text-center text-sm text-[#525860]">
              No published team members match the{" "}
              <span className="font-semibold text-[#111315]">{selectedDept}</span> filter yet.
            </div>
          ) : (
            <BlurFade delay={0.1} className="mt-10">
              {/* Desktop: 5-Card Smooth Hover- & Swipe/Button-Paged Portrait Row */}
              <div
                onPointerDown={(e) => {
                  swipeStartXRef.current = e.clientX
                }}
                onPointerUp={(e) => {
                  if (swipeStartXRef.current === null || pageCount <= 1) return
                  const diff = e.clientX - swipeStartXRef.current
                  swipeStartXRef.current = null
                  if (Math.abs(diff) >= 48) {
                    goToPage(pageIndex + (diff < 0 ? 1 : -1))
                  }
                }}
                onWheel={(e) => {
                  if (pageCount <= 1) return
                  if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 28) {
                    const now = Date.now()
                    if (now - lastWheelNavRef.current > 450) {
                      lastWheelNavRef.current = now
                      goToPage(pageIndex + (e.deltaX > 0 ? 1 : -1))
                    }
                  }
                }}
                className="hidden md:block"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${selectedDept}-page-${pageIndex}`}
                    initial={{ opacity: 0, x: slideDirection * 28 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: slideDirection * -28 }}
                    transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                    className={`flex h-[360px] gap-3 lg:h-[440px] lg:gap-4 ${
                      visibleMembers.length === 1
                        ? "max-w-[420px]"
                        : visibleMembers.length === 2
                          ? "max-w-[680px]"
                          : visibleMembers.length === 3
                            ? "max-w-[900px]"
                            : visibleMembers.length === 4
                              ? "max-w-[1080px]"
                              : "w-full"
                    }`}
                  >
                    {visibleMembers.map((member, idx) => {
                      const isActive = activeMember?.id === member.id
                      return (
                        <button
                          key={member.id}
                          type="button"
                          onMouseEnter={() => setActiveMemberId(member.id)}
                          onFocus={() => setActiveMemberId(member.id)}
                          onClick={() => setActiveMemberId(member.id)}
                          aria-pressed={isActive}
                          aria-label={`${member.name} — ${member.role}`}
                          style={{ flexGrow: isActive ? 3.5 : 1 }}
                          className={`group relative h-full min-w-[52px] flex-1 basis-0 cursor-pointer overflow-hidden rounded-2xl text-left will-change-[flex-grow] transition-[flex-grow,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none ${
                            isActive
                              ? "ring-1 ring-black/15"
                              : "ring-1 ring-black/[0.06] hover:ring-black/15"
                          }`}
                        >
                          <MemberPortraitCard
                            member={member}
                            index={pageStart + idx}
                            isActive={isActive}
                          />
                        </button>
                      )
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Mobile: Swipeable Portrait Frame + 5-Card Batch Thumbnail Switcher */}
              <div
                className="md:hidden"
                onTouchStart={(e) => {
                  swipeStartXRef.current = e.touches[0]?.clientX ?? null
                }}
                onTouchEnd={(e) => {
                  if (swipeStartXRef.current === null || filteredMembers.length <= 1) return
                  const endX = e.changedTouches[0]?.clientX
                  if (typeof endX !== "number") return
                  const diff = endX - swipeStartXRef.current
                  swipeStartXRef.current = null
                  if (Math.abs(diff) >= 42) {
                    stepMember(diff < 0 ? 1 : -1)
                  }
                }}
              >
                {activeMember && (
                  <motion.div
                    key={activeMember.id}
                    initial={{ opacity: 0.75, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="mx-auto aspect-[4/5] max-h-[420px] w-full overflow-hidden rounded-2xl ring-1 ring-black/10"
                  >
                    <MemberPortraitCard
                      member={activeMember}
                      index={activeMemberIndex}
                      isActive
                    />
                  </motion.div>
                )}

                {visibleMembers.length > 1 && (
                  <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                    {visibleMembers.map((member, idx) => {
                      const isActive = activeMember?.id === member.id
                      return (
                        <button
                          key={member.id}
                          type="button"
                          onClick={() => setActiveMemberId(member.id)}
                          aria-label={`${member.name} — ${member.role}`}
                          className={`h-20 w-16 shrink-0 cursor-pointer overflow-hidden rounded-xl transition-all duration-300 ${
                            isActive
                              ? "scale-100 ring-2 ring-[#00D664]"
                              : "scale-[0.97] opacity-70 ring-1 ring-black/10 hover:opacity-100"
                          }`}
                        >
                          <MemberPortraitCard
                            member={member}
                            index={pageStart + idx}
                            isActive={isActive}
                          />
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Responsive Active Member Caption + 5-Card Batch Paging Below Gallery (No Social Media Links) */}
              {activeMember && (
                <div className="mt-7 grid grid-cols-1 gap-6 border-b border-black/[0.08] pb-8 md:min-h-[132px] md:grid-cols-12 md:items-start">
                  <motion.div
                    key={activeMember.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-1 gap-5 md:col-span-9 md:grid-cols-10 md:gap-8"
                  >
                    {/* Name, Role & Metadata */}
                    <div className="min-w-0 md:col-span-4">
                      <h3 className="break-words text-2xl font-semibold tracking-tight text-[#111315] sm:text-[28px]">
                        {activeMember.name}
                      </h3>
                      <p className="mt-1 break-words text-sm font-medium text-[#525860]">
                        {activeMember.role}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-[#525860]">
                        <span className="inline-flex items-center gap-1.5 font-semibold tracking-wider text-[#111315] uppercase">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: activeMember.accent }}
                          />
                          {activeMember.badgeLabel || activeMember.department}
                        </span>
                        <span className="text-[#868E96]">/</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3 shrink-0" />
                          {activeMember.location}
                        </span>
                        {activeMember.experienceLabel && (
                          <>
                            <span className="text-[#868E96]">·</span>
                            <span>{activeMember.experienceLabel}</span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Bio & Specialties */}
                    <div className="min-w-0 md:col-span-6">
                      <p className="break-words text-sm leading-relaxed text-[#525860]">
                        {activeMember.bio}
                      </p>
                      {activeMember.skills.length > 0 && (
                        <p className="mt-3 break-words font-mono text-[11px] font-medium text-[#111315]">
                          {activeMember.skills.join(" · ")}
                        </p>
                      )}
                    </div>
                  </motion.div>

                  {/* 5-Card Batch Switcher + Member Step Controls */}
                  {filteredMembers.length > 1 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 md:col-span-3 md:flex-col md:items-end md:justify-start md:pt-1">
                      <div className="flex items-center gap-2.5">
                        <span className="mr-1 font-mono text-xs text-[#525860]">
                          {String(activeMemberIndex + 1).padStart(2, "0")} /{" "}
                          {String(filteredMembers.length).padStart(2, "0")}
                        </span>
                        <button
                          type="button"
                          aria-label="Previous team member"
                          onClick={() => stepMember(-1)}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/10 text-[#111315] transition-colors hover:border-[#111315] hover:bg-[#111315] hover:text-white"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next team member"
                          onClick={() => stepMember(1)}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/10 text-[#111315] transition-colors hover:border-[#111315] hover:bg-[#111315] hover:text-[#00EA6A]"
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {pageCount > 1 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          {Array.from({ length: pageCount }, (_, p) => {
                            const startNum = String(p * MEMBERS_PER_PAGE + 1).padStart(2, "0")
                            const endNum = String(
                              Math.min((p + 1) * MEMBERS_PER_PAGE, filteredMembers.length)
                            ).padStart(2, "0")
                            const isCurrentPage = p === pageIndex
                            return (
                              <button
                                key={`batch-${p}`}
                                type="button"
                                onClick={() => goToPage(p)}
                                aria-label={`Show team members ${startNum} to ${endNum}`}
                                className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                                  isCurrentPage
                                    ? "bg-[#111315] text-[#00EA6A]"
                                    : "border border-black/10 text-[#525860] hover:border-black/25 hover:text-[#111315]"
                                }`}
                              >
                                {startNum}–{endNum}
                              </button>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </BlurFade>
          )}
        </div>
      </section>

      {/* 5. RADIANT AURA CLOSING CHAPTER CARD + STUDIO STRIP */}
      <section className="pb-20 md:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <BlurFade>
            <div
              className="surface-card relative overflow-hidden rounded-3xl bg-white px-6 py-20 text-center md:py-24"
              style={{
                backgroundImage:
                  "radial-gradient(85% 95% at 50% 108%, rgba(0, 214, 100, 0.24) 0%, rgba(37, 99, 235, 0.08) 46%, rgba(255, 255, 255, 1) 78%)",
              }}
            >
              <div className="relative z-10 mx-auto max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#525860] uppercase">
                  <span className="h-2 w-2 rounded-full bg-[#00D664]" />
                  <span>Your Next Chapter</span>
                </div>
                <h2 className="mt-4 text-4xl leading-[0.98] font-semibold tracking-[-0.045em] text-[#111315] sm:text-6xl">
                  Bring your curiosity.
                  <br />
                  Build with us.
                </h2>
                <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#525860] sm:text-base">
                  Enjoy solving tough problems, refining interfaces, and seeing your craft shipped
                  to real users around the world?
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href="#career"
                    className="inline-flex items-center gap-2 rounded-full bg-[#111315] px-6 py-3 text-xs font-semibold text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
                  >
                    <span>Explore Open Roles</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#00EA6A]" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#00D664] px-6 py-3 text-xs font-semibold text-[#111315] transition-transform duration-150 hover:scale-[1.03] hover:bg-[#00EA6A] active:scale-[0.97]"
                  >
                    <span>Start a Project</span>
                  </a>
                </div>
              </div>
            </div>
          </BlurFade>
        </div>
      </section>
    </div>
  )
}
