import { type Ref } from 'vue'

/**
 * Briefly toggles the `animate-shake` class on the given element ref.
 * Used for Pulse Alert feedback.
 */
export function useShake(target: Ref<HTMLElement | null | undefined>) {
  function shake(duration = 400) {
    const el = target.value
    if (!el) return

    el.classList.add('animate-shake')
    setTimeout(() => {
      el.classList.remove('animate-shake')
    }, duration)
  }

  return { shake }
}
