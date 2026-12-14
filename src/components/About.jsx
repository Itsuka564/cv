import { motion } from 'framer-motion'
import { UserCheck } from 'lucide-react'
import useSound from '../useSound'
import { PROFILE_DATA } from '../data/portfolioData'

const TRAIT_ACCENTS = ['#F04438', '#00B8D9', '#8BC34A']

function About() {
  const { hoverSound } = useSound()

  return (
    <section
      id="profile"
      className="relative overflow-hidden border-t-4 border-[#151515] bg-[#F5F3EB] px-5 py-24 text-[#151514] sm:px-6 sm:py-28 lg:px-10 lg:py-32"
    >
      {/* Dynamic Diagonal Yellow Shape */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-12 h-44 w-44 -skew-x-[18deg] bg-[#FFE500] sm:-right-10 sm:h-64 sm:w-64"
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
            <span className="h-1 w-10 bg-[#F04438] sm:w-14" />
            <span className="text-xs font-black uppercase tracking-[0.28em] text-[#151515]/75 sm:text-sm">
              02 // Character Profile
            </span>
          </div>

          <h2 className="text-[17vw] font-black uppercase leading-[0.76] tracking-[-0.06em] text-[#151515] sm:text-[12vw] lg:text-[8.5rem]">
            {PROFILE_DATA.title}
            <span className="text-[#F04438]">.</span>
          </h2>
        </motion.div>

        {/* Character Profile Layout */}
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-12">
          {/* Left: Profile Dossier Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="border-4 border-[#151515] bg-[#151515] p-6 text-[#F5F3EB] shadow-[8px_8px_0_#FFE500] sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between border-b border-[#F5F3EB]/15 pb-4">
              <span className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.22em] text-[#FFE500]">
                <UserCheck className="h-4 w-4" aria-hidden="true" />
                Character Summary
              </span>
              <span className="bg-[#00B8D9] px-2.5 py-0.5 text-[10px] font-black uppercase text-[#151515]">
                02 // INFO
              </span>
            </div>

            <p className="text-sm leading-7 text-[#F5F3EB]/90 sm:text-base">
              {PROFILE_DATA.summary}
            </p>

            <dl className="mt-8 space-y-3.5 border-t border-[#F5F3EB]/15 pt-6">
              {PROFILE_DATA.dossierFields.map((field) => (
                <div
                  key={field.label}
                  className="flex flex-col justify-between gap-1 border-b border-[#F5F3EB]/10 pb-3 sm:flex-row sm:items-center"
                >
                  <dt className="text-[10px] font-black uppercase tracking-[0.22em] text-[#FFE500]">
                    {field.label}
                  </dt>
                  <dd className="text-sm font-bold text-[#F5F3EB] sm:text-right">
                    {field.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Right: Focus & Characteristics Panels */}
          <div className="space-y-5">
            {PROFILE_DATA.traits.map((trait, index) => {
              const accent = TRAIT_ACCENTS[index % TRAIT_ACCENTS.length]
              return (
                <motion.article
                  key={trait.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  onMouseEnter={hoverSound}
                  className="group relative border-2 border-[#151515] bg-[#FFFFFF] p-6 shadow-[6px_6px_0_#151515] transition-transform duration-150 hover:-translate-y-1 hover:bg-[#FFE500] sm:p-7"
                >
                  <div
                    className="absolute left-0 top-0 h-full w-2"
                    style={{ backgroundColor: accent }}
                  />
                  <div className="flex items-start gap-5 pl-2">
                    <span className="-skew-x-[10deg] bg-[#151515] px-3 py-1.5 text-xl font-black text-[#FFE500]">
                      {trait.number}
                    </span>

                    <div>
                      <h3 className="text-2xl font-black uppercase leading-tight tracking-tight text-[#151515]">
                        {trait.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[#151515]/80 sm:text-base">
                        {trait.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
