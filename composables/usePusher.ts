import Pusher from 'pusher-js'

let pusherInstance: Pusher | null = null

const isConnected = ref(false)
const connectionError = ref<string | null>(null)

function getPusher() {
  if (typeof window === 'undefined') return null

  if (pusherInstance) return pusherInstance

  const config = useRuntimeConfig()

  pusherInstance = new Pusher(config.public.pusherKey, {
    cluster: config.public.pusherCluster,
    forceTLS: true,
  })

  pusherInstance.connection.bind('connected', () => {
    isConnected.value = true
  })

  pusherInstance.connection.bind('disconnected', () => {
    isConnected.value = false
  })

  pusherInstance.connection.bind('error', (err: any) => {
    connectionError.value = err?.error?.message ?? 'Pusher connection error'
  })

  return pusherInstance
}

export function usePusher() {
  function subscribe(channelName: string) {
    const pusher = getPusher()
    if (!pusher) return null
    return pusher.subscribe(channelName)
  }

  function bind(
    channelName: string,
    event: string,
    callback: (data: any) => void,
  ) {
    const pusher = getPusher()
    if (!pusher) return

    const channel = pusher.channel(channelName) ?? pusher.subscribe(channelName)
    channel.bind(event, callback)
  }

  function unbind(channelName: string, event: string) {
    const pusher = getPusher()
    if (!pusher) return

    const channel = pusher.channel(channelName)
    if (channel) {
      channel.unbind(event)
    }
  }

  function unsubscribe(channelName: string) {
    const pusher = getPusher()
    if (!pusher) return

    const channel = pusher.channel(channelName)
    if (channel) {
      channel.unbind_all()
    }
    pusher.unsubscribe(channelName)
  }

  return {
    subscribe,
    bind,
    unbind,
    unsubscribe,
    isConnected,
    connectionError,
  }
}
