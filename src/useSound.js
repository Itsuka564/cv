import { useCallback } from 'react'

function useSound() {
  const playSound = useCallback((src, volume = 0.35) => {
    const audio = new Audio(src)
    audio.volume = volume

    audio.play().catch(() => {})
  }, [])

  const hoverSound = useCallback(() => {
    playSound('/audio/hover.mp3', 0.6)
  }, [playSound])

  const selectSound = useCallback(() => {
    playSound('/audio/select.mp3', 0.6)
  }, [playSound])

  const transitionSound = useCallback(() => {
  playSound('/audio/transition.mp3', 0.65)
}, [playSound])

  return {
    hoverSound,
    selectSound,
    transitionSound
  }
}

export default useSound