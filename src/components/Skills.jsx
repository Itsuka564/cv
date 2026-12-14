import { motion } from 'framer-motion'
import { Code2, Database, Layers, Server, Wrench } from 'lucide-react'
import useSound from '../useSound'
import { ABILITY_CATEGORIES } from '../data/portfolioData'

const CATEGORY_ICONS = {
  '01': Code2,
  '02': Layers,
  '03': Server,
  '04': Database,
  '05': Wrench,
}

function Skills() {
  const { hoverSound } = useSound()

  return (
    <section
      id="abilities"
      className="relative overflow-hidden border-t-4 border-[#151515] bg-[#FFE500] px-5 py-24 text-[#151515] sm:px-6 sm:py-28 lg:px-10 lg:py-32"
    >
      {/* Dynamic Diagonal Background Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-64 w-64 -skew-x-[18deg] bg-[#F5F3EB] sm:h-80 sm:w-80"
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
            <span className="h-1 w-10 bg-[#151515] sm:w-14" />
            <span className="text-xs font-black uppercase tracking-[0.28em] sm:text-sm">
              03 // Skill Selection
            </span>
          </div>

          <h2 className="text-[16vw] font-black uppercase leading-[0.76] tracking-[-0.06em] sm:text-[12vw] lg:text-[8.5rem]">
            Abilities<span className="text-[#F5F3EB] [text-shadow:4px_4px_0_#151515]">.</span>
          </h2>
        </motion.div>

        {/* Game Ability Selection Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ABILITY_CATEGORIES.map((group, index) => {
            const IconComponent = CATEGORY_ICONS[group.number] || Code2
            return (
              <motion.article
                key={group.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                onMouseEnter={hoverSound}
                className={`group relative flex flex-col justify-between border-4 border-[#151515] bg-[#F5F3EB] p-6 shadow-[8px_8px_0_#151515] transition-transform duration-150 hover:-translate-y-1.5 sm:p-7 ${
                  index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                {/* Top Colorful P4R Accent Bar */}
                <div
                  className="absolute left-0 top-0 h-2 w-full"
                  style={{ backgroundColor: group.accent }}
                />

                <div>
                  <div className="mb-6 mt-2 flex items-center justify-between">
                    <div
                      className="flex h-12 w-12 items-center justify-center border-2 border-[#151515] text-[#151515] shadow-[3px_3px_0_#151515]"
                      style={{ backgroundColor: group.accent }}
                    >
                      <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-4xl font-black leading-none text-[#151515]/20 transition-colors group-hover:text-[#151515]">
                      {group.number}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black uppercase leading-tight tracking-tight text-[#151515]">
                    {group.category}
                  </h3>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="border-2 border-[#151515] bg-[#FFFFFF] px-3 py-1.5 text-xs font-black uppercase tracking-[0.1em] text-[#151515] transition-colors group-hover:bg-[#151515] group-hover:text-[#FFE500]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
