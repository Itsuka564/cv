import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Archive,
  ChevronDown,
  ExternalLink,
  FolderGit2,
  Layers,
  Users,
} from 'lucide-react'
import useSound from '../useSound'
import { ARCHIVE_PROJECTS, FEATURED_PROJECTS } from '../data/portfolioData'

function Projects() {
  const [showArchive, setShowArchive] = useState(false)
  const { hoverSound, selectSound } = useSound()

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t-4 border-[#151515] bg-[#151515] px-5 py-24 text-[#F5F3EB] sm:px-6 sm:py-28 lg:px-10 lg:py-32"
    >
      {/* Dynamic Diagonal Yellow Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-64 w-64 -skew-x-[18deg] bg-[#FFE500]/10 sm:h-80 sm:w-80"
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
            <span className="h-1 w-10 bg-[#FFE500] sm:w-14" />
            <span className="text-xs font-black uppercase tracking-[0.28em] text-[#FFE500] sm:text-sm">
              04 // Investigation Files
            </span>
          </div>

          <h2 className="text-[16vw] font-black uppercase leading-[0.76] tracking-[-0.06em] text-[#FFE500] sm:text-[12vw] lg:text-[8.5rem]">
            Projects<span className="text-[#F5F3EB]">.</span>
          </h2>
        </motion.div>

        {/* Featured Project Showcase */}
        <div className="space-y-12">
          {FEATURED_PROJECTS.map((project) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5 }}
              onMouseEnter={hoverSound}
              className="border-4 border-[#FFE500] bg-[#F5F3EB] text-[#151515] shadow-[10px_10px_0_#00B8D9]"
            >
              <div className="grid lg:grid-cols-[1.02fr_0.98fr]">
                {/* Left: Large Editorial Screenshot Showcase */}
                <div className="flex flex-col justify-between border-b-4 border-[#151515] bg-[#FFE500] p-5 sm:p-7 lg:border-b-0 lg:border-r-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="-skew-x-[10deg] bg-[#151515] px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#FFE500]">
                      <span className="block skew-x-[10deg]">Project {project.number}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 border-2 border-[#151515] bg-[#F5F3EB] px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em]">
                      <Layers className="h-3.5 w-3.5 text-[#F04438]" aria-hidden="true" />
                      {project.category}
                    </span>
                  </div>

                  {/* Large Screenshot */}
                  <div className="group/img relative my-6 overflow-hidden border-4 border-[#151515] bg-[#FFFFFF] shadow-[6px_6px_0_#151515]">
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={project.screenshot}
                        alt={`${project.title} web application screenshot`}
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover/img:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t-2 border-[#151515]/20 pt-3 text-[11px] font-black uppercase tracking-[0.16em]">
                    <span>{project.title} — Platform Preview</span>
                    <span className="bg-[#151515] px-2 py-0.5 text-[#8BC34A]">Featured</span>
                  </div>
                </div>

                {/* Right: Project Details */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                  <div>
                    <div className="mb-5 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 border-2 border-[#151515] bg-[#00B8D9] px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#151515]">
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        {project.collaboration}
                      </span>
                      <span className="border-2 border-[#151515] bg-[#151515] px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#FFE500]">
                        My Contribution: {project.role}
                      </span>
                    </div>

                    <h3 className="text-4xl font-black uppercase leading-none tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                      {project.title}
                      <span className="text-[#F04438]">.</span>
                    </h3>

                    <p className="mt-4 text-sm font-medium leading-7 text-[#151515]/85 sm:text-base">
                      {project.description}
                    </p>

                    {/* Features */}
                    <div className="mt-6">
                      <p className="mb-3 text-[10px] font-black uppercase tracking-[0.24em] text-[#151515]/60">
                        Main Features
                      </p>
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-xs font-bold leading-relaxed text-[#151515]/90 sm:text-sm"
                          >
                            <span className="mt-1.5 h-2 w-2 shrink-0 bg-[#F04438]" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="mt-6">
                      <p className="mb-3 text-[10px] font-black uppercase tracking-[0.24em] text-[#151515]/60">
                        Technology Stack
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="border-2 border-[#151515] bg-[#FFFFFF] px-3 py-1 text-[11px] font-black uppercase tracking-[0.12em] text-[#151515]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Links */}
                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t-2 border-[#151515]/15 pt-6">
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={hoverSound}
                      onClick={selectSound}
                      className="inline-flex items-center gap-2.5 border-2 border-[#151515] bg-[#151515] px-5 py-3 text-xs font-black uppercase tracking-[0.18em] text-[#FFE500] shadow-[4px_4px_0_#F04438] transition-transform duration-150 hover:-translate-y-0.5"
                    >
                      <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub Repository</span>
                    </a>

                    {project.links.liveDemo && (
                      <a
                        href={project.links.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={hoverSound}
                        onClick={selectSound}
                        className="inline-flex items-center gap-2 border-2 border-[#151515] bg-[#FFFFFF] px-5 py-3 text-xs font-black uppercase tracking-[0.18em] text-[#151515] shadow-[4px_4px_0_#151515] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#00B8D9]"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Earlier Coursework Archive */}
        <div className="mt-14 border-t border-[#F5F3EB]/20 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#FFE500]">
                Earlier Coursework Archive ({ARCHIVE_PROJECTS.length})
              </p>
              <p className="mt-1 text-xs text-[#F5F3EB]/70">
                Previous web practice projects from earlier semesters.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                selectSound()
                setShowArchive((prev) => !prev)
              }}
              onMouseEnter={hoverSound}
              aria-expanded={showArchive}
              className="inline-flex items-center gap-2.5 border-2 border-[#FFE500] bg-[#FFE500] px-5 py-3 text-xs font-black uppercase tracking-[0.18em] text-[#151515] transition-transform hover:-translate-y-0.5"
            >
              <Archive className="h-4 w-4" aria-hidden="true" />
              <span>{showArchive ? 'Hide Archive' : 'View Archive'}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  showArchive ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          <AnimatePresence>
            {showArchive && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28 }}
                className="overflow-hidden"
              >
                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  {ARCHIVE_PROJECTS.map((item) => (
                    <article
                      key={item.id}
                      onMouseEnter={hoverSound}
                      className="flex flex-col justify-between border-2 border-[#FFE500] bg-[#F5F3EB] p-5 text-[#151515] shadow-[6px_6px_0_#00B8D9]"
                    >
                      <div>
                        <div className="mb-4 aspect-[16/9] overflow-hidden border-2 border-[#151515] bg-[#151515]">
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F04438]">
                            {item.category}
                          </span>
                          <span className="text-xs font-black text-[#151515]/45">
                            {item.number}
                          </span>
                        </div>

                        <h4 className="mt-2 text-2xl font-black uppercase tracking-tight">
                          {item.title}
                        </h4>

                        <p className="mt-2 text-sm leading-relaxed text-[#151515]/80">
                          {item.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="border border-[#151515] bg-[#FFFFFF] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.12em]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 pt-4">
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={selectSound}
                          className="inline-flex items-center gap-2 border-2 border-[#151515] bg-[#151515] px-4 py-2 text-[11px] font-black uppercase tracking-[0.16em] text-[#FFE500] transition-colors hover:bg-[#FFE500] hover:text-[#151515]"
                        >
                          <span>{item.linkLabel}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

export default Projects
