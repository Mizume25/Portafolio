<template>

    <!---Top de la pagina-->
    <div class="sticky top-0 w-full lef-1 flex flex-row gap-10  p-8">

        <!--- Nav de links -->
        <ToogleDark />

        <a v-for="item in NAV_MAIN" :key="item.label"
            class="fill-in enlarge-item group flex flex-row items-center justify-center lg:justify-start gap-2 w-12 lg:w-10 h-10 p-4 lg:ps-2 lg:pe-2 rounded-xl nav-items overflow-hidden ease-in-out duration-300 hover:w-auto">
            <component :is="item.icon" :size="20" class="shrink-0" />
            <span
                class="hidden lg:block capitalize whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 ease-in-out">
                {{ item.label }}
            </span>
        </a>


    </div>
</template>

<script setup lang="ts">
import { NAV_MAIN } from '@/utils/constants';
import ToogleDark from './ToogleDark.vue';
</script>

<style>



.nav-items {
    background-color: var(--nav-items);
    color: var(--nav-text);
}

.fill-in{
     animation: fadeInLeft 2.1s ease-in-out both;
}


</style>