import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import useSound from '../useSound'

function PageTransition({ trigger, label }) {
  const [visible, setVisible] = useState(trigger > 0)
  const { transitionSound } = useSound()

  useEffect(() => {
    if (trigger === 0) return

    const soundTimer = setTimeout(() => {
      transitionSound()
    }, 80)

    const hideTimer = setTimeout(() => {
      setVisible(false)
    }, 560)

    return () => {
      clearTimeout(soundTimer)
      clearTimeout(hideTimer)
    }
  }, [trigger, transitionSound])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.16 } }}
          className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
          aria-hidden="true"
        >
          {/* Deep Black Slash */}
          <motion.div
            initial={{ x: '-115%' }}
            animate={{ x: '115%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0 -skew-x-[16deg] scale-x-125 bg-[#151515]"
          />

          {/* Cyan Accent Edge */}
          <motion.div
            initial={{ x: '-115%' }}
            animate={{ x: '115%' }}
            transition={{ duration: 0.48, delay: 0.03, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0 -skew-x-[16deg] scale-x-125 bg-[#00B8D9]"
          />

          {/* Vivid Yellow Primary Slash */}
          <motion.div
            initial={{ x: '-115%' }}
            animate={{ x: '115%' }}
            transition={{ duration: 0.46, delay: 0.06, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0 -skew-x-[16deg] scale-x-125 bg-[#FFE500]"
          />

          {/* Section Title Plate */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.92, 1, 1, 1.04] }}
            transition={{ duration: 0.5, times: [0, 0.22, 0.78, 1] }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="-skew-x-[10deg] border-4 border-[#151515] bg-[#F5F3EB] px-8 py-3 text-base font-black uppercase tracking-[0.28em] text-[#151515] shadow-[8px_8px_0_#F04438]">
              <span className="block skew-x-[10deg]">{label}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default PageTransition
