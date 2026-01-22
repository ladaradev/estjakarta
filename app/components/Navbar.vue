<template>
  <nav class="w-full absolute top-0 h-fit bg-[#6A1019] flex justify-between items-center shadow-md shadow-black p-4 z-40">
    <div class="w-fit">
      <img src="../assets/icons/est-white.png" class="h-12 w-auto" alt="est-logo-navbar">
    </div>
    <div class="w-4/5 hidden md:flex justify-end gap-8 items-center">
      <NuxtLink to="/" class="text-[#F1D6A3] px-4" active-class="text-white">Home</NuxtLink>
      <NuxtLink to="/rent-space" class="text-[#F1D6A3] px-4" active-class="text-white">Rent Space</NuxtLink>
      <NuxtLink to="/tenants" class="text-[#F1D6A3] px-4" active-class="text-white">Tenants</NuxtLink>
      <NuxtLink to="/facilities" class="text-[#F1D6A3] px-4" active-class="text-white">Facilities</NuxtLink>
      <NuxtLink to="/events" class="text-[#F1D6A3] px-4" active-class="text-white">Events</NuxtLink>

    </div>
  </nav>
</template>
<script setup>
const store = useGeneralStore()
const sidebarStats = computed(() => store.sidebarOpened)
const toggleSidebar = () => {
  store.toggleSidebar(!sidebarStats.value)
}
</script>
<style>
nav {
  font-family: 'Inter', sans-serif;
}
</style>