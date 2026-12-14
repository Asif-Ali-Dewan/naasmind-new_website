export interface ProjectItem {
  id: string
  index: string
  title: string
  projectType: string
  tagline: string
  accent: string
  surfaceTint: string
  previewType: string
  imageUrl?: string | null
  detailsUrl?: string | null
}

export const NAASMIND_PROJECTS: ProjectItem[] = [
  {
    id: "UltraWash",
    index: "01",
    title: "UltraWash",
    projectType: "App , Website , Admin Panel",
    tagline: "Complete Multi-Store Laundry Booking Solution",
    accent: "#00D664",
    surfaceTint: "#ECFDF5",
    previewType: "UltraWash",
    imageUrl: "/images/works/ultrawash.jpg",
    detailsUrl:
      "https://codecanyon.net/item/ultrawash-complete-multistore-laundry-booking-solution-app-website-admin-panel-ondemand/62367572?s_rank=2",
  },
  {
    id: "EV Charging Station",
    index: "02",
    title: "EV Charging Station",
    projectType: "Flutter App",
    tagline: "EV Charging Station Finder App with Booking & Admin Panel",
    accent: "#2563EB",
    surfaceTint: "#EFF6FF",
    previewType: "EV Charging",
    imageUrl: "/images/works/ev-charging-station.jpg",
    detailsUrl:
      "https://codecanyon.net/item/ev-charging-station-finder-app-with-booking-admin-panel-flutter-ev-charging-system/62376317?s_rank=3",
  },
  {
    id: "MindBloom",
    index: "03",
    title: "MindBloom",
    projectType: "Flutter App",
    tagline: "Kids & Teens Mental Health App | Meditation, Mood Tracker, Self Care",
    accent: "#0891B2",
    surfaceTint: "#ECFEFF",
    previewType: "Mental Health App",
    imageUrl: "/images/works/mindbloom.png",
    detailsUrl:
      "https://codecanyon.net/item/mindbloom-flutter-app-with-firebase-backend/62000227?s_rank=4",
  },
  {
    id: "FitHome",
    index: "04",
    title: "FitHome",
    projectType: "Flutter App",
    tagline: "Workout Platform",
    accent: "#EA580C",
    surfaceTint: "#FFF7ED",
    previewType: "Workout Platform",
    imageUrl: "/images/works/fithome.png",
    detailsUrl:
      "https://codecanyon.net/item/fithome-workout-platform-with-flutter-app/63020324?s_rank=1",
  },
  {
    id: "Fintrack",
    index: "05",
    title: "Fintrack",
    projectType: "Mobile App, Firebase Backend",
    tagline: "Finance & Budget Tracker App",
    accent: "#059669",
    surfaceTint: "#F0FDF4",
    previewType: "Finance & Budget Tracker",
    imageUrl: "/images/works/fintrack.png",
    detailsUrl:
      "https://codecanyon.net/item/fintrack-finance-budget-tracker-app-with-firebase-backend/61798923?s_rank=5",
  },
  {
    id: "NPDF PDF",
    index: "06",
    title: "NPDF PDF",
    projectType: "Flutter App with Google Ads",
    tagline: "NPDF PDF Editor",
    accent: "#0284C7",
    surfaceTint: "#F0F9FF",
    previewType: "PDF Editor",
    imageUrl: "/images/works/npdf-pdf.jpg",
    detailsUrl:
      "https://codecanyon.net/item/npdf-pdf-editor-flutter-app-with-google-ads/60805782?s_rank=6",
  },
  {
    id: "Tasbeeh Go",
    index: "07",
    title: "Tasbeeh Go",
    projectType: "Flutter App",
    tagline: "Daily Dhikr Counter, All in One Place",
    accent: "#00D664",
    surfaceTint: "#ECFDF5",
    previewType: "Digital Tasbeeh",
    imageUrl: "/images/works/tasbeeh-go.jpg",
    detailsUrl:
      "https://codecanyon.net/item/tasbeeh-go-flutter-app/60922716?s_rank=7",
  },
  {
    id: "Volume Booster",
    index: "08",
    title: "Volume Booster",
    projectType: "Flutter App",
    tagline: "Boost your device volume",
    accent: "#00D664",
    surfaceTint: "#ECFDF5",
    previewType: "Volume Booster Application",
    imageUrl: "/images/works/volume-booster.jpg",
    detailsUrl:
      "https://codecanyon.net/item/volume-booster-flutter-application/60542888?s_rank=8",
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
