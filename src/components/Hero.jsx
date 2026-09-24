import { useEffect, useState } from 'react'
import useSound from '../useSound'

function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const { hoverSound, selectSound } = useSound()

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 100)

    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#FFF000] px-5 py-28 text-[#161817] sm:px-6"
    >
      {/* BACKGROUND NAME */}
      <div
        className={`pointer-events-none absolute left-[-5%] top-[42%] -translate-y-1/2 select-none text-[28vw] font-black uppercase leading-none tracking-[-0.08em] text-[#161817]/[0.06] transition-all duration-[1200ms] ease-out sm:text-[18vw] ${
          isVisible
            ? 'translate-x-0 opacity-100'
            : '-translate-x-16 opacity-0'
        }`}
      >
        ARVIAN
      </div>

      {/* DARK DIAGONAL */}
      <div className="pointer-events-none absolute -right-[48%] -top-[5%] h-[75%] w-[65%] -skew-x-[18deg] bg-[#161817] sm:-right-[25%] sm:-top-[10%] sm:h-[100%] sm:w-[45%] lg:-right-[18%] lg:-top-[15%] lg:h-[125%] lg:w-[42%]" />

      {/* ORANGE LINE */}
      <div
        className={`pointer-events-none absolute right-[13%] top-0 h-[28%] w-3 -skew-x-[18deg] bg-[#FE9F10] transition-all duration-[1000ms] ease-out sm:right-[27%] sm:h-[45%] sm:w-5 ${
          isVisible
            ? 'translate-y-0 opacity-100'
            : '-translate-y-full opacity-0'
        }`}
      />

      {/* CYAN DECORATION */}
      <div
        className={`pointer-events-none absolute bottom-0 right-[8%] h-[18%] w-2 -skew-x-[18deg] bg-[#00DEFF] transition-all duration-[1200ms] ease-out sm:right-[18%] sm:h-[30%] sm:w-3 ${
          isVisible
            ? 'translate-y-0 opacity-100'
            : 'translate-y-full opacity-0'
        }`}
      />

      {/* HORIZONTAL LINE */}
      <div
        className={`pointer-events-none absolute left-0 top-[30%] h-px w-full bg-[#161817]/20 transition-all duration-[1200ms] ease-out sm:top-[32%] ${
          isVisible
            ? 'scale-x-100 opacity-100'
            : 'scale-x-0 opacity-0'
        }`}
        style={{ transformOrigin: 'left' }}
      />

      {/* DESKTOP INFO */}
      <div
        className={`absolute left-6 top-32 hidden transition-all duration-700 ease-out lg:block ${
          isVisible
            ? 'translate-x-0 opacity-100'
            : '-translate-x-8 opacity-0'
        }`}
        style={{ transitionDelay: '250ms' }}
      >
        <div className="flex items-start gap-3">
          <div className="h-20 w-1 bg-[#161817]" />

          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em]">
              01
            </p>

            <p className="mt-2 text-[10px] font-bold uppercase leading-5 text-[#161817]/50">
              Information
              <br />
              System
              <br />
              Student
            </p>
          </div>
        </div>
      </div>

      {/* DESKTOP RIGHT LABEL */}
      <div
        className={`absolute bottom-16 right-5 z-20 hidden rotate-90 text-[10px] font-black uppercase tracking-[0.35em] text-[#FFF000] transition-all duration-700 lg:block ${
          isVisible
            ? 'translate-x-0 opacity-100'
            : 'translate-x-8 opacity-0'
        }`}
        style={{ transitionDelay: '700ms' }}
      >
        Portfolio / 2026
      </div>

      {/* BOTTOM LABEL */}
      <div
        className={`absolute bottom-6 left-5 hidden text-[9px] font-black uppercase tracking-[0.25em] text-[#161817]/50 transition-all duration-700 sm:left-6 sm:block sm:text-[10px] sm:tracking-[0.3em] ${
          isVisible
            ? 'translate-y-0 opacity-100'
            : 'translate-y-5 opacity-0'
        }`}
        style={{ transitionDelay: '800ms' }}
      >
        Technology / Data / Interface
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-7rem)] w-full max-w-[1400px] flex-col justify-center gap-16 lg:grid lg:grid-cols-[1fr_420px] lg:items-center lg:gap-12">

        {/* TEXT */}
        <div className="relative pt-6 sm:pt-0">

          {/* WELCOME */}
          <p
            className={`mb-5 text-[10px] font-black uppercase tracking-[0.25em] transition-all duration-700 ease-out sm:text-xs sm:tracking-[0.35em] ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-5 opacity-0'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            Welcome to my portfolio
          </p>

          {/* NAME */}
          <h1
            className={`text-[18vw] font-black uppercase leading-[0.78] tracking-[-0.07em] transition-all duration-[1000ms] ease-out sm:text-8xl md:text-9xl lg:text-[9rem] xl:text-[10rem] ${
              isVisible
                ? 'translate-x-0 opacity-100'
                : '-translate-x-12 opacity-0'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            Arvian
            <br />
            Poetra
            <br />

            <span className="relative inline-block text-[#F0F0F0] [text-shadow:5px_5px_0_#161817] sm:[text-shadow:7px_7px_0_#161817]">
              Sadewa
            </span>
          </h1>

          {/* DESCRIPTION */}
          <div
            className={`mt-8 max-w-xl border-l-4 border-[#161817] pl-4 transition-all duration-700 ease-out sm:mt-10 sm:pl-5 ${
              isVisible
                ? 'translate-x-0 opacity-100'
                : '-translate-x-6 opacity-0'
            }`}
            style={{ transitionDelay: '550ms' }}
          >
            <p className="text-sm font-medium leading-6 text-[#161817]/70 sm:text-base sm:leading-7">
              Mahasiswa Sistem Informasi yang memiliki ketertarikan pada
              teknologi informasi, pengembangan aplikasi, pengolahan data,
              dan desain antarmuka.
            </p>
          </div>

          {/* BUTTONS */}
          <div
            className={`mt-7 flex flex-wrap gap-3 transition-all duration-700 ease-out sm:mt-8 sm:gap-4 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-6 opacity-0'
            }`}
            style={{ transitionDelay: '700ms' }}
          >
            <a
              href="#projects"
              onMouseEnter={hoverSound}
              onClick={selectSound}
              className="group relative overflow-hidden bg-[#161817] px-5 py-3.5 text-[10px] font-black uppercase text-[#FFF000] transition-all duration-300 hover:-translate-y-1 hover:shadow-[4px_4px_0_#FE9F10] sm:px-7 sm:py-4 sm:text-xs"
            >
              <span className="relative z-10 transition-colors duration-300 group-hover:text-[#161817]">
                View Projects →
              </span>

              <span className="absolute inset-0 -translate-x-full bg-[#FE9F10] transition-transform duration-300 group-hover:translate-x-0" />
            </a>

            <a
              href="#contact"
              onMouseEnter={hoverSound}
              onClick={selectSound}
              className="border-2 border-[#161817] px-5 py-3.5 text-[10px] font-black uppercase transition-all duration-300 hover:-translate-y-1 hover:bg-[#161817] hover:text-[#FFF000] hover:shadow-[4px_4px_0_#FE9F10] sm:px-7 sm:py-4 sm:text-xs"
            >
              Contact
            </a>
          </div>
        </div>

        {/* PHOTO */}
        <div
          className={`relative z-20 mx-auto w-[78%] max-w-[310px] transition-all duration-[1100ms] ease-out sm:w-full sm:max-w-[360px] ${
            isVisible
              ? 'translate-x-0 rotate-[-4deg] opacity-100'
              : 'translate-x-16 rotate-[4deg] opacity-0'
          }`}
          style={{ transitionDelay: '450ms' }}
        >
          <div className="absolute -inset-4 -rotate-6 border-[8px] border-[#FFE500] sm:-inset-6 sm:border-[12px]" />

          <div className="absolute -inset-3 rotate-3 bg-[#FE9F10] sm:-inset-4" />

          <div className="absolute -inset-2 -rotate-1 bg-[#F0F0F0]" />

          <div className="relative rotate-[-4deg] overflow-hidden border-4 border-[#161817] bg-[#161817] sm:border-[6px]">
            <img
              src="https://itsuka564.github.io/LandPageCVPian/Pian.jpg"
              alt="Foto Arvian Poetra Sadewa"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          {/* NUMBER */}
          <div className="absolute -bottom-7 -left-7 flex h-16 w-16 items-center justify-center bg-[#161817] text-2xl font-black text-[#FFF000] shadow-[4px_4px_0_#FE9F10] sm:-bottom-10 sm:-left-10 sm:h-24 sm:w-24 sm:text-4xl">
            01
          </div>

          {/* LABEL */}
          <div className="absolute -right-5 bottom-3 bg-[#00DEFF] px-3 py-2 text-[9px] font-black uppercase tracking-wider text-[#161817] shadow-[4px_4px_0_#161817] sm:-right-8 sm:bottom-5 sm:px-4 sm:py-3 sm:text-xs">
            Arvian / IS
          </div>
        </div>
      </div>

      {/* SCROLL */}
      <div
        className={`absolute bottom-8 right-8 hidden items-center gap-3 transition-all duration-700 lg:flex ${
          isVisible
            ? 'translate-y-0 opacity-100'
            : 'translate-y-5 opacity-0'
        }`}
        style={{ transitionDelay: '900ms' }}
      >
        <span className="text-[9px] font-black uppercase tracking-[0.3em]">
          Scroll
        </span>

        <span className="h-10 w-px bg-[#161817]" />
      </div>
    </section>
  )
}

export default Hero