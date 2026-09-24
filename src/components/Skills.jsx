import { useEffect, useRef, useState } from 'react'
import useSound from '../useSound'

function Skills() {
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

  const skills = [
    {
      name: 'Python',
      category: 'Programming',
      icon: (
        <svg viewBox="0 0 128 128" className="h-full w-full">
          <path
            fill="#3776AB"
            d="M63.6 0C30.2 0 32.2 14.5 32.2 14.5l.04 15h32v4.5H19.4S0 31.8 0 65.5s16.9 32.5 16.9 32.5h10.1V82.9S26.4 66 43.1 66h31.8s17.8.3 17.8-17.2V17.9S95.4 0 63.6 0Zm-17.5 10c3.2 0 5.8 2.6 5.8 5.8s-2.6 5.8-5.8 5.8-5.8-2.6-5.8-5.8 2.6-5.8 5.8-5.8Z"
          />
          <path
            fill="#FFD43B"
            d="M64.4 128c33.4 0 31.4-14.5 31.4-14.5l-.04-15h-32V94h44.8S128 96.2 128 62.5 111.1 30 111.1 30H101v15.1S101.6 62 84.9 62H53.1S35.3 61.7 35.3 79.2v30.9S32.6 128 64.4 128Zm17.5-10c-3.2 0-5.8-2.6-5.8-5.8s2.6-5.8 5.8-5.8 5.8 2.6 5.8 5.8-2.6 5.8-5.8 5.8Z"
          />
        </svg>
      ),
    },
    {
      name: 'JavaScript',
      category: 'Programming',
      icon: (
        <div className="flex h-full w-full items-center justify-center bg-[#F7DF1E] text-[#161817]">
          <span className="text-[55%] font-black tracking-[-0.08em]">JS</span>
        </div>
      ),
    },
    {
      name: 'HTML',
      category: 'Frontend',
      icon: (
        <svg viewBox="0 0 128 128" className="h-full w-full">
          <path fill="#E44D26" d="M19 0h90l-8.2 115.7L64 128 27.2 115.7z" />
          <path fill="#F16529" d="M64 117.8V10h34.8l-6.6 93.4z" />
          <path
            fill="#EBEBEB"
            d="M64 52.4H45.7l-1.2-13.1H64V26.5H30.3l3.2 36H64zm0 30.8-15.7-4.2-1-11.1H33.1l2 22.3L64 98.1z"
          />
          <path
            fill="#FFF"
            d="M64 52.4v10.1h16.9l-1.6 17-15.3 4.2v14.4l28.9-8.1 3.2-37.6zM64 26.5v12.8h32.5l1.1-12.8z"
          />
        </svg>
      ),
    },
    {
      name: 'CSS',
      category: 'Frontend',
      icon: (
        <svg viewBox="0 0 128 128" className="h-full w-full">
          <path fill="#1572B6" d="M19 0h90l-8.2 115.7L64 128 27.2 115.7z" />
          <path fill="#33A9DC" d="M64 117.8V10h34.8l-6.6 93.4z" />
          <path
            fill="#EBEBEB"
            d="M64 52.4H45.7l-1.2-13.1H64V26.5H30.3l3.2 36H64zm0 30.8-15.7-4.2-1-11.1H33.1l2 22.3L64 98.1z"
          />
          <path
            fill="#FFF"
            d="M64 52.4v10.1h16.9l-1.6 17-15.3 4.2v14.4l28.9-8.1 3.2-37.6zM64 26.5v12.8h32.5l1.1-12.8z"
          />
        </svg>
      ),
    },
    {
      name: 'React',
      category: 'Frontend',
      icon: (
        <svg viewBox="0 0 128 128" className="h-full w-full">
          <circle cx="64" cy="64" r="10.7" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="6">
            <ellipse cx="64" cy="64" rx="54" ry="20" />
            <ellipse
              cx="64"
              cy="64"
              rx="54"
              ry="20"
              transform="rotate(60 64 64)"
            />
            <ellipse
              cx="64"
              cy="64"
              rx="54"
              ry="20"
              transform="rotate(120 64 64)"
            />
          </g>
        </svg>
      ),
    },
    {
      name: 'Figma',
      category: 'Design',
      icon: (
        <svg viewBox="0 0 128 128" className="h-full w-full">
          <path fill="#F24E1E" d="M44 4h20v40H44c-11 0-20-9-20-20S33 4 44 4Z" />
          <path fill="#FF7262" d="M44 44h20v40H44c-11 0-20-9-20-20s9-20 20-20Z" />
          <path fill="#A259FF" d="M44 84h20v20c0 11-9 20-20 20s-20-9-20-20 9-20 20-20Z" />
          <path fill="#1ABCFE" d="M64 4h20c11 0 20 9 20 20s-9 20-20 20H64Z" />
          <circle cx="84" cy="64" r="20" fill="#0ACF83" />
        </svg>
      ),
    },
    {
      name: 'Data',
      category: 'Analysis',
      icon: (
        <div className="flex h-full w-full items-center justify-center bg-[#FE9F10] text-[#161817]">
          <span className="text-[42%] font-black uppercase tracking-[-0.05em]">
            DATA
          </span>
        </div>
      ),
    },
    {
      name: 'Tools',
      category: 'Development',
      icon: (
        <div className="flex h-full w-full items-center justify-center bg-[#2D2D2D] text-[#FFF000]">
          <span className="text-[48%] font-black tracking-[-0.08em]">
            &lt;/&gt;
          </span>
        </div>
      ),
    },
  ]

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative overflow-hidden bg-[#FFF000] px-5 py-24 text-[#161817] sm:px-6 sm:py-28 lg:px-10 lg:py-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rotate-45 border-[40px] border-[#FE9F10]/30 sm:-left-32 sm:h-96 sm:w-96 sm:border-[55px]" />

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
            <span className="h-[3px] w-10 bg-[#161817] sm:w-14" />

            <span className="text-xs font-black uppercase tracking-[0.3em] sm:text-sm">
              03 / Skills
            </span>
          </div>

          <h2 className="text-[20vw] font-black uppercase leading-[0.72] tracking-[-0.07em] sm:text-[15vw] lg:text-[10rem]">
            My Skills<span className="text-[#FE9F10]">.</span>
          </h2>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {skills.map((skill, index) => (
            <article
  key={skill.name}
  onMouseEnter={hoverSound}
  className={`group relative min-h-[190px] overflow-hidden border-2 border-[#161817] bg-[#F0F0F0] p-4 transition-all duration-300 ease-out hover:rotate-[-1deg] hover:border-[#FE9F10] hover:bg-[#161817] hover:text-[#FFF000] sm:min-h-[220px] sm:p-6 lg:min-h-[240px] lg:p-7 ${
    isVisible
      ? 'translate-y-0 opacity-100'
      : 'translate-y-12 opacity-0'
  }`}
  style={{
    transitionDelay: isVisible
      ? `${150 + index * 90}ms`
      : '0ms',
  }}
>
  {/* Scan line */}
  <div className="pointer-events-none absolute left-0 top-0 h-[3px] w-0 bg-[#FE9F10] transition-all duration-500 ease-out group-hover:w-full" />

  {/* Number */}
  <span className="absolute right-3 top-3 text-xs font-black opacity-30 transition-all duration-300 group-hover:right-5 group-hover:top-5 group-hover:rotate-[-8deg] group-hover:opacity-100 sm:right-5 sm:top-5">
    {String(index + 1).padStart(2, '0')}
  </span>

  {/* Icon */}
  <div className="relative z-10 mb-8 h-14 w-14 transition-all duration-500 ease-out group-hover:rotate-[8deg] group-hover:scale-125 sm:mb-10 sm:h-16 sm:w-16">
    {skill.icon}
  </div>

  {/* Text */}
  <div className="relative z-10">
    <h3 className="text-lg font-black uppercase leading-none tracking-[-0.03em] transition-all duration-300 group-hover:translate-x-2 sm:text-2xl">
      {skill.name}
    </h3>

    <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.15em] opacity-50 transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-100 sm:text-xs">
      {skill.category}
    </p>
  </div>

  {/* Corner bracket */}
  <div className="absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-[#FE9F10] opacity-0 transition-all duration-300 group-hover:h-8 group-hover:w-8 group-hover:opacity-100" />

  {/* Bottom indicator */}
  <div className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-[#FFF000] transition-transform duration-500 ease-out group-hover:scale-x-100" />
</article>
          ))}
        </div>

        {/* Bottom statement */}
        <div
          className={`mt-14 flex flex-col gap-4 border-t-2 border-[#161817]/30 pt-6 transition-all duration-700 sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:pt-7 ${
            isVisible
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
          }`}
          style={{
            transitionDelay: isVisible ? '950ms' : '0ms',
          }}
        >
          <p className="text-xs font-black uppercase tracking-[0.18em] sm:text-sm sm:tracking-[0.25em]">
            Tools I use to build & create
          </p>

          <div className="flex items-center gap-3">
            <span className="h-2 w-2 bg-[#161817]" />
            <span className="text-xs font-black uppercase tracking-[0.2em]">
              Always Improving
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills