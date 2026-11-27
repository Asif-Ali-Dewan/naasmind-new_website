import { ArrowUpRight } from "lucide-react"

export function Navbar() {
  return (
    <header className="sticky top-4 z-40 mx-auto max-w-6xl px-4">
      <div className="surface-card flex h-16 items-center justify-between rounded-full bg-white/90 px-4 pl-5 backdrop-blur-md">
        <a href="#" className="group flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111315] transition-transform duration-200 group-hover:scale-105">
            <span className="h-2.5 w-2.5 rounded-full bg-[#00EA6A]" />
          </span>
          <span className="text-base font-semibold tracking-tight text-[#111315]">
            naasmind
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-[#525860] md:flex">
          <a href="#" className="transition-colors hover:text-[#111315]">
            Home
          </a>
          <a href="#flagship" className="transition-colors hover:text-[#111315]">
            Works
          </a>
          <a href="#projects" className="transition-colors hover:text-[#111315]">
            Products
          </a>
          <a href="#bento" className="transition-colors hover:text-[#111315]">
            Capabilities
          </a>
          <a href="#contact" className="transition-colors hover:text-[#111315]">
            Contact
          </a>
        </nav>

        <a
          href="#contact"
          data-cursor="Say Hi"
          className="group inline-flex h-10 items-center gap-2 rounded-full bg-[#00D664] pl-5 pr-4 text-xs font-semibold text-[#111315] transition-transform duration-150 hover:bg-[#00EA6A] active:scale-[0.96]"
        >
          <span>Hire us</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </header>
  )
}
