<template>
    <div class="w-full lg:w-[65%] h-full p-4 lg:p-8 mt-10">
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
                <LinkButton v-for="v in CONTACT" :key="v.label" :label="v.label" :icon="v.icon"
                    stl="w-full enlarge-item" />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useAge } from '@/composables/useAge';
import { CONTACT } from '@/utils/constants';
import { MapPin, Cake } from '@lucide/vue';
import LinkButton from '@/components/LinkButton.vue';
const { age } = useAge();

console.log(CONTACT)

</script>

<style scoped>
.background--card {
    background-color: var(--bg-card);
}
</style>