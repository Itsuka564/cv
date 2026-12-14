import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Briefcase, Check, Copy, FolderGit2, Globe, Mail } from 'lucide-react'
import useSound from '../useSound'
import { CONTACT_DATA, PERSONAL_INFO } from '../data/portfolioData'

const CHANNEL_ICONS = {
  email: Mail,
  github: FolderGit2,
  linkedin: Briefcase,
  social: Globe,
}

const CHANNEL_ACCENTS = ['#F04438', '#00B8D9', '#8BC34A', '#FFE500']

function Contact() {
  const [copied, setCopied] = useState(false)
  const { hoverSound, selectSound } = useSound()

  const handleCopyEmail = async () => {
    selectSound()
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${CONTACT_DATA.email}`
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t-4 border-[#151515] bg-[#FFE500] px-5 py-24 text-[#151515] sm:px-6 sm:py-28 lg:px-10 lg:py-32"
    >
      {/* Dynamic Background Geometric Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[25%] top-0 h-full w-[42%] -skew-x-[16deg] bg-[#151515] sm:-right-[18%] sm:w-[34%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[20%] top-0 hidden h-full w-3 -skew-x-[16deg] bg-[#00B8D9] sm:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-1 w-10 bg-[#151515] sm:w-14" />
            <span className="text-xs font-black uppercase tracking-[0.28em] sm:text-sm">
              06 // Get In Touch
            </span>
          </div>

          <h2 className="text-[18vw] font-black uppercase leading-[0.76] tracking-[-0.06em] sm:text-[13vw] lg:text-[9rem]">
            Contact<span className="text-[#F5F3EB] [text-shadow:4px_4px_0_#151515]">.</span>
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-12">
          {/* Left: Direct Message & Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <p className="max-w-xl border-l-4 border-[#151515] pl-4 text-sm font-bold leading-7 text-[#151515]/85 sm:pl-5 sm:text-base sm:leading-8">
              Open to discussing web development projects, academic collaborations,
              or frontend engineering ideas. Reach out via email or connect on
              any of the platforms below.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                onMouseEnter={hoverSound}
                onClick={selectSound}
                className="inline-flex items-center gap-3 border-2 border-[#151515] bg-[#151515] px-6 py-4 text-xs font-black uppercase tracking-[0.2em] text-[#FFE500] shadow-[5px_5px_0_#F04438] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#F5F3EB] hover:text-[#151515]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                onMouseEnter={hoverSound}
                className="inline-flex items-center gap-2.5 border-2 border-[#151515] bg-[#F5F3EB] px-5 py-4 text-xs font-black uppercase tracking-[0.18em] text-[#151515] shadow-[5px_5px_0_#151515] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#00B8D9]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Channel Cards */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {CONTACT_DATA.channels.map((channel, index) => {
                const IconComponent = CHANNEL_ICONS[channel.id] || Globe
                const accent = CHANNEL_ACCENTS[index % CHANNEL_ACCENTS.length]

                return (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target={channel.id === 'email' ? undefined : '_blank'}
                    rel={channel.id === 'email' ? undefined : 'noopener noreferrer'}
                    onMouseEnter={hoverSound}
                    onClick={selectSound}
                    className="group border-2 border-[#151515] bg-[#F5F3EB] p-4 shadow-[5px_5px_0_#151515] transition-transform duration-150 hover:-translate-y-1 hover:bg-[#FFFFFF]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[#151515] text-[#151515]"
                          style={{ backgroundColor: accent }}
                        >
                          <IconComponent className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#F04438]">
                            {channel.label}
                          </span>
                          <span className="mt-1 block break-all text-xs font-bold text-[#151515] sm:text-sm">
                            {channel.value}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#151515] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </a>
                )
              })}
            </div>
          </motion.div>

          {/* Right: Character Contact Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="border-4 border-[#151515] bg-[#F5F3EB] p-6 shadow-[8px_8px_0_#151515] sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between border-b-2 border-[#151515]/15 pb-4">
              <span className="text-xs font-black uppercase tracking-[0.22em]">
                Profile Card
              </span>
              <span className="bg-[#8BC34A] px-2.5 py-0.5 text-[10px] font-black uppercase text-[#151515]">
                Available
              </span>
            </div>

            <div className="space-y-5">
              <div>
                <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#151515]/55">
                  Name
                </span>
                <span className="mt-1 block text-lg font-black uppercase">
                  {PERSONAL_INFO.fullName}
                </span>
              </div>

              <div>
                <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#151515]/55">
                  University
                </span>
                <span className="mt-1 block text-sm font-bold">
                  Universitas Negeri Semarang — Sistem Informasi
                </span>
              </div>

              <div>
                <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#151515]/55">
                  Location
                </span>
                <span className="mt-1 block text-sm font-bold">
                  {PERSONAL_INFO.location}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
