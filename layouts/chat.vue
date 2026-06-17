<template>
  <div class="flex h-screen bg-gray-100">
    <aside class="w-80 bg-white border-r border-gray-200 flex flex-col">
      <div class="p-4 border-b border-gray-200 flex items-center justify-between">
        <h2 class="text-lg font-semibold text-gray-800">Chats</h2>
        <button
          @click="handleLogout"
          class="text-xs text-gray-400 hover:text-red-500 transition"
        >
          Logout
        </button>
      </div>
      <div class="flex-1 overflow-y-auto p-2">
        <ChatList />
      </div>
      <div class="p-4 border-t border-gray-200 fixed bottom-0 w-80 bg-white">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center text-white font-semibold">
            {{ user?.avatar || '?' }}
          </div>
          <div>
            <p class="text-sm font-medium text-gray-800">{{ user?.displayName }}</p>
            <p class="text-xs text-green-500">Online</p>
          </div>
        </div>
      </div>
    </aside>

    <main class="flex-1 flex flex-col">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const { user, logout } = useAuth()

function handleLogout() {
  logout()
}
</script>
