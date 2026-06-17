import { reactive } from 'vue'

export type ModalId = 'invite' | 'qr' | 'poll' | 'createRoom'

const state = reactive<Record<ModalId, boolean>>({
  invite: false,
  qr: false,
  poll: false,
  createRoom: false,
})

/**
 * Shared modal visibility state across the app (singleton).
 */
export function useModals() {
  function open(id: ModalId) {
    state[id] = true
  }
  function close(id: ModalId) {
    state[id] = false
  }
  function isOpen(id: ModalId) {
    return state[id]
  }

  return { state, open, close, isOpen }
}
