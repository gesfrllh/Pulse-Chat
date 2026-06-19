<script setup lang="ts">
import { onMounted } from 'vue'
import type { ContactFilter } from '~/types'
import { useContactsStore } from '~/stores/contacts'
import ContactListItem from './ContactListItem.vue'

const contacts = useContactsStore()

const emit = defineEmits<{
  (e: 'chat-started', roomId: string): void
}>()

const user = computed(() => (
  contacts.connections.map((c) => c.contact)
))

onMounted(() => {
  contacts.fetchConnections()
})

const filters: { id: ContactFilter; label: string }[] = [
  { id: 'ALL', label: 'All' },
  { id: 'CONNECTION', label: 'Conn' },
  { id: 'CIRCLE', label: 'Circle' },
  { id: 'INNER_CIRCLE', label: 'Inner' },
]
</script>

<template>
  <div class="flex flex-col h-full w-full overflow-hidden">
    <div class="p-4 border-b border-white/5 bg-black/10 flex-shrink-0">
      <h2 class="font-bold text-xs text-slate-200 mb-2.5 hidden lg:block">Contacts & Circles</h2>
      <div class="flex gap-1">
        <button
          v-for="f in filters"
          :key="f.id"
          class="flex-grow py-1 text-[9px] font-bold rounded-lg border transition-all"
          :class="contacts.filter === f.id
            ? 'bg-ping-blue text-white border-ping-blue'
            : 'border-white/5 text-slate-400'"
          @click="contacts.setFilter(f.id)"
        >
          {{ f.label }}
        </button>
      </div>
    </div>
    <div class="flex-grow overflow-y-auto">
      <ContactListItem
        v-for="(v, k) in user"
        :key="k"
        :user="v"
        @chat-started="(roomId) => emit('chat-started', roomId)"
      />
    </div>
  </div>
</template>
