export interface ProjectItem {
  id: string
  index: string
  title: string
  projectType: string
  tagline: string
  accent: string
  surfaceTint: string
  previewType: "laundry" | "fintech" | "ev" | "fitness" | "logistics" | "travel"
  imageUrl?: string | null
  buyUrl?: string | null
  detailsUrl?: string | null
}

export const NAASMIND_PROJECTS: ProjectItem[] = [
  {
    id: "ultrawash",
    index: "01",
    title: "UltraWash",
    projectType: "iOS & Android Apps",
    tagline: "Multi-store laundry pickup, live order tracking & vendor suite.",
    accent: "#00D664",
    surfaceTint: "#ECFDF5",
    previewType: "laundry",
  },
  {
    id: "fintrust",
    index: "02",
    title: "FinTrust",
    projectType: "SaaS & Web",
    tagline: "Real-time treasury, multi-currency cards & instant payouts.",
    accent: "#2563EB",
    surfaceTint: "#EFF6FF",
    previewType: "fintech",
  },
  {
    id: "ev-charge",
    index: "03",
    title: "EV Charge",
    projectType: "iOS & Android Apps",
    tagline: "Live station availability, route planning & slot reservation.",
    accent: "#0891B2",
    surfaceTint: "#ECFEFF",
    previewType: "ev",
  },
  {
    id: "fithome",
    index: "04",
    title: "FitHome",
    projectType: "App",
    tagline: "Adaptive home workouts with 3D form guides & daily streaks.",
    accent: "#EA580C",
    surfaceTint: "#FFF7ED",
    previewType: "fitness",
  },
  {
    id: "bahonx",
    index: "05",
    title: "BahonX",
    projectType: "SaaS",
    tagline: "Automated dispatch, rider routing & instant proof of delivery.",
    accent: "#059669",
    surfaceTint: "#F0FDF4",
    previewType: "logistics",
  },
  {
    id: "travelmate",
    index: "06",
    title: "TravelMate",
    projectType: "App",
    tagline: "Visual itinerary builder with one-tap stays and flight sync.",
    accent: "#0284C7",
    surfaceTint: "#F0F9FF",
    previewType: "travel",
  },
]

export const CAPABILITIES = [
  {
    title: "Mobile Apps",
    detail: "Flutter & Native iOS/Android",
    tag: "01",
  },
  {
    title: "UI/UX & Product",
    detail: "Human-centered interfaces",
    tag: "02",
  },
  {
    title: "Motion & 3D",
    detail: "Interactive 2D/3D storytelling",
    tag: "03",
  },
  {
    title: "Web & SaaS",
    detail: "React, Next.js & WordPress",
    tag: "04",
  },
]
