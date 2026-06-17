<template>
  <div>
    <div v-for="(v, k) in SideItem">
      <div :key="k">
        <VueIcon :icon="v.icon"/>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface sidebar {
  title: string,
  link: string,
  icon: string
}


const SideItem: sidebar[] = [
  {
    title: 'Profile',
    link: '/profile',
    icon: ''
  },{
    title: 'Chat',
    link: '/chat',
    icon: 'mdi:chat-outline'
  },{
    title: 'Contact',
    link: '/contact',
    icon: 'fluent-mdl2:contact-list'
  },{
    title: 'Invitations',
    link: '/invitations',
    icon: 'material-symbols:mail-outline-rounded'
  },
]

</script>