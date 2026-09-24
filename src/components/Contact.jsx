import { useEffect, useRef, useState } from 'react'
import useSound from '../useSound'

function Contact() {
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

  const handleEmail = () => {
    selectSound()
    window.location.href = 'mailto:sadewavian5@gmail.com'
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative min-h-[85vh] overflow-hidden bg-[#161817] px-5 py-24 text-[#F0F0F0] sm:px-6 sm:py-28 lg:min-h-screen lg:px-10 lg:py-32"
    >
      {/* Yellow diagonal */}
      <div
        className={`pointer-events-none absolute -right-[35%] top-[8%] h-[70%] w-[65%] rotate-[18deg] bg-[#FFF000] transition-all duration-[1200ms] ease-out sm:-right-[25%] sm:top-[5%] sm:h-[80%] sm:w-[55%] lg:-right-[18%] lg:top-[-8%] lg:h-[115%] lg:w-[45%] ${
          isVisible
            ? 'translate-x-0 opacity-100'
            : 'translate-x-32 opacity-0'
        }`}
      />

      {/* Orange accent */}
      <div
        className={`absolute right-[14%] top-[18%] h-24 w-[3px] bg-[#FE9F10] transition-all duration-1000 delay-300 sm:right-[17%] sm:h-32 lg:right-[25%] lg:top-[20%] lg:h-[45%] ${
          isVisible ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'
        }`}
        style={{ transformOrigin: 'top' }}
      />

      {/* Cyan accent */}
      <div
        className={`absolute right-[8%] bottom-[18%] h-20 w-[2px] bg-[#00DEFF] transition-all duration-1000 delay-500 sm:right-[12%] sm:h-28 lg:right-[18%] lg:bottom-[18%] lg:h-[28%] ${
          isVisible ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'
        }`}
        style={{ transformOrigin: 'bottom' }}
      />

      <div className="relative mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-between lg:min-h-[75vh]">
        {/* Top label */}
        <div
          className={`transition-all duration-700 ${
            isVisible
              ? 'translate-y-0 opacity-100'
              : '-translate-y-8 opacity-0'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="h-[3px] w-10 bg-[#FE9F10] sm:w-14" />

            <span className="text-xs font-black uppercase tracking-[0.3em] text-[#FFF000] sm:text-sm">
              06 / Contact
            </span>
          </div>
        </div>

        {/* Main content */}
        <div className="relative z-10 my-14 grid gap-12 lg:grid-cols-[1fr_360px] lg:items-end lg:gap-20">
          {/* Left */}
          <div>
            <div
              className={`overflow-hidden transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <h2
                className={`text-[30vw] font-black uppercase leading-[0.65] tracking-[-0.09em] text-[#FFF000] transition-transform duration-1000 ease-out sm:text-[22vw] lg:text-[12rem] ${
                  isVisible ? 'translate-y-0' : 'translate-y-full'
                }`}
              >
                TALK<span className="text-[#F0F0F0]">.</span>
              </h2>
            </div>

            <div
              className={`mt-8 max-w-xl border-l-4 border-[#FE9F10] pl-4 transition-all duration-700 delay-500 sm:mt-10 sm:pl-6 ${
                isVisible
                  ? 'translate-x-0 opacity-100'
                  : '-translate-x-8 opacity-0'
              }`}
            >
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#F0F0F0]/50 sm:text-sm">
                Communication Terminal
              </p>

              <p className="mt-3 text-sm leading-7 text-[#F0F0F0]/75 sm:text-base sm:leading-8">
                Punya ide, project, atau sekadar ingin ngobrol soal teknologi?
                Silakan hubungi saya.
              </p>
            </div>

            <button
              type="button"
              onClick={handleEmail}
              onMouseEnter={hoverSound}
              className={`group mt-8 inline-flex items-center gap-4 border-2 border-[#FFF000] bg-[#FFF000] px-5 py-4 text-xs font-black uppercase tracking-[0.2em] text-[#161817] shadow-[5px_5px_0_#FE9F10] transition-all duration-300 hover:translate-x-1 hover:translate-y-1 hover:bg-[#FE9F10] hover:shadow-none active:translate-x-2 active:translate-y-2 sm:mt-10 sm:px-7 sm:py-5 ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-8 opacity-0'
              }`}
              style={{ transitionDelay: isVisible ? '700ms' : '0ms' }}
            >
              <span>Send Message</span>

              <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </button>
          </div>

          {/* Terminal panel */}
          <div
            className={`relative border-2 border-[#F0F0F0]/20 bg-[#2D2D2D] p-5 transition-all duration-700 delay-300 sm:p-7 lg:p-8 ${
              isVisible
                ? 'translate-x-0 opacity-100'
                : 'translate-x-12 opacity-0'
            }`}
          >
            {/* Terminal top bar */}
            <div className="mb-7 flex items-center justify-between border-b border-[#F0F0F0]/15 pb-4">
              <span className="text-[9px] font-black uppercase tracking-[0.25em] text-[#F0F0F0]/40">
                CONTACT.EXE
              </span>

              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 bg-[#22C55E] ${
                    isVisible ? 'animate-pulse' : ''
                  }`}
                />

                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#22C55E]">
                  Online
                </span>
              </div>
            </div>

            {/* Terminal info */}
            <div className="space-y-5">
              <div>
                <span className="block text-[9px] font-black uppercase tracking-[0.2em] text-[#F0F0F0]/35">
                  Status
                </span>

                <span className="mt-1 block text-sm font-black uppercase text-[#FFF000]">
                  Available
                </span>
              </div>

              <div>
                <span className="block text-[9px] font-black uppercase tracking-[0.2em] text-[#F0F0F0]/35">
                  Location
                </span>

                <span className="mt-1 block text-sm font-black uppercase">
                  Indonesia
                </span>
              </div>

              <div>
                <span className="block text-[9px] font-black uppercase tracking-[0.2em] text-[#F0F0F0]/35">
                  Connection
                </span>

                <span className="mt-1 block text-sm font-black uppercase">
                  Ready To Connect
                </span>
              </div>
            </div>

            {/* Terminal cursor */}
            <div className="mt-8 flex items-center gap-2 border-t border-[#F0F0F0]/15 pt-5">
              <span className="text-[#FE9F10]">&gt;</span>

              <span
                className={`h-4 w-2 bg-[#FFF000] ${
                  isVisible ? 'animate-pulse' : ''
                }`}
              />
            </div>
          </div>
        </div>

        {/* Email */}
        <div
          className={`relative z-10 border-t-2 border-[#F0F0F0]/20 pt-5 transition-all duration-700 delay-[900ms] sm:pt-6 ${
            isVisible
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
          }`}
        >
          <button
            type="button"
            onClick={handleEmail}
            onMouseEnter={hoverSound}
            className="break-all text-left text-xs font-bold tracking-[0.08em] text-[#F0F0F0]/60 transition-colors duration-300 hover:text-[#FFF000] sm:text-sm sm:tracking-[0.15em]"
          >
            sadewavian5@gmail.com
          </button>
        </div>
      </div>
    </section>
  )
}

export default Contact