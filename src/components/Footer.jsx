import { useEffect, useRef, useState } from 'react'
import useSound from '../useSound'

function Footer() {
const sectionRef = useRef(null)
const [isVisible, setIsVisible] = useState(false)
const { hoverSound, selectSound } = useSound()

useEffect(() => {
const section = sectionRef.current

if (!section) return

const observer = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting) {
      setIsVisible(true)
      observer.disconnect()
    }
  },
  { threshold: 0.15 },
)

observer.observe(section)

return () => observer.disconnect()

}, [])

const handleNavigation = () => {
selectSound()
}

return ( <footer
   ref={sectionRef}
   className="relative overflow-hidden bg-[#FFF000] px-6 pb-8 pt-20 text-[#161817]"
 >
{/* BACKGROUND */}

  <div className="pointer-events-none absolute -right-[8%] top-0 h-[120%] w-[18%] -skew-x-[18deg] bg-[#161817]" />

  <div className="pointer-events-none absolute left-[15%] top-0 h-32 w-3 -skew-x-[18deg] bg-[#FE9F10]" />

  <div className="pointer-events-none absolute -left-10 bottom-[-10%] select-none text-[30vw] font-black leading-none tracking-[-0.1em] text-[#161817]/[0.04]">
    07
  </div>

  <div className="relative z-10 mx-auto max-w-[1400px]">
    {/* TOP */}

    <div
      className={`grid gap-12 border-b-2 border-[#161817]/20 pb-16 transition-all duration-700 ease-out lg:grid-cols-[1fr_0.7fr] ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-12 opacity-0'
      }`}
    >
      <div>
        <p className="mb-5 text-[10px] font-black uppercase tracking-[0.35em] text-[#161817]/50">
          Portfolio System
        </p>

        <h2 className="text-[18vw] font-black uppercase leading-[0.72] tracking-[-0.08em] sm:text-8xl md:text-9xl lg:text-[10rem]">
          Arvian
          <br />
          <span className="text-[#F0F0F0] [text-shadow:6px_6px_0_#161817]">
            Poetra.
          </span>
        </h2>
      </div>

      <div className="flex flex-col justify-end">
        <p className="max-w-md border-l-4 border-[#161817] pl-5 text-sm font-medium leading-7 text-[#161817]/60">
          Personal portfolio untuk menampilkan perjalanan belajar,
          project, teknologi, dan pengalaman dalam bidang Sistem Informasi.
        </p>
      </div>
    </div>

    {/* NAVIGATION */}

    <div
      className={`grid gap-10 py-12 transition-all duration-700 ease-out sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.7fr] ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-10 opacity-0'
      }`}
      style={{ transitionDelay: '200ms' }}
    >
      <div>
        <p className="mb-5 text-[9px] font-black uppercase tracking-[0.3em] text-[#161817]/40">
          Navigation
        </p>

        <div className="grid grid-cols-2 gap-x-8 gap-y-3">
          {[
            ['01', 'Home', '#home'],
            ['02', 'About', '#about'],
            ['03', 'Skills', '#skills'],
            ['04', 'Experience', '#experience'],
            ['05', 'Projects', '#projects'],
            ['06', 'Contact', '#contact'],
          ].map(([number, label, href]) => (
            <a
              key={href}
              href={href}
              onMouseEnter={hoverSound}
              onClick={handleNavigation}
              className="group flex items-center gap-3 py-1 text-xs font-black uppercase transition-transform duration-300 hover:translate-x-2"
            >
              <span className="text-[9px] text-[#FE9F10]">
                {number}
              </span>

              <span className="transition-colors group-hover:text-[#FE9F10]">
                {label}
              </span>
            </a>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-5 text-[9px] font-black uppercase tracking-[0.3em] text-[#161817]/40">
          System
        </p>

        <div className="border-2 border-[#161817] bg-[#F0F0F0] p-5">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-black uppercase tracking-[0.25em]">
              Status
            </span>

            <span className="flex items-center gap-2 text-[9px] font-black uppercase">
              <span className="h-2 w-2 animate-pulse bg-[#22C55E]" />
              Online
            </span>
          </div>

          <div className="mt-5 h-1 bg-[#161817]/10">
            <div className="h-full w-full bg-[#161817]" />
          </div>

          <div className="mt-4 flex justify-between text-[8px] font-black uppercase tracking-[0.2em] text-[#161817]/40">
            <span>System</span>
            <span>Ready</span>
          </div>
        </div>
      </div>

      <div className="relative z-20 lg:text-right">
        <p className="mb-5 text-[9px] font-black uppercase tracking-[0.3em] text-[#161817]/40">
          Back to
        </p>

        <a
          href="#home"
          onMouseEnter={hoverSound}
          onClick={handleNavigation}
          className="group inline-flex items-center gap-4 border-2 border-[#161817] bg-[#161817] px-6 py-4 text-xs font-black uppercase tracking-[0.2em] text-[#FFF000] transition-all duration-300 hover:-translate-y-1 hover:bg-[#00DEFF] hover:text-[#161817]"
        >
          Top
          <span className="transition-transform duration-300 group-hover:-translate-y-1">
            ↑
          </span>
        </a>
      </div>
    </div>

    {/* BOTTOM */}

    <div
      className={`flex flex-col gap-4 border-t border-[#161817]/20 pt-6 text-[9px] font-black uppercase tracking-[0.2em] transition-all duration-700 sm:flex-row sm:items-center sm:justify-between ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-6 opacity-0'
      }`}
      style={{ transitionDelay: '450ms' }}
    >
      <span>
        © 2026 Arvian Poetra Sadewa
      </span>

      <span className="text-[#161817]/40">
        Built with React
      </span>

      <span className="text-[#161817]/50">
        Portfolio / 07
      </span>
    </div>
  </div>
</footer>

)
}

export default Footer
