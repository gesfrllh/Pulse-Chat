import { ref } from 'vue'

export interface Notif {
  id: number
  title: string
  type: 'success' | 'error' | 'info' | 'warning'
  text: string
}

const notifications = ref<Notif[]>([])
let nextId = 0

export function useNotif({ title, type = 'info', text }: { title: string; type?: Notif['type']; text?: string }) {
  const id = nextId++
  notifications.value.push({ id, title, type, text: text || '' })

  setTimeout(() => {
    const idx = notifications.value.findIndex(n => n.id === id)
    if (idx !== -1) notifications.value.splice(idx, 1)
  }, 4000)
}

export function useNotificationState() {
  return notifications
}
