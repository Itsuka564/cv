import { useEffect, useRef, useState } from 'react'
import useSound from '../useSound'

function About() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const { hoverSound } = useSound()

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

  const cards = [
    {
      number: '01',
      title: 'Information Systems',
      text: 'Mempelajari bagaimana teknologi digunakan untuk mendukung proses bisnis dan pengelolaan informasi.',
    },
    {
      number: '02',
      title: 'Technology Development',
      text: 'Memiliki ketertarikan pada pengembangan aplikasi dan penerapan teknologi untuk menyelesaikan masalah.',
    },
    {
      number: '03',
      title: 'Data & Interface',
      text: 'Tertarik pada pengolahan data serta pembuatan antarmuka yang sederhana, fungsional, dan mudah digunakan.',
    },
  ]

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-[#161817] px-5 py-24 text-[#F0F0F0] sm:px-6 sm:py-28 lg:px-10 lg:py-32"
    >
      {/* Background decoration */}
      <div
        className={`pointer-events-none absolute -right-20 top-20 h-48 w-48 rotate-45 bg-[#FFE500] opacity-90 transition-all duration-1000 sm:-right-24 sm:top-24 sm:h-64 sm:w-64 ${
          isVisible ? 'translate-x-0 rotate-45 opacity-90' : 'translate-x-32 rotate-12 opacity-0'
        }`}
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div
          className={`mb-14 transition-all duration-700 sm:mb-16 lg:mb-20 ${
            isVisible
              ? 'translate-y-0 opacity-100'
              : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="mb-4 flex items-center gap-3 sm:mb-5">
            <span className="h-[3px] w-10 bg-[#FE9F10] sm:w-14" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#FFF000] sm:text-sm">
              02 / About
            </span>
          </div>

          <h2 className="text-[20vw] font-black uppercase leading-[0.72] tracking-[-0.07em] text-[#FFF000] sm:text-[15vw] lg:text-[10rem]">
            About<span className="text-[#F0F0F0]">.</span>
          </h2>

          <p className="mt-7 max-w-2xl border-l-4 border-[#FE9F10] pl-4 text-sm leading-7 text-[#F0F0F0]/80 sm:mt-8 sm:pl-5 sm:text-base sm:leading-8 lg:text-lg">
            Saya adalah mahasiswa Sistem Informasi yang memiliki ketertarikan
            pada teknologi informasi, pengembangan aplikasi, pengolahan data,
            dan desain antarmuka.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-5 sm:gap-6 lg:grid-cols-3">
          {cards.map((card, index) => (
           <article
  key={card.number}
  onMouseEnter={hoverSound}
  className={`group relative overflow-hidden border-2 border-[#F0F0F0]/20 bg-[#2D2D2D] p-6 transition-all duration-300 ease-out hover:-translate-y-3 hover:border-[#FFF000] hover:bg-[#FFF000] hover:text-[#161817] hover:shadow-[8px_8px_0_#FE9F10] active:translate-y-0 active:shadow-none sm:p-7 lg:p-8 ${
    isVisible
      ? 'translate-y-0 opacity-100'
      : 'translate-y-12 opacity-0'
  }`}
  style={{
    transitionDelay: isVisible
      ? `${200 + index * 150}ms`
      : '0ms',
  }}
>
  {/* Animated diagonal background */}
  <div className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rotate-45 bg-[#FE9F10] opacity-0 transition-all duration-500 ease-out group-hover:right-[-35px] group-hover:top-[-35px] group-hover:opacity-100" />

  {/* Card number */}
  <div className="relative z-10 mb-10 flex items-start justify-between sm:mb-12">
    <span className="text-5xl font-black leading-none text-[#FFF000] transition-all duration-300 ease-out group-hover:translate-x-2 group-hover:scale-110 group-hover:text-[#161817] sm:text-6xl">
      {card.number}
    </span>

    <span className="h-3 w-3 bg-[#FE9F10] transition-all duration-300 ease-out group-hover:rotate-90 group-hover:scale-150 group-hover:bg-[#161817]" />
  </div>

  {/* Content */}
  <div className="relative z-10">
    <h3 className="max-w-xs text-2xl font-black uppercase leading-none tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
      {card.title}
    </h3>

    <p className="mt-5 text-sm leading-7 text-[#F0F0F0]/70 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#161817]/80 sm:text-base sm:leading-7">
      {card.text}
    </p>
  </div>

  {/* Animated bottom line */}
  <div className="relative z-10 mt-8 h-[4px] w-10 bg-[#FE9F10] transition-all duration-500 ease-out group-hover:w-full group-hover:bg-[#161817]" />

  {/* Hover corner marker */}
  <div className="absolute bottom-0 right-0 h-0 w-0 border-b-[35px] border-l-[35px] border-b-[#161817] border-l-transparent opacity-0 transition-all duration-300 group-hover:h-[35px] group-hover:w-[35px] group-hover:opacity-100" />
</article>
          ))}
        </div>

        {/* Bottom statement */}
        <div
          className={`mt-16 flex flex-col gap-5 border-t-2 border-[#F0F0F0]/20 pt-7 transition-all duration-700 sm:mt-20 sm:flex-row sm:items-center sm:justify-between sm:pt-8 ${
            isVisible
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
          }`}
          style={{
            transitionDelay: isVisible ? '750ms' : '0ms',
          }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F0F0F0]/60 sm:text-sm sm:tracking-[0.25em]">
            Learning • Building • Exploring
          </p>

          <div className="flex items-center gap-3">
            <span className="h-2 w-2 bg-[#22C55E]" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F0F0F0]">
              Always Learning
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About