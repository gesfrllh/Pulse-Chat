/**
 * Quick Import Guide
 * Paste di component mu untuk mulai pake reusable components
 */

// ============================================
// OPTION 1: Import dari index.ts (RECOMMENDED)
// ============================================

import {
  // Components
  FormInput,
  Button,
  Alert,
  MessageBubble,
  UserAvatar,
  FormGroup,
  ChatList,
  
  // Composables
  useForm,
  useMessages,
  useChats,
  
  // Utilities
  isValidEmail,
  isValidPassword,
  formatChatTime,
  validateField
} from '@/index'

// ============================================
// OPTION 2: Import langsung dari file
// ============================================

// Components
import FormInput from '@/components/FormInput.vue'
import Button from '@/components/Button.vue'
import Alert from '@/components/Alert.vue'
import MessageBubble from '@/components/MessageBubble.vue'
import UserAvatar from '@/components/UserAvatar.vue'
import FormGroup from '@/components/FormGroup.vue'
import ChatList from '@/components/ChatList.vue'

// Composables
import { useForm } from '@/composables/useForm'
import { useMessages } from '@/composables/useMessages'
import { useChats } from '@/composables/useChats'

// Utilities
import { isValidEmail, formatChatTime } from '@/utils/validators'

// ============================================
// COPY-PASTE: Basic Form Setup
// ============================================

// <script setup lang="ts">
// import { FormInput, Button, Alert, useForm } from '@/index'
// 
// const showError = ref(false)
// 
// const { handleSubmit, loading, errors, getFieldProps } = useForm(
//   { email: '', password: '' },
//   async (values) => {
//     try {
//       // Submit logic here
//     } catch (error: any) {
//       showError.value = true
//     }
//   },
//   (values) => {
//     const errors: Record<string, string> = {}
//     if (!values.email) errors.email = 'Email required'
//     return errors
//   }
// )
// </script>

// ============================================
// COPY-PASTE: Basic Chat Setup
// ============================================

// <script setup lang="ts">
// import { MessageBubble, UserAvatar, Button, useMessages, useChats } from '@/index'
// 
// const { messages, messagesContainer, addMessage } = useMessages()
// const { chats, selectChat, selectedChat } = useChats()
// const newMessage = ref('')
// 
// const sendMessage = () => {
//   addMessage(newMessage.value, true)
//   newMessage.value = ''
// }
// 
// onMounted(() => {
//   loadChats([...]) // Load your chats
// })
// </script>

export default {}
