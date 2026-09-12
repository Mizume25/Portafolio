<template>
  <div class="min-h-screen w-full overflow-x-hidden">

    <!--- Nav de Items --->
    <Navitems />

    <!--- Header -->
    <div class="w-full min-h-[440px] lg:h-[440px] background--header flex flex-col lg:flex-row relative overflow-hidden">
      
      <!--- Perfil -->
      <section class="w-full lg:w-1/2 h-full flex flex-col lg:flex-row justify-center items-center p-4 z-10">

        <!-- Foto de Perfil -->
        <div class="w-full lg:w-[35%] h-full flex flex-col justify-center items-center max-sm:mb-6">
          <figure class="w-55 h-25 lg:h-75 lg:w-75 rounded-full flex flex-row justify-center items-center">
            <img 
              src="@/assets/Perfil.jpeg"
              class="w-62 h-62 rounded-full object-cover object-center cursor-pointer shadow-2xl"
              alt="Foto de perfil" 
            />
          </figure>
        </div>

        <!-- Información -->
        <div class="w-full lg:w-[65%] h-full p-4 lg:p-8">
          <div class="w-full h-auto min-h-full rounded-2xl background--card p-4">
            <h3 class="text-lg font-bold">Información</h3>
            <hr class="w-1/2 mb-2 border-gray-400">

            <h2 class="ps-2 text-xl lg:text-2xl font-semibold mb-2 text-start">Gabriel Junior Nivicela Masaco</h2>
            <h3 class="ps-2 text-base lg:text-lg font-medium mb-2 max-sm:text-center">
              <Cake class="inline" />
              21 de mayo de 2005 - {{ age }} años
            </h3>
            <h4 class="ps-2 text-sm lg:text-md font-light mb-2 max-sm:text-center">
              <MapPin class="inline" />
              L'Hospitalet de l'Infant, Tarragona
            </h4>

            <h3 class="text-lg font-bold mt-3">Contacto</h3>
            <hr class="w-1/2 mb-2 border-gray-400">
            <div class="w-full lg:w-full grid grid-cols-2 gap-4">
              <LinkButton v-for="v in contact" :key="v.label" :label="v.label" :icon="v.icon" stl="w-full enlarge-item" />
            </div>
          </div>
        </div>

      </section>

      <!--- Imágenes Sueltas (Logos Flotantes) -->
      <section class="hidden lg:block relative lg:w-1/2 h-full overflow-hidden">
        <img src="/IMG/maquetacion-web.png" alt="CSS" class="logo-float" width="180" height="180">
        <img src="/IMG/js-logo.png" alt="JavaScript" class="logo-float" width="80" height="80">
        <img src="/IMG/TypeScript-logo.png" alt="TypeScript" class="logo-float" width="80" height="80">
        <img src="/IMG/java.png" alt="Java" class="logo-float" width="90" height="90">
        <img src="/IMG/php_logo.png" alt="PHP" class="logo-float" width="90" height="90">
        <img src="/IMG/MariaDB-dark-logo.png" alt="MariaDB" class="logo-float" width="80" height="80">
        <img src="/IMG/oracle-bd.png" alt="OracleBD" class="logo-float" width="90" height="90">

        <img src="/IMG/React-logo.png" alt="React" class="logo-float" width="80" height="80">
        <img src="/IMG/vue-logo.png" alt="Vue" class="logo-float" width="80" height="80">

        <img src="/IMG/laravel-logo.png" alt="Laravel" class="logo-float" width="80" height="80">
        <img src="/IMG/next-light.png" alt="Next.js" class="logo-float" width="80" height="80">
        <img src="/IMG/nuxt-logo.png" alt="Nuxt" class="logo-float" width="100" height="100">

        <img src="/IMG/wordpress-logo.png" alt="WordPress" class="logo-float" width="170" height="170">
        <img src="/IMG/drupal-logo.png" alt="Drupal" class="logo-float" width="140" height="140">
      </section>

    </div>
  </div>
</template>

<script setup lang="ts">
import Navitems from '@/components/Navitems.vue';
import { contact } from '@/utils/constants';
import { computed } from 'vue';
import { MapPin, Cake } from '@lucide/vue';
import LinkButton from '@/components/LinkButton.vue';
import { useAge } from '@/composables/useAge';

/** Edad */
const { age } = useAge();


</script>

<style scoped>
.background--header {
  background-image: var(--bg-header);
}

.background--card {
  background-color: var(--bg-card);
}
</style>