import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, SkipForward, User } from 'lucide-react'
import useSound from '../useSound'
import { PERSONAL_INFO } from '../data/portfolioData'

function LoadingScreen({ onEnter }) {
  const [visible, setVisible] = useState(true)
  const [imgError, setImgError] = useState(false)
  const { hoverSound, selectSound, transitionSound } = useSound()

  const handleClose = useCallback(
    (withTransitionSound = true) => {
      if (!visible) return
      if (withTransitionSound) {
        transitionSound()
      } else {
        selectSound()
      }
      setVisible(false)
      onEnter?.()
    },
    [visible, transitionSound, selectSound, onEnter],
  )

  useEffect(() => {
    const onKeyDown = (e) => {
      if (!visible) return
      if (e.key === 'Escape') {
        handleClose(false)
      } else if (e.key === 'Enter') {
        handleClose(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [visible, handleClose])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            x: '-100%',
            transition: { duration: 0.48, ease: [0.77, 0, 0.18, 1] },
          }}
          className="fixed inset-0 z-[10000] flex flex-col justify-between overflow-hidden bg-[#FFE500] p-5 text-[#151515] sm:p-8 lg:p-10"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Introduction"
        >
          {/* Dynamic Diagonal Geometric Composition */}
          <motion.div
            initial={{ x: '30%', opacity: 0 }}
            animate={{ x: '0%', opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute -right-[22%] -top-[10%] h-[125%] w-[52%] -skew-x-[16deg] bg-[#151515] sm:-right-[14%] sm:w-[44%]"
          />
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute right-[29%] top-0 hidden h-full w-4 -skew-x-[16deg] bg-[#00B8D9] sm:block"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute right-[32%] top-0 hidden h-full w-2.5 -skew-x-[16deg] bg-[#F04438] sm:block"
          />

          {/* Top Bar */}
          <div className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between">
            <div className="inline-flex items-center gap-3 border-2 border-[#151515] bg-[#F5F3EB] px-3.5 py-1.5 shadow-[4px_4px_0_#151515]">
              <span className="h-2.5 w-2.5 bg-[#F04438]" />
              <span className="text-[11px] font-black uppercase tracking-[0.22em]">
                Arvian // Portfolio
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleClose(false)}
              onMouseEnter={hoverSound}
              className="inline-flex items-center gap-2 border-2 border-[#151515] bg-[#F5F3EB] px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#151515] shadow-[4px_4px_0_#151515] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#00B8D9]"
            >
              <span>Skip</span>
              <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Center Character Introduction */}
          <div className="relative z-20 mx-auto my-auto grid w-full max-w-7xl items-center gap-10 py-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            {/* Left: Oversized Typography & Enter CTA */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45 }}
                className="mb-4 inline-flex items-center gap-2 -skew-x-[10deg] bg-[#151515] px-3.5 py-1.5 text-[11px] font-black uppercase tracking-[0.22em] text-[#FFE500]"
              >
                <span className="skew-x-[10deg]">{PERSONAL_INFO.role}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="text-[14vw] font-black uppercase leading-[0.82] tracking-[-0.055em] text-[#151515] sm:text-8xl lg:text-[7.2rem]"
              >
                {PERSONAL_INFO.firstName}
                <br />
                {PERSONAL_INFO.middleName}
                <br />
                <span className="inline-block bg-[#F5F3EB] px-3 py-1 text-[#151515] shadow-[6px_6px_0_#151515]">
                  {PERSONAL_INFO.lastName}
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="mt-6 max-w-lg border-l-4 border-[#151515] pl-4 text-sm font-bold leading-relaxed text-[#151515]/85 sm:text-base"
              >
                {PERSONAL_INFO.tagline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.24 }}
                className="mt-8"
              >
                <button
                  type="button"
                  onClick={() => handleClose(true)}
                  onMouseEnter={hoverSound}
                  className="group inline-flex items-center gap-3 border-2 border-[#151515] bg-[#151515] px-8 py-4 text-xs font-black uppercase tracking-[0.22em] text-[#FFE500] shadow-[6px_6px_0_#F04438] transition-transform duration-150 hover:-translate-y-1 hover:bg-[#F5F3EB] hover:text-[#151515] hover:shadow-[6px_6px_0_#151515]"
                >
                  <span>Enter Portfolio</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </motion.div>
            </div>

            {/* Right: Layered Character Cut-In Portrait */}
            <motion.div
              initial={{ opacity: 0, x: 24, rotate: 2 }}
              animate={{ opacity: 1, x: 0, rotate: -3 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-[78%] max-w-[300px] sm:w-full sm:max-w-[360px]"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-4 -rotate-6 bg-[#00B8D9] shadow-[6px_6px_0_#151515]"
              />
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 rotate-3 bg-[#F04438]"
              />
              <div className="relative overflow-hidden border-4 border-[#151515] bg-[#F5F3EB] shadow-[8px_8px_0_#151515]">
                {!imgError ? (
                  <img
                    src={PERSONAL_INFO.photoUrl}
                    alt={PERSONAL_INFO.fullName}
                    onError={() => setImgError(true)}
                    className="aspect-[4/4.6] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/4.6] w-full flex-col items-center justify-center bg-[#151515] p-6 text-center text-[#FFE500]">
                    <User className="mb-3 h-14 w-14" aria-hidden="true" />
                    <span className="text-3xl font-black uppercase">APS</span>
                  </div>
                )}
              </div>

              <div className="absolute -bottom-5 -left-5 border-2 border-[#151515] bg-[#8BC34A] px-3.5 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#151515] shadow-[4px_4px_0_#151515]">
                UNNES // IS
              </div>
            </motion.div>
          </div>

          {/* Bottom Accent Strip */}
          <div className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between border-t-2 border-[#151515]/25 pt-4 text-[10px] font-black uppercase tracking-[0.24em]">
            <span>Personal Portfolio</span>
            <span className="bg-[#151515] px-2.5 py-1 text-[#FFE500] sm:bg-transparent sm:p-0 sm:text-[#F5F3EB]">
              2026 Edition
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default LoadingScreen
