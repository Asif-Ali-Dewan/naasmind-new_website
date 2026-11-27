import { motion } from "motion/react"
import {
  Activity,
  ArrowUpRight,
  BatteryCharging,
  CheckCircle2,
  Compass,
  CreditCard,
  MapPin,
  Package,
  Sparkles,
  Zap,
} from "lucide-react"
import type { ProjectItem } from "@/data/projects"

interface ProjectPreviewArtProps {
  project: ProjectItem
  expanded?: boolean
}

export function ProjectPreviewArt({ project, expanded = false }: ProjectPreviewArtProps) {
  const { previewType, accent } = project

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-2xl border border-black/[0.06] p-4 select-none"
      style={{ backgroundColor: project.surfaceTint }}
    >
      {/* Subtle animated dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: `radial-gradient(${accent}33 1px, transparent 1px)`,
          backgroundSize: "16px 16px",
        }}
      />

      {previewType === "laundry" && (
        <div className="relative z-10 flex h-full flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#0B1215] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#00D664]" />
              Pickup in 12m
            </span>
            <span className="font-mono text-[11px] text-[#4A555E]">#UW-409</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {["Wash", "Dry", "Fold"].map((step, i) => (
              <motion.div
                key={step}
                initial={false}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="rounded-xl bg-white p-2.5 shadow-xs"
              >
                <div
                  className="mb-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor: i < 2 ? "#00D664" : "#E5E7EB",
                    width: i === 0 ? "100%" : i === 1 ? "72%" : "40%",
                  }}
                />
                <div className="text-[11px] font-medium text-[#0B1215]">{step}</div>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-xl bg-white/90 px-3 py-2 shadow-xs">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#00D664]" />
              <span className="text-xs font-medium text-[#0B1215]">18 items · Express</span>
            </div>
            <span className="font-mono text-xs font-semibold text-[#047857]">$24.00</span>
          </div>
        </div>
      )}

      {previewType === "fintech" && (
        <div className="relative z-10 flex h-full flex-col justify-between gap-3">
          <div className="flex items-center justify-between rounded-xl bg-white p-3 shadow-xs">
            <div>
              <div className="text-[11px] text-[#748089]">Available Balance</div>
              <div className="font-mono text-lg font-semibold text-[#0B1215] tabular-nums">
                $148,920.00
              </div>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
              <CreditCard className="h-4 w-4" />
            </div>
          </div>

          <div className="flex items-end gap-1.5 rounded-xl bg-white/90 p-3 shadow-xs">
            {[42, 68, 54, 88, 64, 96, 78].map((h, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-t-md"
                style={{
                  height: expanded ? `${h * 0.65}px` : `${h * 0.45}px`,
                  backgroundColor: i === 5 ? "#2563EB" : "#DBEAFE",
                }}
                whileHover={{ scaleY: 1.12 }}
                transition={{ duration: 0.2 }}
              />
            ))}
          </div>
        </div>
      )}

      {previewType === "ev" && (
        <div className="relative z-10 flex h-full flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#0B1215] shadow-xs">
              <BatteryCharging className="h-3.5 w-3.5 text-[#0891B2]" />
              Fast Charge 150kW
            </span>
            <span className="font-mono text-[11px] text-[#0891B2]">4/6 Free</span>
          </div>

          <div className="relative flex flex-1 items-center justify-center rounded-xl bg-white/90 p-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ECFEFF] text-[#0891B2]">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#0B1215]">Shibuya Hub #04</div>
                <div className="text-[11px] text-[#748089]">0.8 km · Ready now</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-medium text-[#4A555E]">
            <span>Est. 18 min to 80%</span>
            <span className="inline-flex items-center gap-0.5 text-[#0891B2]">
              Navigate <ArrowUpRight className="h-3 w-3" />
            </span>
          </div>
        </div>
      )}

      {previewType === "fitness" && (
        <div className="relative z-10 flex h-full flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#0B1215] shadow-xs">
              <Activity className="h-3.5 w-3.5 text-[#EA580C]" />
              Core Mobility
            </span>
            <span className="font-mono text-[11px] font-semibold text-[#EA580C]">14d Streak</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-white p-2.5 shadow-xs">
              <div className="text-[10px] text-[#748089]">Active Burn</div>
              <div className="font-mono text-base font-semibold text-[#0B1215]">420 kcal</div>
            </div>
            <div className="rounded-xl bg-white p-2.5 shadow-xs">
              <div className="text-[10px] text-[#748089]">Form Score</div>
              <div className="font-mono text-base font-semibold text-[#EA580C]">96%</div>
            </div>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-white">
            <motion.div
              className="h-full rounded-full bg-[#EA580C]"
              initial={{ width: "35%" }}
              whileInView={{ width: "78%" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      )}

      {previewType === "logistics" && (
        <div className="relative z-10 flex h-full flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#0B1215] shadow-xs">
              <Package className="h-3.5 w-3.5 text-[#059669]" />
              In Transit
            </span>
            <span className="font-mono text-[11px] text-[#748089]">ETA 14:20</span>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-white p-3 shadow-xs">
            <div className="h-2.5 w-2.5 rounded-full bg-[#059669]" />
            <div className="h-[2px] flex-1 bg-[#059669]/30" />
            <MapPin className="h-4 w-4 text-[#059669]" />
          </div>

          <div className="flex items-center justify-between rounded-xl bg-white/90 px-3 py-2 text-xs shadow-xs">
            <span className="font-medium text-[#0B1215]">Dhaka Hub → Mirpur 10</span>
            <span className="font-mono text-[11px] text-[#059669]">Live</span>
          </div>
        </div>
      )}

      {previewType === "travel" && (
        <div className="relative z-10 flex h-full flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#0B1215] shadow-xs">
              <Compass className="h-3.5 w-3.5 text-[#0284C7]" />
              Kyoto · 4 Days
            </span>
            <Sparkles className="h-3.5 w-3.5 text-[#0284C7]" />
          </div>

          <div className="space-y-2 rounded-xl bg-white p-3 shadow-xs">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#0B1215]">HND → KIX</span>
              <span className="font-mono text-[11px] text-[#0284C7]">Confirmed</span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#748089]">
              <span>Ryokan Check-in</span>
              <span>15:00 JST</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
