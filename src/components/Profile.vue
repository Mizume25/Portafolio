<script setup lang="ts">
import Picture from './ui/Picture.vue';
import InfoCard from './ui/InfoCard.vue';
import Graph from './Graph.vue';
</script>


<template>
  <div id="profile" class="w-full bg-header text-nav-text relative overflow-hidden">


    <section
      class="w-full flex flex-col md:flex-row md:flex-wrap xl:flex-nowrap items-center gap-6 md:gap-8 lg:gap-12 px-5 py-8 md:px-8 lg:px-16 lg:py-12 z-10">

      <!-- Foto de Perfil -->
      <Picture />

      <!-- Información -->
      <InfoCard />

      <!-- Gráfico -->
      <div class="w-full max-w-xl mx-auto xl:mx-0 xl:w-auto xl:max-w-2xl xl:flex-2 min-w-0">
        <Graph />
      </div>

    </section>

  </div>
</template>

