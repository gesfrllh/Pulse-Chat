<template>
  <div>
    <div class="bg-ping-surface p-8 rounded-xl border border-ping-blueGlow flex flex-col gap-4">
      <div>
        <PulseAnimation title="Pulse" subtitle="Create your account & start chatting" />
        <GoogleButton/>
      </div>
      <div class="flex gap-4 items-center justify-center">
        <span class="w-32 border border-ping-blueGlow"></span>
        <span class="text-gray-500 text-xs font-semibold">OR REGISTER WITH EMAIL</span>
        <span class="w-32 border border-ping-blueGlow"></span>
      </div>
      <form @submit.prevent="handleRegister" class="flex flex-col gap-6">
        <FormInput v-model="form.email" placeholder="you@example.com" label="EMAIL" icon="ph:envelope-simple" />
        <FormInput v-model="form.username" placeholder="Choose a username" label="USERNAME" icon="ph:user" />
        <FormInput v-model="form.displayName" placeholder="How others see you" label="DISPLAY NAME" icon="ph:identification-badge" />
        <FormInput v-model="form.password" placeholder="Min 6 characters" label="PASSWORD" type="password" icon="ph:lock" />
        <div class="py-2">
          <Button type="submit">Create Account</Button>
        </div>
      </form>
      <div class="text-[10px] flex gap-2 items-center justify-center">
        <span class="text-gray-400">Already have an account?</span>
        <NuxtLink to="/" class="font-bold hover:underline text-ping-blue hover:text-sky-400 transition-all">Sign in</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import PulseAnimation from '../PulseAnimation.vue';
import GoogleButton from '../GoogleButton.vue';
import FormInput from '../FormInput.vue';
import Button from '../Button.vue';
import type { RegisterPayload } from '../../types/auth.ts';


const {register} = useAuth()

const form: RegisterPayload = reactive({
  email: '',
  password: '',
  username: '',
  displayName: ''
})

const handleRegister = async () => {
  const success = await register({ ...form })

  if (success) {
    useNotif({ type: 'success', title: 'Sukses', text: 'Akun berhasil dibuat' })
    navigateTo('/')
  } else {
    useNotif({ type: 'error', title: 'Gagal', text: 'Registrasi gagal, coba lagi' })
  }
}
</script>
