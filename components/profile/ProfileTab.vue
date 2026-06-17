<script setup lang="ts">
import { ref, nextTick } from 'vue'
import { useProfileStore } from '~/stores/profile'
import { useAuthStore } from '~/stores/auth'
import { useModals } from '~/composables/useModals'

const profile = useProfileStore()
const auth = useAuthStore()
const { open } = useModals()

const editingName = ref(false)
const editingBio = ref(false)
const nameBuffer = ref(profile.displayName)
const bioBuffer = ref(profile.mood)
const nameInput = ref<HTMLInputElement>()

function onStatusChange(e: Event) {
  const value = (e.target as HTMLSelectElement).value as 'Available' | 'Busy'
  profile.updateStatus(value)
}

function startEditName() {
  nameBuffer.value = profile.displayName
  editingName.value = true
  nextTick(() => nameInput.value?.focus())
}

function saveName() {
  if (nameBuffer.value.trim()) {
    profile.displayName = nameBuffer.value.trim()
  }
  editingName.value = false
}

function cancelEditName() {
  editingName.value = false
}

function startEditBio() {
  bioBuffer.value = profile.mood
  editingBio.value = true
}

function saveBio() {
  if (bioBuffer.value.trim()) {
    profile.updateMood(bioBuffer.value.trim())
  }
  editingBio.value = false
}

function cancelEditBio() {
  editingBio.value = false
}

function logout() {
  auth.logout()
}
</script>

<template>
  <div class="flex flex-col h-full w-full overflow-hidden">
    <div class="p-4 border-b border-white/5 bg-black/10 flex-shrink-0 flex items-center justify-between">
      <h2 class="font-bold text-xs text-slate-200">Profile</h2>
      <button
        class="text-slate-400 hover:text-slate-200 bg-white/5 hover:bg-white/10 p-1.5 rounded-lg transition-all"
        title="Settings"
      >
        <VueIcon icon="ph-gear-six" class="text-sm" />
      </button>
    </div>

    <div class="flex-grow overflow-y-auto">
      <div class="flex flex-col items-center py-8 px-4 border-b border-white/5">
        <div class="relative w-20 h-20 mb-3.5 group cursor-pointer">
          <img
            class="w-full h-full rounded-2xl object-cover border-2 border-ping-blue/50 group-hover:border-ping-blue transition-all duration-300"
            :src="profile.avatar"
            alt="Avatar"
          >
          <span
            class="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-ping-surface"
            :class="profile.isOnline ? 'bg-emerald-500' : 'bg-rose-500'"
          />
          <div
            class="absolute inset-0 bg-black/40 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          >
            <VueIcon icon="ph-camera" class="text-white text-lg" />
          </div>
        </div>

        <div v-if="!editingName" class="flex items-center gap-2 mb-1">
          <h3 class="font-bold text-sm text-slate-100">{{ profile.displayName }}</h3>
          <button
            class="text-slate-500 hover:text-sky-400 transition-all p-0.5"
            title="Edit name"
            @click="startEditName"
          >
            <VueIcon icon="ph-pencil-simple-line" class="text-xs" />
          </button>
        </div>
        <div v-else class="flex items-center gap-2 mb-1">
          <input
            ref="nameInput"
            v-model="nameBuffer"
            class="bg-ping-surfaceLight border border-white/10 rounded-lg px-2.5 py-1 text-sm font-bold text-slate-100 outline-none focus:border-ping-blue w-44 text-center"
            @keyup.enter="saveName"
            @keyup.escape="cancelEditName"
          />
          <button class="text-emerald-400 hover:text-emerald-300 p-0.5" @click="saveName">
            <VueIcon icon="ph-check" class="text-xs" />
          </button>
          <button class="text-rose-400 hover:text-rose-300 p-0.5" @click="cancelEditName">
            <VueIcon icon="ph-x" class="text-xs" />
          </button>
        </div>

        <span
          class="bg-sky-500/10 text-sky-400 text-[9px] font-bold px-2 py-0.5 rounded border border-sky-500/20 cursor-pointer hover:bg-sky-500/20 transition-all mb-1"
          @click="open('qr')"
        >
          PIN: {{ profile.pin }}
        </span>

        <span v-if="auth.user?.profile?.username" class="text-[10px] text-slate-500 font-medium">
          @{{ auth.user.profile.username }}
        </span>
      </div>

      <div class="px-4 py-3.5 border-b border-white/5">
        <label class="text-[9px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Status</label>
        <select
          class="bg-ping-surfaceLight border border-white/5 rounded-lg px-3 py-2 text-xs text-slate-300 font-bold outline-none w-full cursor-pointer focus:ring-1 focus:ring-ping-blue appearance-none"
          :value="profile.status"
          @change="onStatusChange"
        >
          <option class="bg-ping-surface text-slate-300" value="Available">Available</option>
          <option class="bg-ping-surface text-slate-300" value="Busy">Busy</option>
        </select>
      </div>

      <div class="px-4 py-3.5 border-b border-white/5">
        <div class="flex items-center justify-between mb-1.5">
          <label class="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Bio</label>
          <button
            v-if="!editingBio"
            class="text-slate-500 hover:text-sky-400 transition-all p-0.5"
            title="Edit bio"
            @click="startEditBio"
          >
            <VueIcon icon="ph-pencil-simple-line" class="text-xs" />
          </button>
        </div>
        <div v-if="!editingBio">
          <p v-if="profile.mood" class="text-xs text-slate-400 italic leading-relaxed">
            {{ profile.mood }}
          </p>
          <p v-else class="text-xs text-slate-600 italic">No bio set yet.</p>
        </div>
        <div v-else class="flex flex-col gap-2">
          <textarea
            v-model="bioBuffer"
            class="bg-ping-surfaceLight border border-white/10 rounded-lg px-3 py-2 text-xs text-slate-300 outline-none focus:border-ping-blue resize-none h-20"
            placeholder="Write something about yourself..."
          />
          <div class="flex gap-2 justify-end">
            <button
              class="text-[10px] font-bold px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-all"
              @click="saveBio"
            >
              Save
            </button>
            <button
              class="text-[10px] font-bold px-3 py-1 rounded-lg bg-white/5 text-slate-400 hover:bg-white/10 transition-all"
              @click="cancelEditBio"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>

      <div class="px-4 py-4 space-y-2">
        <button
          class="w-full flex items-center gap-3 bg-ping-surface border border-white/5 rounded-xl px-4 py-3 text-slate-300 hover:bg-white/5 transition-all text-xs font-bold group"
          @click="open('qr')"
        >
          <VueIcon icon="ph-qr-code" class="text-ping-blue text-base" />
          Show my QR Code
          <VueIcon icon="ph-caret-right" class="ml-auto text-slate-500 group-hover:text-slate-300 transition-all" />
        </button>
        <button
          class="w-full flex items-center gap-3 bg-ping-surface border border-white/5 rounded-xl px-4 py-3 text-rose-400 hover:bg-rose-500/10 transition-all text-xs font-bold group"
          @click="logout"
        >
          <VueIcon icon="ph-sign-out" class="text-base" />
          Sign Out
          <VueIcon icon="ph-caret-right" class="ml-auto text-rose-500/50 group-hover:text-rose-400 transition-all" />
        </button>
      </div>
    </div>
  </div>
</template>
