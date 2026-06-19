<template>
  <div>
    <div class="bg-ping-surface p-8 rounded-xl border border-ping-blueGlow flex flex-col gap-4">
      <div>
        <PulseAnimation title="Pulse" subtitle="Sign in to your circles & conversations" />
        <GoogleButton/>
      </div>
      <div class="flex gap-4 items-center justify-center">
        <span class="w-32 border border-ping-blueGlow"></span>
        <span class="text-gray-500 text-xs font-semibold">OR SIGN WITH PIN</span>
        <span class="w-32 border border-ping-blueGlow"></span>
      </div>
      <form @submit.prevent="handleLogin" class="flex flex-col gap-6">
        <FormInput v-model="form.email as string" placeholder="Email or PIN" label="EMAIL OR 8-DIGIT PIN" icon="ph:push-pin-simple"/>
        <FormInput v-model="form.password" placeholder="Password" label="Password" type="password" icon="ph:lock" link="/forgot" link-text="Forgot ?"/>
        <div class="py-4">
          <Button type="submit">
          <PulseAnimation v-if="loading" title="" subtitle=""/>
            <span v-else >Sign in</span>
          </Button>
        </div>
      </form>
      <div class="text-[10px] flex gap-2 items-center justify-center">
        <span class="text-gray-400">New to Pulse?</span><NuxtLink to="/register" class=" font-bold hover:underline text-ping-blue hover:text-sky-400 transition-all">Create an Account</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import PulseAnimation from '../PulseAnimation.vue';
import GoogleButton from '../GoogleButton.vue';
import FormInput from '../FormInput.vue';
import Button from '../Button.vue';
import type { LoginPayload } from '~/types/types_claude/api-types.js';
// import type { LoginPayload } from '~/types/auth.js';

const {login, error, loading}= useAuth()

const form: LoginPayload = reactive({
  email: '',
  password: ''
})

const handleLogin = async () => {
  const res = await login({...form})
  if(res) {
    useNotif({ type: 'success', title: 'Sukses', text: 'Login berhasil!' })
    navigateTo('/manage/chat')
  } else {
    useNotif({ type: 'error', title: 'Gagal', text: 'Login Gagal, Coba lagi' })
  }
}
</script>