import { useEffect, useRef, useState } from 'react'
import useSound from '../useSound'

function Projects() {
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
      { threshold: 0.12 },
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  const projects = [
    {
      number: '01',
      title: 'Batikan',
      subtitle: 'Landing Page Batik Pekalongan',
      description:
        'Landing page bertema batik yang menggabungkan identitas visual lokal dengan tampilan website modern dan informatif.',
      image: '/images/batikan.jpg',
      link: 'https://batikan10.netlify.app/',
      linkLabel: 'View Project',
      tags: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      number: '02',
      title: 'Fotokopiqu',
      subtitle: 'Website Pengelolaan Fotocopy',
      description:
        'Website pengelolaan layanan fotocopy dengan interface sederhana untuk membantu proses pengelolaan data dan layanan.',
      image: '/images/fotokopiqu.jpg',
      link: 'https://github.com/Itsuka564/fcku',
      linkLabel: 'View on GitHub',
      tags: ['HTML', 'PHP'],
    },
  ]

  const handleProjectClick = (link) => {
    selectSound()
    window.open(link, '_blank', 'noopener,noreferrer')
  }

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative overflow-hidden bg-[#FFF000] px-5 py-24 text-[#161817] sm:px-6 sm:py-28 lg:px-10 lg:py-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rotate-45 bg-[#161817] sm:-left-32 sm:h-96 sm:w-96" />

      <div className="pointer-events-none absolute right-[8%] top-[12%] h-20 w-[2px] bg-[#00DEFF] sm:right-[12%] sm:h-28 lg:right-[18%] lg:h-36" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div
          className={`relative z-10 mb-16 transition-all duration-700 sm:mb-20 lg:mb-24 ${
            isVisible
              ? 'translate-y-0 opacity-100'
              : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="mb-4 flex items-center gap-3 sm:mb-5">
            <span className="h-[3px] w-10 bg-[#FE9F10] sm:w-14" />

            <span className="text-xs font-black uppercase tracking-[0.3em] sm:text-sm">
              05 / Works
            </span>
          </div>

          <h2
  className="text-[20vw] font-black uppercase leading-[0.72] tracking-[-0.07em] text-[#161817] sm:text-[15vw] lg:text-[10rem]"
  style={{
    WebkitTextStroke: '2px #FFF000',
    paintOrder: 'stroke fill',
  }}
>
  My Works<span className="text-[#FE9F10]">.</span>
</h2>
        </div>

        {/* Projects */}
        <div className="relative z-10 space-y-16 sm:space-y-20 lg:space-y-28">
          {projects.map((project, index) => (
            <article
              key={project.number}
              className={`grid items-center gap-8 transition-all duration-700 sm:gap-10 lg:grid-cols-2 lg:gap-16 ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-16 opacity-0'
              }`}
              style={{
                transitionDelay: isVisible
                  ? `${200 + index * 220}ms`
                  : '0ms',
              }}
            >
              {/* Image */}
              <div
                className={`group relative overflow-hidden ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
                onMouseEnter={hoverSound}
              >
                {/* Orange frame */}
                <div className="absolute -bottom-2 -right-2 z-0 h-full w-full border-4 border-[#FE9F10] transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2" />

                <div className="relative z-10 aspect-[16/10] overflow-hidden border-2 border-[#161817] bg-[#2D2D2D]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                  />

                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-[#161817]/20 transition-opacity duration-500 group-hover:opacity-0" />

                  {/* Project number */}
                  <div className="absolute left-3 top-3 bg-[#161817] px-3 py-2 text-xs font-black text-[#FFF000] transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2 sm:left-5 sm:top-5 sm:px-4 sm:py-3">
                    {project.number}
                  </div>

                  {/* Scan accent */}
                  <div className="absolute bottom-0 left-0 h-[5px] w-0 bg-[#FFF000] transition-all duration-700 group-hover:w-full" />
                </div>
              </div>

              {/* Info */}
              <div
                className={`${
                  index % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                {/* Number / category */}
                <div className="mb-4 flex items-center gap-3 sm:mb-5">
                  <span className="text-xs font-black tracking-[0.2em] text-[#FE9F10]">
                    PROJECT {project.number}
                  </span>

                  <span className="h-[2px] w-8 bg-[#161817]" />
                </div>

                {/* FIX: explicit dark text so title stays visible */}
                <h3 className="text-4xl font-black uppercase leading-[0.85] tracking-[-0.06em] text-[#161817] sm:text-5xl lg:text-7xl">
                  {project.title}
                  <span className="text-[#FE9F10]">.</span>
                </h3>

                <p className="mt-4 text-xs font-black uppercase tracking-[0.15em] text-[#161817]/60 sm:text-sm">
                  {project.subtitle}
                </p>

                <p className="mt-5 max-w-xl text-sm leading-7 text-[#161817]/75 sm:mt-6 sm:text-base sm:leading-8">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="mt-6 flex flex-wrap gap-2 sm:mt-7">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#161817] bg-[#F0F0F0] px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.15em] transition-all duration-300 hover:bg-[#161817] hover:text-[#FFF000] sm:px-4 sm:py-2 sm:text-[10px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Button */}
                <button
                  type="button"
                  onClick={() => handleProjectClick(project.link)}
                  onMouseEnter={hoverSound}
                  className="group mt-7 inline-flex items-center gap-4 border-2 border-[#161817] bg-[#161817] px-5 py-3.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#FFF000] shadow-[5px_5px_0_#FE9F10] transition-all duration-300 hover:translate-x-1 hover:translate-y-1 hover:bg-[#FE9F10] hover:text-[#161817] hover:shadow-none active:translate-x-2 active:translate-y-2 active:shadow-none sm:mt-8 sm:px-6 sm:py-4"
                >
                  <span>{project.linkLabel}</span>

                  <span className="transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Selected works footer */}
        <div
          className={`relative z-10 mt-16 border-t-2 border-[#161817] pt-6 transition-all duration-700 sm:mt-20 sm:pt-8 ${
            isVisible
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
          }`}
          style={{
            transitionDelay: isVisible ? '850ms' : '0ms',
          }}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs font-black uppercase tracking-[0.2em]">
              Selected Works
            </span>

            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#161817]/50">
              02 Projects
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects