import Pusher from 'pusher-js'

let pusherInstance: Pusher | null = null
const channels = new Map<string, Pusher.Channel>()

const isConnected = ref(false)
const connectionError = ref<string | null>(null)

function getPusher() {
  if (typeof window === 'undefined') return null

  if (pusherInstance) {
    return pusherInstance
  }

  const config = useRuntimeConfig()
  const token = useCookie('access-token')

  pusherInstance = new Pusher(
    config.public.pusherKey,
    {
      cluster: config.public.pusherCluster,

      authEndpoint: `${config.public.apiBase}/chat/pusher/auth`,

      auth: {
        headers: {
          Authorization: `Bearer ${token.value}`
        }
      }
    }
  )

  pusherInstance.connection.bind('connected', () => {
    isConnected.value = true
  })

  pusherInstance.connection.bind('disconnected', () => {
    isConnected.value = false
  })

  pusherInstance.connection.bind('error', (err: any) => {
    connectionError.value =
      err?.error?.message ??
      'Pusher connection error'
  })

  return pusherInstance
}

export function usePusher() {
  const subscribe = (channelName: string) => {
    const pusher = getPusher()

    if (!pusher) return null

    if (!channels.has(channelName)) {
      channels.set(
        channelName,
        pusher.subscribe(channelName)
      )
    }

    return channels.get(channelName)!
  }

  const bind = (
    channelName: string,
    event: string,
    callback: (data: any) => void
  ) => {
    const channel = subscribe(channelName)

    if (!channel) return

    channel.bind(event, callback)
  }

  const unsubscribe = (channelName: string) => {
    const pusher = getPusher()

    if (!pusher) return

    pusher.unsubscribe(channelName)
    channels.delete(channelName)
  }

  return {
    subscribe,
    bind,
    unsubscribe,
    isConnected,
    connectionError
  }
}