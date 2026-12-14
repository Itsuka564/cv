import { ArrowUp } from 'lucide-react'
import useSound from '../useSound'
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData'

function Footer() {
  const { hoverSound, selectSound } = useSound()

  return (
    <footer className="relative overflow-hidden border-t-4 border-[#151515] bg-[#151515] px-5 pb-10 pt-14 text-[#F5F3EB] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 border-b border-[#F5F3EB]/15 pb-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="mb-2 text-[10px] font-black uppercase tracking-[0.28em] text-[#FFE500]">
              Arvian Poetra Sadewa // Portfolio
            </p>
            <h2 className="text-4xl font-black uppercase leading-none tracking-[-0.04em] sm:text-6xl">
              {PERSONAL_INFO.firstName}{' '}
              <span className="text-[#FFE500]">{PERSONAL_INFO.lastName}.</span>
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <p className="max-w-md border-l-4 border-[#FFE500] pl-4 text-sm font-medium leading-relaxed text-[#F5F3EB]/75">
              {PERSONAL_INFO.tagline}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 py-8 sm:flex-row sm:items-center">
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onMouseEnter={hoverSound}
                onClick={selectSound}
                className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-[#F5F3EB]/80 transition-colors hover:text-[#FFE500]"
              >
                <span className="text-[#FFE500]">{item.number}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <a
            href="#home"
            onMouseEnter={hoverSound}
            onClick={selectSound}
            className="inline-flex w-fit items-center gap-2.5 border-2 border-[#FFE500] bg-[#FFE500] px-5 py-2.5 text-xs font-black uppercase tracking-[0.18em] text-[#151515] shadow-[4px_4px_0_#F04438] transition-transform hover:-translate-y-0.5 hover:bg-[#F5F3EB]"
          >
            <span>Top</span>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="flex flex-col gap-2 border-t border-[#F5F3EB]/15 pt-6 text-[10px] font-black uppercase tracking-[0.2em] text-[#F5F3EB]/55 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {PERSONAL_INFO.fullName}</span>
          <span>Built with React, Vite &amp; Framer Motion</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
