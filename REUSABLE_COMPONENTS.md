# Reusable Components & Composables Guide

## 📦 Reusable Components

### FormInput
Input field yang reusable dengan validasi, error, dan hint.

**Props:**
- `modelValue` (string) - Nilai input
- `label` (string) - Label input
- `type` (string) - Tipe input (text, email, password, dll)
- `placeholder` (string) - Placeholder text
- `error` (string) - Pesan error
- `hint` (string) - Hint text di bawah input
- `required` (boolean) - Apakah field wajib
- `disabled` (boolean) - Disable input
- `minLength` (number) - Minimal panjang karakter

**Usage:**
```vue
<FormInput
  v-model="email"
  label="Email"
  type="email"
  placeholder="you@example.com"
  :error="errors.email"
  required
/>
```

### Button
Button reusable dengan berbagai variant dan size.

**Props:**
- `type` (button | submit | reset) - Tipe button
- `variant` (primary | secondary | danger | ghost) - Variant warna
- `size` (sm | md | lg) - Ukuran button
- `disabled` (boolean) - Disable button
- `loading` (boolean) - Loading state
- `label` (string) - Text button

**Usage:**
```vue
<Button
  type="submit"
  variant="primary"
  size="md"
  :loading="isLoading"
  label="Submit"
/>
```

### Alert
Alert/notification component untuk menampilkan pesan.

**Props:**
- `modelValue` (boolean) - Show/hide alert
- `type` (error | success | warning | info) - Tipe alert
- `message` (string) - Pesan utama
- `title` (string) - Judul alert
- `closable` (boolean) - Bisa ditutup

**Usage:**
```vue
<Alert
  v-model="showError"
  type="error"
  title="Error"
  message="Something went wrong"
  closable
/>
```

### MessageBubble
Component untuk menampilkan message bubble di chat.

**Props:**
- `message` (string) - Isi message
- `time` (string) - Waktu message
- `isOwn` (boolean) - Apakah message dari user

**Usage:**
```vue
<MessageBubble
  message="Hello!"
  time="10:00 AM"
  :isOwn="true"
/>
```

### UserAvatar
Component untuk menampilkan avatar user dengan initial nama.

**Props:**
- `name` (string) - Nama user
- `size` (sm | md | lg | xl) - Ukuran avatar
- `bgColor` (string) - Warna background

**Usage:**
```vue
<UserAvatar
  name="John Doe"
  size="md"
  bgColor="bg-blue-500"
/>
```

### FormGroup
Wrapper untuk group form elements dengan label.

**Props:**
- `label` (string) - Label group
- `required` (boolean) - Apakah wajib
- `id` (string) - ID attribute

**Usage:**
```vue
<FormGroup label="Personal Information" required>
  <FormInput v-model="name" placeholder="Your name" />
</FormGroup>
```

---

## 🪝 Reusable Composables

### useForm
Composable untuk handle form logic dengan validasi.

**Functions:**
- `updateField(name, value)` - Update field value
- `setFieldTouched(name)` - Mark field as touched
- `setError(name, error)` - Set error untuk field
- `setErrors(errors)` - Set multiple errors
- `reset()` - Reset form ke initial values
- `handleSubmit()` - Handle form submission
- `getFieldProps(name)` - Get props untuk bind ke input

**Usage:**
```vue
<script setup>
const validateForm = (values) => {
  const errors = {}
  if (!values.email) errors.email = 'Email required'
  return errors
}

const {
  values,
  errors,
  loading,
  handleSubmit,
  getFieldProps
} = useForm(
  { email: '', password: '' },
  async (values) => {
    // Submit logic
  },
  validateForm
)
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <FormInput v-bind="getFieldProps('email')" label="Email" />
    <Button type="submit" :loading="loading" label="Submit" />
  </form>
</template>
```

### useMessages
Composable untuk handle chat messages.

**Functions:**
- `addMessage(text, isOwn)` - Tambah message baru
- `scrollToBottom()` - Scroll ke bawah messages
- `clearMessages()` - Hapus semua messages
- `removeMessage(id)` - Hapus message by ID
- `loadMessages(messages)` - Load array of messages

**Usage:**
```vue
<script setup>
const {
  messages,
  messagesContainer,
  addMessage,
  scrollToBottom,
  clearMessages
} = useMessages()

function handleSendMessage() {
  addMessage(inputText.value, true)
  inputText.value = ''
}
</script>

<template>
  <div ref="messagesContainer" class="messages-container">
    <MessageBubble
      v-for="msg in messages"
      :key="msg.id"
      :message="msg.text"
      :time="msg.time"
      :isOwn="msg.isOwn"
    />
  </div>
  <form @submit.prevent="handleSendMessage">
    <input v-model="inputText" placeholder="Type message..." />
    <Button type="submit" label="Send" />
  </form>
</template>
```

### useChats
Composable untuk handle chat list dan selection.

**Functions:**
- `selectChat(id)` - Select chat by ID
- `addChat(chat)` - Tambah chat baru
- `updateChat(id, updates)` - Update chat
- `removeChat(id)` - Hapus chat
- `loadChats(chats)` - Load array of chats

**Usage:**
```vue
<script setup>
const {
  chats,
  selectedChat,
  selectedChatId,
  selectChat,
  loadChats
} = useChats()

onMounted(() => {
  loadChats([
    { id: '1', name: 'Alice', lastMessage: 'Hi!', time: '10:00 AM' },
    { id: '2', name: 'Bob', lastMessage: 'Hey!', time: '9:45 AM' }
  ])
})
</script>

<template>
  <ChatList
    :chats="chats"
    :selectedId="selectedChatId"
    @select="selectChat"
  />
</template>
```

---

## 📁 Folder Structure

```
components/
  ├── FormInput.vue      ✅ Reusable input component
  ├── Button.vue         ✅ Reusable button component
  ├── Alert.vue          ✅ Reusable alert component
  ├── MessageBubble.vue  ✅ Reusable message bubble
  ├── UserAvatar.vue     ✅ Reusable user avatar
  ├── FormGroup.vue      ✅ Reusable form group wrapper
  └── ChatList.vue       ✅ Chat list component

composables/
  ├── useForm.ts         ✅ Form logic composable
  ├── useMessages.ts     ✅ Message logic composable
  ├── useChats.ts        ✅ Chat list logic composable
  └── useAuth.ts         (Already exists)

pages/
  ├── register.vue       ✅ Refactored dengan reusable components
  ├── chat.vue          ✅ Refactored dengan reusable components
  └── index.vue
```

---

## 🎯 Best Practices

1. **Selalu gunakan reusable components** untuk UI yang repeated
2. **Extract logic ke composables** untuk reusability
3. **Pass data via props**, bukan hardcode di component
4. **Emit events** untuk communicate back ke parent
5. **Gunakan TypeScript interfaces** untuk props validation
6. **Keep components small dan focused** pada satu tanggung jawab

---

## 🚀 Next Steps

1. ✅ Create reusable components (FormInput, Button, Alert, MessageBubble, UserAvatar, FormGroup)
2. ✅ Create reusable composables (useForm, useMessages, useChats)
3. ✅ Refactor register.vue
4. ✅ Refactor chat.vue
5. ✅ Refactor ChatList.vue
6. ⏳ Create layout components (Header, Sidebar, etc)
7. ⏳ Create utility functions (validators, formatters)
8. ⏳ Add unit tests untuk components & composables
