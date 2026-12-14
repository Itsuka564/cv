import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

function SoundControl() {
  const audioRef = useRef(null)
  const [isMuted, setIsMuted] = useState(true)

  useEffect(() => {
    const audio = new Audio('/audio/bgm.mp3')
    audio.loop = true
    audio.volume = 0.22
    audioRef.current = audio

    return () => {
      audio.pause()
      audio.currentTime = 0
    }
  }, [])

  const toggleSound = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (isMuted) {
      try {
        await audio.play()
        setIsMuted(false)
      } catch (error) {
        console.error('Audio playback blocked:', error)
      }
    } else {
      audio.pause()
      setIsMuted(true)
    }
  }

  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-label={isMuted ? 'Enable background music' : 'Mute background music'}
      title={isMuted ? 'Sound Off' : 'Sound On'}
      className={`fixed bottom-5 right-5 z-[100] flex h-11 items-center gap-2 border-2 border-[#151515] px-3.5 font-black uppercase tracking-[0.16em] shadow-[4px_4px_0_#151515] transition-transform duration-150 hover:-translate-y-0.5 sm:bottom-6 sm:right-6 ${
        isMuted
          ? 'bg-[#F5F3EB] text-[#151515] hover:bg-[#00B8D9]'
          : 'bg-[#FFE500] text-[#151515]'
      }`}
    >
      {isMuted ? (
        <VolumeX className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Volume2 className="h-4 w-4" aria-hidden="true" />
      )}
      <span className="hidden text-[10px] sm:inline">
        {isMuted ? 'BGM Off' : 'BGM On'}
      </span>
    </button>
  )
}

export default SoundControl
