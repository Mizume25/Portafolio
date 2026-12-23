<script setup lang="ts">
import Profile from './ui/Profile.vue';
import InfoCard from './ui/InfoCard.vue';
import ImageSection from './ui/ImageSection.vue';
</script>


<template>
  <div class="w-full min-h-110 background--header flex flex-col lg:flex-row relative overflow-hidden">

    <!--- Perfil -->
    <section class="w-full lg:w-1/2 h-full flex flex-col lg:flex-row justify-center items-center p-4 z-10">

      <!-- Foto de Perfil -->
      <Profile />

      <!-- Información -->
      <InfoCard />

    </section>

    <!--- Imágenes Sueltas (Logos Flotantes) -->

    <ImageSection />
  </div>
</template>

<style scoped>
.background--header {
  background-image: var(--bg-header);
}
</style>
