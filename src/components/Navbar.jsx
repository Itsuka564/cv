import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import useSound from '../useSound'
import { NAV_ITEMS } from '../data/portfolioData'

function Navbar({ activeSection, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false)
  const { hoverSound, selectSound } = useSound()

  const handleClick = (event, item) => {
    event.preventDefault()
    selectSound()
    setIsOpen(false)
    onNavigate?.(item.label)

    const target = document.querySelector(item.href)
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 150)
    }
  }

  return (
    <nav
      aria-label="Primary Navigation"
      className="fixed left-0 top-0 z-50 w-full border-b-4 border-[#151515] bg-[#FFE500] text-[#151515]"
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-10">
        {/* Brand */}
        <a
          href="#home"
          onMouseEnter={hoverSound}
          onClick={(e) => handleClick(e, NAV_ITEMS[0])}
          className="group flex items-center gap-3"
        >
          <span className="flex h-10 w-10 items-center justify-center -skew-x-[12deg] border-2 border-[#151515] bg-[#151515] text-base font-black uppercase text-[#FFE500] shadow-[3px_3px_0_#F04438] transition-transform group-hover:-translate-y-0.5">
            <span className="skew-x-[12deg]">A</span>
          </span>
          <div className="leading-none">
            <span className="block text-2xl font-black uppercase tracking-[-0.03em]">
              Arvian<span className="text-[#F04438]">.</span>
            </span>
          </div>
        </a>

        {/* Desktop Game-Menu Navigation */}
        <div className="hidden items-center gap-1.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                onMouseEnter={hoverSound}
                onClick={(e) => handleClick(e, item)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex items-center gap-2 px-4 py-2.5 text-xs font-black uppercase tracking-[0.16em] transition-all duration-150 hover:-translate-y-0.5 ${
                  isActive
                    ? '-skew-x-[12deg] bg-[#151515] text-[#FFE500] shadow-[4px_4px_0_#00B8D9]'
                    : 'text-[#151515] hover:bg-[#F5F3EB]'
                }`}
              >
                <span
                  className={
                    isActive
                      ? 'skew-x-[12deg] text-[#F04438]'
                      : 'text-[#151515]/50'
                  }
                >
                  {item.number}
                </span>
                <span className={isActive ? 'skew-x-[12deg]' : ''}>{item.label}</span>
              </a>
            )
          })}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onMouseEnter={hoverSound}
          onClick={() => {
            selectSound()
            setIsOpen((prev) => !prev)
          }}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          className="flex h-11 w-11 items-center justify-center border-2 border-[#151515] bg-[#151515] text-[#FFE500] shadow-[3px_3px_0_#F04438] lg:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t-4 border-[#151515] bg-[#F5F3EB] lg:hidden"
          >
            <div className="space-y-2 px-5 py-5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onMouseEnter={hoverSound}
                    onClick={(e) => handleClick(e, item)}
                    className={`flex items-center justify-between border-2 border-[#151515] px-4 py-3 text-xs font-black uppercase tracking-[0.18em] ${
                      isActive
                        ? 'bg-[#151515] text-[#FFE500] shadow-[4px_4px_0_#00B8D9]'
                        : 'bg-[#FFFFFF] text-[#151515]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={isActive ? 'text-[#F04438]' : 'text-[#151515]/50'}>
                        {item.number}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
