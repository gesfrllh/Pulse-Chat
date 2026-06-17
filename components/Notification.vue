<template>
  <Teleport to="body">
    <div class="fixed top-5 right-5 z-[9999] flex flex-col gap-3 max-w-sm">
      <TransitionGroup name="notif">
        <div
          v-for="n in notifications"
          :key="n.id"
          :class="[
            'flex items-start gap-3 p-4 pr-3 rounded-xl border shadow-xl backdrop-blur-md transition-all',
            typeStyles[n.type].border,
            typeStyles[n.type].bg
          ]"
        >
          <div :class="['mt-0.5 text-lg flex-shrink-0', typeStyles[n.type].iconColor]">
            <VueIcon :icon="typeStyles[n.type].icon" />
          </div>
          <div class="flex-1 min-w-0">
            <p :class="['text-sm font-bold', typeStyles[n.type].titleColor]">{{ n.title }}</p>
            <p v-if="n.text" :class="['text-xs mt-0.5', typeStyles[n.type].textColor]">{{ n.text }}</p>
          </div>
          <button
            @click="dismiss(n.id)"
            class="flex-shrink-0 text-slate-500 hover:text-slate-300 transition-all text-lg leading-none"
          >
            <VueIcon icon="ph:x" />
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { useNotificationState } from '~/composables/useNotification'

const notifications = useNotificationState()

function dismiss(id: number) {
  const idx = notifications.value.findIndex(n => n.id === id)
  if (idx !== -1) notifications.value.splice(idx, 1)
}

const typeStyles: Record<string, { border: string; bg: string; icon: string; iconColor: string; titleColor: string; textColor: string }> = {
  success: {
    border: 'border-ping-blue/30',
    bg: 'bg-ping-surface/95',
    icon: 'ph:check-circle',
    iconColor: 'text-ping-blue',
    titleColor: 'text-white',
    textColor: 'text-slate-300'
  },
  error: {
    border: 'border-ping-red/30',
    bg: 'bg-ping-surface/95',
    icon: 'ph:x-circle',
    iconColor: 'text-ping-red',
    titleColor: 'text-white',
    textColor: 'text-slate-300'
  },
  info: {
    border: 'border-ping-blue/20',
    bg: 'bg-ping-surface/95',
    icon: 'ph:info',
    iconColor: 'text-ping-blue',
    titleColor: 'text-white',
    textColor: 'text-slate-300'
  },
  warning: {
    border: 'border-ping-purple/30',
    bg: 'bg-ping-surface/95',
    icon: 'ph:warning',
    iconColor: 'text-ping-purple',
    titleColor: 'text-white',
    textColor: 'text-slate-300'
  }
}
</script>

<style scoped>
.notif-enter-active {
  transition: all 0.3s ease-out;
}
.notif-leave-active {
  transition: all 0.2s ease-in;
}
.notif-enter-from {
  opacity: 0;
  transform: translateX(50px) scale(0.95);
}
.notif-leave-to {
  opacity: 0;
  transform: translateX(50px) scale(0.95);
}
</style>
