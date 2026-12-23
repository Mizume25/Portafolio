<template>

    <!--- Móvil y tablet: menú lateral -->
    <div class="lg:hidden sticky top-0 z-30 w-fit p-4">
        <MobileSidebar />
    </div>

    <!---Top de la pagina (escritorio)-->
    <div class="sticky top-0 z-30 w-full hidden lg:flex flex-row justify-between gap-10 px-8 py-4 bg-background/90 backdrop-blur-sm shadow-sm">

        <div class="w-full lg:w-auto h-auto flex flex-row gap-5">
            <!--- Nav de links -->
            <ToogleDark />
            <LanguageSwitch />

            <a v-for="item in NAV_MAIN" :key="item.id" :href="item.to" @click="change(item.id)"
                class="fill-in enlarge-item group flex flex-row items-center justify-center lg:justify-start gap-2 w-12 lg:w-10 h-10 p-4 lg:ps-2 lg:pe-2 rounded-xl text-nav-text overflow-hidden ease-in-out duration-300 hover:w-auto"
                :class="item.active ? 'bg-nav-items/50' : 'bg-nav-items'">
                <component :is="item.icon" :size="20" class="shrink-0" />
                <span
                    class="hidden lg:block capitalize whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 ease-in-out">
                    {{ item.label[lang] }}
                </span>
            </a>
        </div>

        <div class=" w-full lg:w-auto h-auto flex flex-row justify-start lg:justify-end gap-5">
            <a v-for="item in CONTACT" :key="item.label" :href="item.to" v-on:click="$event => change(item.id)"
                :download="item.id === 'cv' ? 'Gabriel Junior Nivicela Masaco' : ''"
                class="fill-in enlarge-item group flex flex-row items-center justify-center lg:justify-start gap-2 w-12 lg:w-10 h-10 p-4 lg:ps-2 lg:pe-2 rounded-xl bg-nav-items text-nav-text overflow-hidden ease-in-out duration-300 hover:w-auto">
                <component :is="item.icon" :size="20" class="shrink-0" />
                <span
                    class="hidden lg:block capitalize whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 ease-in-out">
                    {{ item.label }}
                </span>
            </a>
        </div>


    </div>
</template>

<script setup lang="ts">
import { NAV_MAIN, change } from '@/utils/constants';
import ToogleDark from './ToogleDark.vue';
import LanguageSwitch from './LanguageSwitch.vue';
import MobileSidebar from './MobileSidebar.vue';
import { CONTACT } from '@/utils/constants';
import { useLanguage } from '@/stores/language';

const { lang } = useLanguage();
</script>

<style>

.fill-in{
     animation: fadeInLeft 2.1s ease-in-out both;
}


</style>