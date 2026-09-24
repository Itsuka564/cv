import { useEffect, useRef, useState } from 'react'
import useSound from '../useSound'

function Experience() {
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

  const experiences = [
    {
      number: '01',
      title: 'Proyek Akademik Sistem Informasi',
      description:
        'Mengerjakan berbagai proyek akademik yang berkaitan dengan analisis sistem, perancangan solusi, dan penerapan konsep Sistem Informasi.',
    },
    {
      number: '02',
      title: 'Pengolahan & Analisis Data',
      description:
        'Mengolah data untuk menghasilkan informasi yang lebih terstruktur serta melakukan analisis sebagai bagian dari kebutuhan akademik.',
    },
    {
      number: '03',
      title: 'Proyek Individu & Kelompok',
      description:
        'Terlibat dalam proyek individu maupun kelompok dengan fokus pada pembagian tugas, penyelesaian masalah, dan pengembangan hasil kerja.',
    },
    {
      number: '04',
      title: 'Penerapan Metode Analisis',
      description:
        'Menerapkan berbagai metode analisis dalam menyelesaikan studi kasus dan memahami kebutuhan sistem secara lebih terstruktur.',
    },
  ]

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative overflow-hidden bg-[#2D2D2D] px-5 py-24 text-[#F0F0F0] sm:px-6 sm:py-28 lg:px-10 lg:py-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-28 top-1/3 h-72 w-72 rotate-45 border-[35px] border-[#FFF000]/10 sm:-right-36 sm:h-96 sm:w-96 sm:border-[50px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div
          className={`mb-14 transition-all duration-700 sm:mb-16 lg:mb-20 ${
            isVisible
              ? 'translate-x-0 opacity-100'
              : '-translate-x-12 opacity-0'
          }`}
        >
          <div className="mb-4 flex items-center gap-3 sm:mb-5">
            <span className="h-[3px] w-10 bg-[#FE9F10] sm:w-14" />

            <span className="text-xs font-black uppercase tracking-[0.3em] text-[#FFF000] sm:text-sm">
              04 / Journey
            </span>
          </div>

          <h2 className="text-[20vw] font-black uppercase leading-[0.72] tracking-[-0.07em] text-[#FFF000] sm:text-[15vw] lg:text-[10rem]">
            Journey<span className="text-[#F0F0F0]">.</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Main timeline */}
          <div className="absolute bottom-0 left-[11px] top-0 w-[2px] bg-[#F0F0F0]/20 sm:left-[15px]" />

          <div
            className={`absolute left-[11px] top-0 w-[2px] bg-[#FFF000] transition-all duration-[1600ms] ease-out sm:left-[15px] ${
              isVisible ? 'h-full' : 'h-0'
            }`}
          />

          <div className="space-y-8 sm:space-y-10 lg:space-y-12">
            {experiences.map((experience, index) => (
              <article
                key={experience.number}
                onMouseEnter={hoverSound}
                className={`group relative pl-10 transition-all duration-700 sm:pl-14 ${
                  isVisible
                    ? 'translate-x-0 opacity-100'
                    : 'translate-x-10 opacity-0'
                }`}
                style={{
                  transitionDelay: isVisible
                    ? `${250 + index * 180}ms`
                    : '0ms',
                }}
              >
                {/* Timeline node */}
                <div className="absolute left-0 top-5 z-10 flex h-6 w-6 items-center justify-center border-2 border-[#FFF000] bg-[#2D2D2D] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#FE9F10] group-hover:bg-[#FFF000] sm:h-8 sm:w-8">
                  <div className="h-1.5 w-1.5 bg-[#FFF000] transition-all duration-300 group-hover:scale-150 group-hover:bg-[#161817]" />
                </div>

                {/* Content */}
                <div className="relative overflow-hidden border-l-2 border-[#F0F0F0]/20 bg-[#161817] p-5 transition-all duration-300 group-hover:border-[#FFF000] group-hover:bg-[#FFF000] group-hover:text-[#161817] sm:p-7 lg:p-8">
                  {/* Top progress line */}
                  <div className="absolute left-0 top-0 h-[3px] w-0 bg-[#FE9F10] transition-all duration-500 group-hover:w-full" />

                  {/* Number */}
                  <div className="mb-6 flex items-center justify-between sm:mb-7">
                    <span className="text-3xl font-black leading-none text-[#FFF000] transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#161817] sm:text-4xl">
                      {experience.number}
                    </span>

                    <span className="text-[9px] font-black uppercase tracking-[0.25em] text-[#F0F0F0]/40 transition-colors duration-300 group-hover:text-[#161817]/50">
                      Experience
                    </span>
                  </div>

                  <h3 className="max-w-3xl text-xl font-black uppercase leading-[0.95] tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl lg:text-3xl">
                    {experience.title}
                  </h3>

                  <p className="mt-4 max-w-3xl text-sm leading-7 text-[#F0F0F0]/60 transition-colors duration-300 group-hover:text-[#161817]/75 sm:mt-5 sm:text-base sm:leading-8">
                    {experience.description}
                  </p>

                  {/* Bottom marker */}
                  <div className="mt-6 flex items-center gap-3 sm:mt-7">
                    <div className="h-[2px] w-8 bg-[#FE9F10] transition-all duration-500 group-hover:w-16 group-hover:bg-[#161817]" />

                    <span className="text-[9px] font-black uppercase tracking-[0.25em] opacity-40">
                      2026
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom statement */}
        <div
          className={`mt-14 border-t-2 border-[#F0F0F0]/20 pt-6 transition-all duration-700 sm:mt-16 sm:pt-7 ${
            isVisible
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
          }`}
          style={{
            transitionDelay: isVisible ? '1000ms' : '0ms',
          }}
        >
          <p className="max-w-2xl text-xs font-bold uppercase tracking-[0.18em] text-[#F0F0F0]/50 sm:text-sm sm:tracking-[0.25em]">
            Every project is another step forward.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Experience