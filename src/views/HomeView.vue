<template>
    <div class="h-screen w-full">

        <!---  Nav de Items  --->
        <Navitems />

        <!--- Header -->
        <div class="w-full min-h-110 lg:h-110 background--header flex flex-col lg:flex-row">
            <!---Perfil-->
            <section class="w-full lg:w-[50%] h-full flex flex-col lg:flex-row justify-center items-center p-4">

                <!-- Foto de Perfil-->
                <div class="w-full  lg:w-[35%] h-full flex flex-col justify-center items-center max-sm:mb-15">
                    <figure class="w-55 h-25 lg:h-75 lg:w-75 rounded-[50%] flex flex-row justify-center items-center">
                        <img src="@/assets/Perfil.jpeg"
                            class="fill-in w-62 h-62 rounded-full object-cover object-center cursor-pointer shadow-2xl"
                            alt="Foto de perfil" />
                    </figure>

                </div>

                <!-- Informacion-->
                <div class="w-full lg:w-[65%] h-full p-8">
                    <div class="fill-in w-full h-auto min-h-full rounded-2xl background--card p-4">
                        <h3 class="text-lg font-bold">Informacion</h3>
                        <hr class="w-50 mb-2">

                        <h2 class="ps-2 lg:text-2xl font-semibold mb-2 text-start">Gabriel Junior Nivicela Masaco</h2>
                        <h3 class="ps-2 lg:text-lg font-medium mb-2 max-sm:text-center">
                            <Cake class="inline" />
                            21 de mayo de 2005 - {{ age }} años
                        </h3>
                        <h4 class="ps-2 text-sm lg:text-md font-light mb-2 max-sm:text-center">
                            <MapPin class="inline" />
                            L'Hospitalet de l'Infant, Tarragona
                        </h4>


                        <h3 class="text-lg font-bold mt-3">Contacto</h3>
                        <hr class="w-50 mb-2">
                        <div class="lg:w-[50%] grid grid-cols-2 lg:gap-x-15 gap-y-4 ">

                            <LinkButton v-for="v in contact" :label="v.label" :icon="v.icon" stl="w-30 enlarge-item">
                            </LinkButton>

                        </div>
                    </div>
                </div>

            </section>

            <!--- Imagenes Sueltas  -->
            <section class="hidden lg:block lg:w-[50%] h-full">
                <img src="/IMG/css-logo.png" alt="CSS" class="logo-float" width="80px" height="80px">
                <img src="/IMG/html-logo.png" alt="HTML" class="logo-float" width="120px" height="120px">
                <img src="/IMG/js-logo.png" alt="JavaScript" class="logo-float" width="80px" height="80px">
                <img src="/IMG/laravel-logo.png" alt="Laravel" class="logo-float" width="80px" height="80px">
                <img src="/IMG/MariaDB-dark-logo.png" alt="MariaDB" class="logo-float" width="80px" height="80px">
                <img src="/IMG/php_logo.png" alt="PHP" class="logo-float" width="90px" height="90px">
                <img src="/IMG/React-logo.png" alt="React" class="logo-float" width="80px" height="80px">
                <img src="/IMG/TypeScript-logo.png" alt="TypeScript" class="logo-float" width="80px" height="80px">
                <img src="/IMG/next-light.png" alt="Next.js" class="logo-float" width="80px" height="80px">
                <img src="/IMG/oracle-bd.png" alt="OracleBD" class="logo-float" width="90px" height="90px">
                <img src="/IMG/java.png" alt="java" class="logo-float" width="90px" height="90px">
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

const birthday = new Date("2005-05-21")
const now = new Date();

const age = computed(() => now.getFullYear() - birthday.getFullYear());






</script>

<style>

.background--header  {
    background-image: var(--bg-header);
}

.background--card {
    background-color: var(--bg-card);
}



</style>
