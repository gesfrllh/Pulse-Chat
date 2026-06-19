<script setup lang="ts">
import { ref } from 'vue'
import { useChatStore } from '~/stores/chat'

import AppNav, { type TabName } from '~/components/layout/AppNav.vue'
import MobileProfileHeader from '~/components/layout/MobileProfileHeader.vue'
import ChatList from '~/components/chat/ChatList.vue'
import ConversationView from '~/components/chat/ConversationView.vue'
import ContactList from '~/components/contacts/ContactList.vue'
import FeedsTab from '~/components/feeds/FeedsTab.vue'
import InvitesTab from '~/components/invites/InvitesTab.vue'
import StoryViewer from '~/components/feeds/StoryViewer.vue'
import InviteModal from '~/components/modals/InviteModal.vue'
import QrModal from '~/components/modals/QrModal.vue'
import PollModal from '~/components/modals/PollModal.vue'
import CreateRoomModal from '~/components/modals/CreateRoomModal.vue'

const chat = useChatStore()

const activeTab = ref<TabName>('Chats')
const conversationOpenMobile = ref(false)

function changeTab(tab: TabName) {
  activeTab.value = tab
  conversationOpenMobile.value = false
}

function openConversation(item: string) {
  conversationOpenMobile.value = true
  chat.setActiveRoom(item)
  // On mobile, jump back to the Chats tab context for a conversation
  // started from Contacts.
  activeTab.value = 'Chats'
}

function closeConversation() {
  conversationOpenMobile.value = false
}
</script>

<template>

  <div class="h-screen w-screen overflow-hidden bg-[#0a0d15] flex flex-col lg:flex-row">
    <AppNav :active="activeTab" @change="changeTab" />
    <MobileProfileHeader class="order-1" />
    <section
      class="order-1 lg:order-2 flex-1 lg:flex-none lg:w-72 bg-[#0e131d] lg:border-r border-white/5 flex flex-col overflow-hidden min-h-0"
      :class="conversationOpenMobile ? 'hidden lg:flex' : 'flex'"
    >
    <ProfileTab v-if="activeTab === 'Profile'" />
    <ChatList v-else-if="activeTab === 'Chats'" @select="openConversation" />
      <ContactList v-else-if="activeTab === 'Contacts'" @chat-started="openConversation" />
      <FeedsTab v-else-if="activeTab === 'Feeds'" />
      <InvitesTab v-else-if="activeTab === 'Invitations'" />
    </section>

    <section
      class="order-1 lg:order-3 flex-1 bg-ping-base overflow-hidden min-h-0 flex flex-col"
      :class="conversationOpenMobile ? 'flex' : 'hidden lg:flex'"
    >
      <ConversationView v-if="chat.activeRoomId" :show-back="true" @close="closeConversation" />

      <div v-else class="flex-grow flex flex-col justify-center items-center text-center p-6 text-slate-500 font-medium">
        <i class="ph ph-chat-circle text-5xl text-slate-600 mb-2" />
        <h3 class="text-slate-300 font-bold text-xs">Select a Conversation</h3>
        <p class="text-[11px] text-slate-500 max-w-xs mt-1">Choose an active room from Chats list, or select a contact and click chat icon to begin.</p>
      </div>
    </section>

    <!-- Global overlays -->
    <StoryViewer />
    <InviteModal />
    <QrModal />
    <PollModal />
    <CreateRoomModal @created="openConversation" />
  </div>
</template>
