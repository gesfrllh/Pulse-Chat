/**
 * Plays a short two-tone "pulse" chime using the Web Audio API.
 * Safe to call in SSR/server context (no-op) and gracefully
 * degrades when AudioContext is unavailable.
 */
export function usePulseChime() {
  function playPulseChime() {
    if (typeof window === 'undefined') return

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext
      if (!AudioCtx) return

      const audioCtx = new AudioCtx()
      const osc = audioCtx.createOscillator()
      const gainNode = audioCtx.createGain()

      osc.connect(gainNode)
      gainNode.connect(audioCtx.destination)

      osc.type = 'sine'
      osc.frequency.setValueAtTime(659.25, audioCtx.currentTime) // E5
      gainNode.gain.setValueAtTime(0.12, audioCtx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.1) // A5

      osc.start()
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.3)
      osc.stop(audioCtx.currentTime + 0.3)
    } catch (e) {
      console.log('Audio API blocked / not supported', e)
    }
  }

  return { playPulseChime }
}
