import { useEffect, useRef, useState } from 'react'

function SoundControl() {
const audioRef = useRef(null)
const [isMuted, setIsMuted] = useState(true)

useEffect(() => {
const audio = new Audio('/audio/bgm.mp3')
audio.loop = true
audio.volume = 0.25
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
    console.error('Audio gagal diputar:', error)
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
aria-label={isMuted ? 'Nyalakan musik' : 'Matikan musik'}
title={isMuted ? 'Sound Off' : 'Sound On'}
className="fixed right-6 top-24 z-[100] flex h-12 w-12 items-center justify-center border-2 border-[#161817] bg-[#FFF000] text-[#161817] shadow-[4px_4px_0_#161817] transition-all duration-300 hover:-translate-y-1 hover:bg-[#00DEFF] active:translate-x-1 active:translate-y-1 active:shadow-none"
>
{isMuted ? ( <svg
       viewBox="0 0 24 24"
       className="h-6 w-6"
       fill="none"
       stroke="currentColor"
       strokeWidth="2.5"
       strokeLinecap="square"
       strokeLinejoin="miter"
     > <path d="M4 9v6h4l5 4V5L8 9H4Z" /> <path d="m17 9 4 6" /> <path d="m21 9-4 6" /> </svg>
) : ( <svg
       viewBox="0 0 24 24"
       className="h-6 w-6"
       fill="none"
       stroke="currentColor"
       strokeWidth="2.5"
       strokeLinecap="square"
       strokeLinejoin="miter"
     > <path d="M4 9v6h4l5 4V5L8 9H4Z" /> <path d="M16 9.5a4 4 0 0 1 0 5" /> <path d="M18.5 7a8 8 0 0 1 0 10" /> </svg>
)} </button>
)
}

export default SoundControl
