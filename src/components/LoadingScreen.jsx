import { useEffect, useState } from 'react'

function LoadingScreen() {
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer)
          return 100
        }

        return prev + 2
      })
    }, 25)

    const hideTimer = setTimeout(() => {
      setVisible(false)
    }, 1500)

    return () => {
      clearInterval(progressTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-[10000] overflow-hidden bg-[#161817] text-[#F0F0F0]">
      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(#F0F0F0 1px, transparent 1px), linear-gradient(90deg, #F0F0F0 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Giant number */}
      <div className="pointer-events-none absolute -left-10 top-1/2 -translate-y-1/2 select-none text-[35vw] font-black leading-none text-[#FFF000]/[0.04]">
        00
      </div>

      {/* Yellow diagonal */}
      <div className="absolute -right-[15%] -top-[20%] h-[140%] w-[35%] -skew-x-[18deg] bg-[#FFF000]" />

      {/* Orange accent */}
      <div className="absolute right-[27%] top-0 h-full w-3 -skew-x-[18deg] bg-[#FE9F10]" />

      {/* Cyan accent */}
      <div className="absolute bottom-0 left-0 h-2 w-full bg-[#00DEFF]" />

      {/* Main */}
      <div className="relative z-10 flex min-h-screen flex-col justify-between p-6 sm:p-10">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#FE9F10]">
              Portfolio OS
            </p>

            <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.25em] text-[#F0F0F0]/40">
              Build 2026.01
            </p>
          </div>

          <div className="text-right">
            <p className="text-[9px] font-black uppercase tracking-[0.3em]">
              SYS
            </p>

            <p className="mt-1 text-xs font-black text-[#00DEFF]">
              000
            </p>
          </div>
        </div>

        {/* Center */}
        <div className="max-w-2xl">
          <p className="mb-4 text-[10px] font-black uppercase tracking-[0.4em] text-[#00DEFF]">
            Initializing Interface
          </p>

          <h1 className="text-6xl font-black uppercase leading-[0.8] tracking-[-0.06em] text-[#FFF000] sm:text-8xl md:text-9xl">
            Arvian
            <br />
            Poetra
          </h1>

          {/* Progress */}
          <div className="mt-10 max-w-xl">
            <div className="mb-2 flex justify-between text-[9px] font-black uppercase tracking-[0.25em]">
              <span>Loading System</span>
              <span>{progress}%</span>
            </div>

            <div className="h-3 w-full bg-[#F0F0F0]/10">
              <div
                className="h-full bg-[#FFF000] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* System checks */}
        <div className="grid max-w-xl grid-cols-2 gap-x-8 gap-y-3 text-[9px] font-black uppercase tracking-[0.2em] sm:grid-cols-4">
          <div>
            <span className="mr-2 text-[#22C55E]">●</span>
            Memory
          </div>

          <div>
            <span className="mr-2 text-[#22C55E]">●</span>
            Database
          </div>

          <div>
            <span className="mr-2 text-[#22C55E]">●</span>
            Interface
          </div>

          <div>
            <span className="mr-2 text-[#22C55E]">●</span>
            Components
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-8 right-8 hidden text-right sm:block">
          <p className="text-[9px] font-black uppercase tracking-[0.3em] text-[#161817]">
            System Online
          </p>

          <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.2em] text-[#161817]/60">
            Audio / Standby
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoadingScreen