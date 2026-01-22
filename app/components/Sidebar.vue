<template>
  <div></div>
</template>
<script setup>
const store = useGeneralStore()
const sidebarStats = computed(() => store.sidebarOpened)
const toggleSidebar = () => {
  store.toggleSidebar(!sidebarStats.value)
}
</script>