<script setup lang="ts">
import Contact from '@/components/Contact.vue';
import Navitems from '@/components/Navitems.vue';
import NetworkButton from '@/components/ui/NetworkButton.vue';
import StarsBackground from '@/components/ui/StarsBackground.vue';
import { NETWORK_SECTIONS } from '@/data/networks';
import { useLanguage } from '@/stores/language';

const { lang } = useLanguage();
</script>

<template>
    <div class="networks min-h-screen flex flex-col overflow-x-clip">
        <StarsBackground />
        <Navitems />
        <main class="flex-1 w-full max-w-lg mx-auto px-5 py-10 flex flex-col gap-10">
            <div
                class="entra-foto mx-auto size-36 md:size-44 shrink-0 grid place-items-center rounded-full bg-primary shadow-xl">
                <img src="/IMG/turtle/smile.png" class="w-3/4" width="512" height="512" alt="Tortuga sonriente" />
            </div>
            <section v-for="(seccion, i) in NETWORK_SECTIONS" :id="seccion.id" :key="seccion.id" class="entra"
                :aria-labelledby="`titulo-${seccion.id}`" :style="{ '--retraso': `${i * 0.15}s`, '--desde': '0 30px' }">
                <h2 :id="`titulo-${seccion.id}`" class="mb-4 text-2xl font-bold">{{ seccion.titulo[lang] }}</h2>
                <ul class="grid grid-cols-1 gap-4">
                    <li v-for="red in seccion.redes" :key="red.id">
                        <NetworkButton :nombre="red.nombre" :usuario="red.usuario" :href="red.href" :logo="red.logo"
                            :marca="red.marca" />
                    </li>
                </ul>
            </section>
        </main>
        <Contact />
    </div>
</template>

<style scoped>
/* Crema tostado solo en esta vista y en claro: la cabecera y la barra también lo heredan */
:root:not(.dark) .networks {
    --background: #f5ebde;
}

/* isolate: deja las estrellas entre el color de fondo y el contenido */
.networks {
    isolation: isolate;
    background-color: var(--background);
}
</style>
