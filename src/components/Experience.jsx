import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import useSound from '../useSound'
import { EDUCATION_DATA, EXPERIENCE_ITEMS } from '../data/portfolioData'

function Experience() {
  const { hoverSound } = useSound()

  return (
    <section
      id="background"
      className="relative overflow-hidden border-t-4 border-[#151515] bg-[#F5F3EB] px-5 py-24 text-[#151515] sm:px-6 sm:py-28 lg:px-10 lg:py-32"
    >
      {/* Dynamic Diagonal Yellow Shape */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-60 w-60 -skew-x-[18deg] bg-[#FFE500] sm:h-80 sm:w-80"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-14 sm:mb-16"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-1 w-10 bg-[#00B8D9] sm:w-14" />
            <span className="text-xs font-black uppercase tracking-[0.28em] text-[#151515]/75 sm:text-sm">
              05 // Education &amp; Timeline
            </span>
          </div>

          <h2 className="text-[12vw] font-black uppercase leading-[0.82] tracking-[-0.05em] text-[#151515] sm:text-[8.5vw] lg:text-[6.2rem]">
            Academic &amp; Project{' '}
            <span className="bg-[#FFE500] px-2">Experience.</span>
          </h2>
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-14 border-4 border-[#151515] bg-[#151515] p-6 text-[#F5F3EB] shadow-[8px_8px_0_#FFE500] sm:p-8 lg:p-10"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#FFE500] text-[#151515]">
                <GraduationCap className="h-7 w-7" aria-hidden="true" />
              </div>

              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.24em] text-[#00B8D9]">
                  Education // {EDUCATION_DATA.status}
                </span>
                <h3 className="mt-1 text-2xl font-black uppercase leading-tight tracking-tight text-[#FFE500] sm:text-3xl lg:text-4xl">
                  {EDUCATION_DATA.institution}
                </h3>
                <p className="mt-2 text-sm font-bold text-[#F5F3EB] sm:text-base">
                  {EDUCATION_DATA.program}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.15em] text-[#F5F3EB]/65 sm:text-sm">
                  {EDUCATION_DATA.faculty}
                </p>
              </div>
            </div>

            <div className="border-t border-[#F5F3EB]/15 pt-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <span className="block text-[10px] font-black uppercase tracking-[0.24em] text-[#F5F3EB]/55">
                Degree Track
              </span>
              <span className="mt-1 block text-sm font-black uppercase tracking-[0.14em] text-[#8BC34A]">
                Information Systems
              </span>
            </div>
          </div>
        </motion.div>

        {/* Game-Inspired Profile Timeline */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[11px] top-0 w-[3px] bg-[#151515]/25 sm:left-[15px]"
          />

          <div className="space-y-6 sm:space-y-8">
            {EXPERIENCE_ITEMS.map((item, index) => (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                onMouseEnter={hoverSound}
                className="group relative pl-10 sm:pl-14"
              >
                <div className="absolute left-0 top-6 z-10 flex h-6 w-6 items-center justify-center border-2 border-[#151515] bg-[#FFE500] transition-transform duration-200 group-hover:rotate-45 group-hover:bg-[#F04438] sm:h-8 sm:w-8">
                  <div className="h-2 w-2 bg-[#151515]" />
                </div>

                <div className="border-2 border-[#151515] bg-[#FFFFFF] p-5 shadow-[6px_6px_0_#151515] transition-transform duration-150 group-hover:-translate-y-1 group-hover:bg-[#FFE500] sm:p-7">
                  <span className="text-[10px] font-black uppercase tracking-[0.22em] text-[#F04438] group-hover:text-[#151515]">
                    {item.number} // {item.type}
                  </span>

                  <h3 className="mt-2 text-xl font-black uppercase leading-snug tracking-tight sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#151515]/80 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
