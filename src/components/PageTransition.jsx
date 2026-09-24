import { useEffect, useState } from 'react'
import useSound from '../useSound'

function PageTransition({ trigger, label }) {
  const [visible, setVisible] = useState(true)
  const { transitionSound } = useSound()

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (trigger === 0) return

    setVisible(true)

    const soundTimer = setTimeout(() => {
      transitionSound()
    }, 180)

    const timer = setTimeout(() => {
      setVisible(false)
    }, 1000)

    return () => {
      clearTimeout(timer)
      clearTimeout(soundTimer)
    }
  }, [trigger, transitionSound])

  if (!visible) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      <div className="absolute inset-0 bg-[#161817] page-black" />

      <div className="absolute inset-0 bg-[#FFF000] page-yellow" />

      <div className="page-label absolute inset-0 flex items-center justify-center">
        <div className="bg-[#161817] px-8 py-4 text-sm font-black uppercase tracking-[0.35em] text-[#FFF000]">
          {label}
        </div>
      </div>
    </div>
  )
}

export default PageTransition