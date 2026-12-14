import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, Mail, Sparkles, User } from 'lucide-react'
import useSound from '../useSound'
import { PERSONAL_INFO } from '../data/portfolioData'

function Hero() {
  const [imgError, setImgError] = useState(false)
  const { hoverSound, selectSound } = useSound()

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#FFE500] px-5 pb-16 pt-28 text-[#151515] sm:px-6 lg:px-10 lg:pt-32"
    >
      {/* Oversized Background Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-6 top-1/2 -translate-y-1/2 select-none text-[26vw] font-black uppercase leading-none tracking-[-0.08em] text-[#151515]/[0.05] sm:text-[18vw]"
      >
        ARVIAN
      </div>

      {/* Dynamic Diagonal Composition */}
      <motion.div
        initial={{ x: '25%', opacity: 0 }}
        animate={{ x: '0%', opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
        className="pointer-events-none absolute -right-[45%] -top-[6%] h-[72%] w-[72%] -skew-x-[16deg] bg-[#151515] sm:-right-[26%] sm:h-[95%] sm:w-[48%] lg:-right-[16%] lg:-top-[10%] lg:h-[120%] lg:w-[42%]"
      />

      {/* Cyan & Red P4R Accent Strips */}
      <motion.div
        initial={{ y: '-100%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
        className="pointer-events-none absolute right-[18%] top-0 h-[34%] w-3.5 -skew-x-[16deg] bg-[#00B8D9] sm:right-[25%] sm:h-[52%] sm:w-5"
      />
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-[10%] h-[22%] w-2.5 -skew-x-[16deg] bg-[#F04438] sm:right-[18%] sm:h-[30%] sm:w-3.5"
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-8rem)] max-w-7xl flex-col justify-center gap-12 lg:grid lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12">
        {/* Left: Character Introduction */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-5 flex flex-wrap items-center gap-2.5"
          >
            <span className="inline-flex items-center gap-2 -skew-x-[10deg] bg-[#151515] px-3.5 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-[#FFE500] shadow-[4px_4px_0_#F04438]">
              <Sparkles className="h-3.5 w-3.5 skew-x-[10deg] text-[#00B8D9]" aria-hidden="true" />
              <span className="skew-x-[10deg]">{PERSONAL_INFO.role}</span>
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-[14.5vw] font-black uppercase leading-[0.82] tracking-[-0.055em] sm:text-8xl md:text-9xl lg:text-[7.2rem] xl:text-[8.2rem]"
          >
            {PERSONAL_INFO.firstName}
            <br />
            {PERSONAL_INFO.middleName}
            <br />
            <span className="inline-block bg-[#F5F3EB] px-3 py-1 text-[#151515] shadow-[7px_7px_0_#151515]">
              {PERSONAL_INFO.lastName}
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="mt-7 max-w-xl border-l-4 border-[#151515] pl-4 sm:mt-8 sm:pl-5"
          >
            <p className="text-base font-black leading-snug text-[#151515] sm:text-lg">
              {PERSONAL_INFO.tagline}
            </p>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#151515]/80 sm:text-base">
              {PERSONAL_INFO.intro}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              onMouseEnter={hoverSound}
              onClick={selectSound}
              className="group inline-flex items-center gap-3 border-2 border-[#151515] bg-[#151515] px-6 py-4 text-xs font-black uppercase tracking-[0.2em] text-[#FFE500] shadow-[5px_5px_0_#F04438] transition-transform duration-150 hover:-translate-y-1 hover:bg-[#F5F3EB] hover:text-[#151515] hover:shadow-[6px_6px_0_#151515]"
            >
              <span>Explore Projects</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              onMouseEnter={hoverSound}
              onClick={selectSound}
              className="inline-flex items-center gap-3 border-2 border-[#151515] bg-[#F5F3EB] px-6 py-4 text-xs font-black uppercase tracking-[0.2em] text-[#151515] shadow-[5px_5px_0_#151515] transition-transform duration-150 hover:-translate-y-1 hover:bg-[#00B8D9]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </motion.div>
        </div>

        {/* Right: Layered Character Cut-In Portrait */}
        <motion.div
          initial={{ opacity: 0, x: 28, rotate: 2 }}
          animate={{ opacity: 1, x: 0, rotate: -3 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-[82%] max-w-[320px] sm:w-full sm:max-w-[370px]"
        >
          {/* Colorful Layered P4R Backing Plates */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 -rotate-6 bg-[#00B8D9] shadow-[6px_6px_0_#151515]"
          />
          <div
            aria-hidden="true"
            className="absolute -inset-2.5 rotate-3 bg-[#F04438]"
          />
          <div
            aria-hidden="true"
            className="absolute -inset-1 -rotate-1 bg-[#F5F3EB]"
          />

          {/* Portrait Container */}
          <div className="relative overflow-hidden border-4 border-[#151515] bg-[#151515] shadow-[8px_8px_0_#151515]">
            {!imgError ? (
              <img
                src={PERSONAL_INFO.photoUrl}
                alt={`Portrait of ${PERSONAL_INFO.fullName}`}
                onError={() => setImgError(true)}
                className="aspect-[4/4.7] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[4/4.7] w-full flex-col items-center justify-center p-6 text-center text-[#FFE500]">
                <User className="mb-3 h-14 w-14" aria-hidden="true" />
                <span className="text-3xl font-black uppercase">APS</span>
              </div>
            )}
          </div>

          {/* Character Index & Affiliation Badges */}
          <div className="absolute -bottom-6 -left-6 flex h-16 w-16 items-center justify-center border-2 border-[#151515] bg-[#151515] text-2xl font-black text-[#FFE500] shadow-[5px_5px_0_#F04438] sm:-bottom-8 sm:-left-8 sm:h-20 sm:w-20 sm:text-3xl">
            01
          </div>

          <div className="absolute -right-4 bottom-4 border-2 border-[#151515] bg-[#8BC34A] px-3.5 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#151515] shadow-[4px_4px_0_#151515] sm:-right-7 sm:text-xs">
            UNNES // IS
          </div>
        </motion.div>
      </div>

      {/* Bottom Character Info & Scroll Cue */}
      <div className="relative z-10 mx-auto mt-10 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t-2 border-[#151515]/25 pt-4 text-[10px] font-black uppercase tracking-[0.24em]">
        <div className="flex flex-wrap items-center gap-3 text-[#151515]/80">
          <span className="bg-[#151515] px-2 py-0.5 text-[#FFE500]">01</span>
          <span>Arvian Poetra Sadewa — Information Systems</span>
        </div>
        <a
          href="#profile"
          onMouseEnter={hoverSound}
          onClick={selectSound}
          className="inline-flex items-center gap-2 text-[#151515] transition-transform hover:translate-y-0.5"
        >
          <span>Profile</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

export default Hero
