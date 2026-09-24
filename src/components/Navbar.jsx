import { useState } from 'react'
import useSound from '../useSound'

function Navbar({ onNavigate }) {
  const [isOpen, setIsOpen] = useState(false)
  const { hoverSound, selectSound } = useSound()

  const menuItems = [
    { label: 'Home', href: '#home', number: '01' },
    { label: 'About', href: '#about', number: '02' },
    { label: 'Skills', href: '#skills', number: '03' },
    { label: 'Experience', href: '#experience', number: '04' },
    { label: 'Projects', href: '#projects', number: '05' },
  ]

  const handleClick = (event, label, href) => {
    event.preventDefault()

    selectSound()
    setIsOpen(false)

    const target = document.querySelector(href)

    onNavigate?.(label)

    requestAnimationFrame(() => {
      target?.scrollIntoView({
        behavior: 'instant',
        block: 'start',
      })
    })
  }

  return (
    <nav className="fixed left-0 top-0 z-50 w-full bg-[#FFF000] text-[#161817] shadow-[0_5px_0_#161817]">
      {/* ORANGE TOP LINE */}
      <div className="absolute left-0 top-0 h-1 w-full bg-[#FE9F10]" />

      <div className="mx-auto flex h-[84px] max-w-[1400px] items-center justify-between px-6">

        {/* LOGO */}
        <a
          href="#home"
          onMouseEnter={hoverSound}
          onClick={(event) => handleClick(event, 'Home', '#home')}
          className="group relative flex items-center gap-3"
        >
          <img
            src="/images/logo.png"
            alt="Logo Arvian"
            className="h-11 w-auto object-contain"
          />

          <span className="text-2xl font-black uppercase tracking-[-0.04em]">
            Arvian
            <span className="text-[#FE9F10]">.</span>
          </span>

          <span className="absolute -bottom-2 left-0 h-1 w-0 bg-[#161817] transition-all duration-300 group-hover:w-full" />
        </a>

        {/* DESKTOP MENU */}
        <div className="hidden items-center gap-2 md:flex">
          {menuItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onMouseEnter={hoverSound}
              onClick={(event) =>
                handleClick(event, item.label, item.href)
              }
              className="group relative flex items-center gap-3 px-5 py-4 text-[11px] font-black uppercase tracking-[0.18em] transition-all duration-200 hover:-translate-y-1"
            >
              {/* HOVER CARD */}
              <span className="absolute inset-0 -z-10 scale-[0.82] bg-[#FFF100] opacity-0 shadow-[5px_5px_0_#161817] transition-all duration-200 ease-out group-hover:scale-100 group-hover:opacity-100" />

              {/* ORANGE DIAGONAL */}
              <span className="absolute -right-3 top-0 h-full w-4 -skew-x-[20deg] bg-[#FE9F10] opacity-0 transition-all duration-200 group-hover:right-0 group-hover:opacity-100" />

              {/* NUMBER */}
              <span className="relative z-10 text-[#161817]/40 transition-all duration-200 group-hover:-translate-x-1 group-hover:text-[#FE9F10]">
                {item.number}
              </span>

              {/* LABEL */}
              <span className="relative z-10 transition-all duration-200 group-hover:translate-x-1">
                {item.label}
              </span>

              {/* BOTTOM ACCENT */}
              <span className="absolute bottom-0 left-1/2 h-1 w-0 -translate-x-1/2 bg-[#161817] transition-all duration-200 group-hover:w-[calc(100%-0.75rem)]" />
            </a>
          ))}

          {/* CONTACT */}
          <a
            href="#contact"
            onMouseEnter={hoverSound}
            onClick={(event) =>
              handleClick(event, 'Contact', '#contact')
            }
            className="group relative ml-4 flex items-center gap-3 overflow-hidden bg-[#161817] px-7 py-4 text-[11px] font-black uppercase tracking-[0.18em] text-[#FFF000] shadow-[5px_5px_0_#FE9F10] transition-all duration-200 hover:-translate-y-1 hover:shadow-[7px_7px_0_#161817]"
          >
            <span className="relative z-10">
              Contact
            </span>

            <span className="relative z-10 transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>

            {/* ORANGE DIAGONAL */}
            <span className="absolute -right-3 top-0 h-full w-4 -skew-x-[20deg] bg-[#FE9F10] transition-all duration-300 group-hover:right-0" />
          </a>
        </div>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          onMouseEnter={hoverSound}
          onClick={() => {
            selectSound()
            setIsOpen(!isOpen)
          }}
          aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={isOpen}
          className="relative flex h-13 w-13 items-center justify-center bg-[#161817] text-[#FFF000] shadow-[5px_5px_0_#FE9F10] transition-all duration-200 hover:-translate-y-1 md:hidden"
        >
          <div className="flex w-6 flex-col gap-1.5">
            <span
              className={`block h-0.5 w-full bg-[#FFF000] transition-transform duration-300 ${
                isOpen ? 'translate-y-2 rotate-45' : ''
              }`}
            />

            <span
              className={`block h-0.5 w-full bg-[#FFF000] transition-opacity duration-200 ${
                isOpen ? 'opacity-0' : ''
              }`}
            />

            <span
              className={`block h-0.5 w-full bg-[#FFF000] transition-transform duration-300 ${
                isOpen ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </div>
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`overflow-hidden border-t-4 border-[#161817] bg-[#FFF000] transition-all duration-300 md:hidden ${
          isOpen ? 'max-h-[500px]' : 'max-h-0'
        }`}
      >
        <div className="px-6 py-4">
          {menuItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onMouseEnter={hoverSound}
              onClick={(event) =>
                handleClick(event, item.label, item.href)
              }
              className="group relative flex items-center justify-between overflow-hidden border-b-2 border-[#161817]/20 py-5 transition-all duration-200 hover:-translate-y-0.5 hover:px-3"
            >
              {/* MOBILE HOVER */}
              <span className="absolute inset-0 -z-10 scale-x-0 origin-left bg-[#FFF100] transition-transform duration-200 group-hover:scale-x-100" />

              {/* ORANGE SLASH */}
              <span className="absolute right-2 top-0 h-full w-3 -skew-x-[20deg] bg-[#FE9F10] opacity-0 transition-all duration-200 group-hover:opacity-100" />

              <div className="relative z-10 flex items-center gap-5">
                <span className="text-[11px] font-black text-[#FE9F10]">
                  {item.number}
                </span>

                <span className="text-sm font-black uppercase tracking-[0.15em]">
                  {item.label}
                </span>
              </div>

              <span className="relative z-10 text-lg font-black transition-transform duration-200 group-hover:translate-x-1">
                ↗
              </span>
            </a>
          ))}

          {/* MOBILE CONTACT */}
          <a
            href="#contact"
            onMouseEnter={hoverSound}
            onClick={(event) =>
              handleClick(event, 'Contact', '#contact')
            }
            className="group relative mt-5 flex items-center justify-between overflow-hidden bg-[#161817] px-5 py-5 text-xs font-black uppercase tracking-[0.15em] text-[#FFF000] shadow-[5px_5px_0_#FE9F10] transition-all duration-200 hover:-translate-y-1"
          >
            <span className="relative z-10">
              Contact Me
            </span>

            <span className="relative z-10 transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>

            <span className="absolute -right-3 top-0 h-full w-4 -skew-x-[20deg] bg-[#FE9F10] transition-all duration-300 group-hover:right-0" />
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar