/**
 * Contoh-contoh penggunaan reusable components & composables
 */

// ============================================
// Contoh 1: Form dengan validation
// ============================================

// pages/example-form.vue
/*
<template>
  <div class="max-w-md mx-auto p-4">
    <h1 class="text-2xl font-bold mb-6">Create Profile</h1>
    
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <FormInput
        v-bind="getFieldProps('fullName')"
        label="Full Name"
        placeholder="John Doe"
        required
      />

      <FormInput
        v-bind="getFieldProps('email')"
        label="Email"
        type="email"
        placeholder="john@example.com"
        required
      />

      <FormInput
        v-bind="getFieldProps('bio')"
        label="Bio"
        placeholder="Tell us about yourself"
        :error="errors.bio"
        hint="Max 200 characters"
      />

      <Alert
        v-model="showSuccess"
        type="success"
        title="Success!"
        message="Profile created successfully"
      />

      <Button
        type="submit"
        :loading="loading"
        label="Create Profile"
        size="md"
        class="w-full"
      />
    </form>
  </div>
</template>

<script setup lang="ts">
const showSuccess = ref(false)

const validateProfile = (values: any) => {
  const errors: Record<string, string> = {}
  
  if (!values.fullName) errors.fullName = 'Full name is required'
  if (!values.email) errors.email = 'Email is required'
  if (values.bio && values.bio.length > 200) {
    errors.bio = 'Bio must be less than 200 characters'
  }
  
  return errors
}

const { handleSubmit, loading, errors, getFieldProps, reset } = useForm(
  { fullName: '', email: '', bio: '' },
  async (values) => {
    // Submit to API
    await new Promise(r => setTimeout(r, 1000)) // Simulate API call
    showSuccess.value = true
    reset()
  },
  validateProfile
)
</script>
*/

// ============================================
// Contoh 2: Chat dengan messages
// ============================================

// components/ChatRoom.vue
/*
<template>
  <div class="flex flex-col h-screen">
    <!-- Header -->
    <div class="bg-white border-b p-4">
      <div class="flex items-center gap-3">
        <UserAvatar :name="chatName" />
        <div>
          <h2 class="font-semibold">{{ chatName }}</h2>
          <p class="text-sm text-gray-500">Online</p>
        </div>
      </div>
    </div>

    <!-- Messages -->
    <div ref="messagesContainer" class="flex-1 overflow-y-auto p-4 space-y-3">
      <MessageBubble
        v-for="msg in messages"
        :key="msg.id"
        :message="msg.text"
        :time="msg.time"
        :isOwn="msg.isOwn"
      />
    </div>

    <!-- Input -->
    <div class="bg-white border-t p-4">
      <form @submit.prevent="sendMessage" class="flex gap-2">
        <input
          v-model="inputText"
          type="text"
          placeholder="Type message..."
          class="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
        <Button
          type="submit"
          :disabled="!inputText.trim()"
          label="Send"
        />
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  chatName: string
}>()

const inputText = ref('')
const { messages, messagesContainer, addMessage } = useMessages()

const sendMessage = () => {
  addMessage(inputText.value, true)
  inputText.value = ''
}

onMounted(() => {
  messages.value = [
    { id: '1', text: 'Hi there!', isOwn: false, time: '10:00 AM' },
    { id: '2', text: 'Hey! How are you?', isOwn: true, time: '10:01 AM' }
  ]
})
</script>
*/

// ============================================
// Contoh 3: Chat List dengan selection
// ============================================

// pages/chats.vue
/*
<template>
  <div class="flex h-screen">
    <!-- Chat List -->
    <div class="w-80 bg-white border-r overflow-y-auto">
      <div class="p-4 border-b">
        <h1 class="text-xl font-bold">Messages</h1>
      </div>
      <ChatList
        :chats="chats"
        :selectedId="selectedChatId"
        @select="selectChat"
      />
    </div>

    <!-- Chat Room -->
    <div class="flex-1">
      <ChatRoom
        v-if="selectedChat"
        :chatName="selectedChat.name"
      />
      <div v-else class="flex items-center justify-center h-full text-gray-500">
        Select a chat to start messaging
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { chats, selectedChatId, selectedChat, selectChat, loadChats } = useChats()

onMounted(() => {
  loadChats([
    {
      id: '1',
      name: 'Alice',
      lastMessage: 'See you later!',
      time: '10:02 AM',
      isOnline: true,
      color: 'bg-pink-500'
    },
    {
      id: '2',
      name: 'Bob',
      lastMessage: 'Sounds good 👍',
      time: '9:45 AM',
      isOnline: false,
      color: 'bg-blue-500'
    }
  ])
  
  selectChat('1')
})
</script>
*/

// ============================================
// Contoh 4: Custom component dengan reusable components
// ============================================

// components/UserCard.vue
/*
<template>
  <div class="bg-white rounded-lg p-4 shadow">
    <div class="flex items-center gap-3 mb-4">
      <UserAvatar :name="user.name" size="lg" />
      <div>
        <h3 class="font-semibold">{{ user.name }}</h3>
        <p class="text-sm text-gray-500">{{ user.email }}</p>
      </div>
    </div>
    <p class="text-sm text-gray-600 mb-4">{{ user.bio }}</p>
    <div class="flex gap-2">
      <Button variant="primary" label="Follow" />
      <Button variant="secondary" label="Message" />
    </div>
  </div>
</template>

<script setup lang="ts">
interface User {
  id: string
  name: string
  email: string
  bio: string
}

defineProps<{
  user: User
}>()
</script>
*/

// ============================================
// Contoh 5: Advanced Form dengan nested fields
// ============================================

// components/AddressForm.vue
/*
<template>
  <FormGroup label="Address Information" required>
    <div class="space-y-4">
      <FormInput
        v-bind="getFieldProps('street')"
        label="Street"
        placeholder="123 Main St"
        required
      />
      
      <div class="grid grid-cols-2 gap-4">
        <FormInput
          v-bind="getFieldProps('city')"
          label="City"
          placeholder="New York"
          required
        />
        <FormInput
          v-bind="getFieldProps('zip')"
          label="ZIP Code"
          placeholder="10001"
          required
        />
      </div>
    </div>
  </FormGroup>
</template>

<script setup lang="ts">
const { getFieldProps } = defineProps<{
  getFieldProps: Function
}>()
</script>
*/

// ============================================
// Contoh 6: Menggunakan validators utility
// ============================================

// Dalam composable atau component
/*
import {
  isValidEmail,
  isValidPassword,
  getPasswordStrength,
  validateField
} from '~/utils/validators'

// Validate email
if (!isValidEmail(email)) {
  errors.email = 'Invalid email format'
}

// Validate password
const strength = getPasswordStrength(password)
// Outputs: 'weak' | 'medium' | 'strong'

// Validate field dengan options
const error = validateField(name, {
  required: true,
  minLength: 3,
  maxLength: 50
})
*/

export default {}
