import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"

export function FooterSection() {
  return (
    <footer id="contact" className="bg-white mx-auto max-w-7xl px-6 pt-24 pb-16 lg:px-10">
      <BlurFade>
        <div className="relative overflow-hidden rounded-[32px] bg-[#00D664] p-10 md:p-16">
          <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#111315] px-4 py-1.5 text-xs font-semibold text-[#00EA6A]">
                Start a project
              </span>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#111315] md:text-6xl">
                Let&apos;s build what&apos;s next.
              </h2>
            </div>

            <a
              href="mailto:info@naasmind.com"
              data-cursor="Email Us"
              className="group inline-flex h-14 items-center gap-2.5 self-start rounded-full bg-[#111315] pl-7 pr-6 text-sm font-semibold text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.96]"
            >
              <Mail className="h-4 w-4 text-[#00EA6A]" />
              <span>info@naasmind.com</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="relative z-10 mt-12 grid grid-cols-1 gap-6 border-t border-black/15 pt-8 text-sm text-[#111315]/85 md:grid-cols-3">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#111315]" />
              <div>
                <div className="font-semibold text-[#111315]">Dhaka Studio</div>
                <div className="mt-0.5">1281 Begum Rokeya Avenue, Mirpur, Dhaka</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#111315]" />
              <div>
                <div className="font-semibold text-[#111315]">Japan Studio</div>
                <div className="mt-0.5">11-2-905 Hikonari Sanchomu, Misato-shi, Saitama</div>
              </div>
            </div>

            <div className="flex items-start gap-3 md:justify-end">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#111315]" />
              <div>
                <div className="font-semibold text-[#111315]">Direct Line</div>
                <div className="mt-0.5 font-mono font-medium">+880 1772 337656</div>
              </div>
            </div>
          </div>
        </div>
      </BlurFade>

      <div className="mt-10 flex flex-col items-center justify-between gap-4 text-xs text-[#525860] sm:flex-row">
        <span>© {new Date().getFullYear()} Naasmind Limited. Connecting Tech &amp; People.</span>
        <div className="flex items-center gap-6">
          <a href="#flagship" className="hover:text-[#111315]">
            Products
          </a>
          <a href="#projects" className="hover:text-[#111315]">
            Work
          </a>
          <a href="#bento" className="hover:text-[#111315]">
            Capabilities
          </a>
          <a
            href="https://www.naasmind.com/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#111315]"
          >
            naasmind.com
          </a>
        </div>
      </div>
    </footer>
  )
}
