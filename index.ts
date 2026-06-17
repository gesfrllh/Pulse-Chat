/**
 * Central export file untuk semua reusable components & composables
 * Import dari sini untuk kemudahan dan consistency
 */

// Components
export { default as FormInput } from './components/FormInput.vue'
export { default as Button } from './components/Button.vue'
export { default as Alert } from './components/Alert.vue'
export { default as MessageBubble } from './components/MessageBubble.vue'
export { default as UserAvatar } from './components/UserAvatar.vue'
export { default as FormGroup } from './components/FormGroup.vue'
export { default as ChatList } from './components/ChatList.vue'

// Composables
export { useForm } from './composables/useForm'
export type { } from './composables/useForm'

export { useMessages } from './composables/useMessages'
export type { ChatMessage } from './composables/useMessages'

export { useChats } from './composables/useChats'
export type { ChatItem } from './composables/useChats'

export { useAuth } from './composables/useAuth'

// Utilities
export {
  isValidEmail,
  isValidUsername,
  isValidPassword,
  getPasswordStrength,
  formatChatTime,
  formatMessageDate,
  truncateText,
  getInitials,
  generateColorFromName,
  validateField,
  type ValidateOptions
} from './utils/validators'
