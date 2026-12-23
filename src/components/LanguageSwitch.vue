<template>
    <div class="fill-in relative flex flex-row items-center h-10 p-1 rounded-xl bg-nav-items text-nav-text"
        role="tablist" aria-label="Idioma">
        <!-- Indicador deslizante -->
        <span
            class="absolute top-1 bottom-1 left-1 w-10 rounded-lg bg-nav-text/20 transition-transform duration-300 ease-in-out"
            :style="{ transform: `translateX(${activeIndex * 100}%)` }" />

        <button v-for="lang in LANGUAGES" :key="lang" type="button" role="tab" :aria-selected="language === lang"
            class="relative z-10 w-10 h-full text-sm font-semibold uppercase cursor-pointer rounded-lg transition-opacity duration-200"
            :class="language === lang ? 'opacity-100' : 'opacity-60 hover:opacity-100'" @click="setLanguage(lang)">
            {{ lang }}
        </button>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { LANGUAGES, useLanguage } from '@/stores/language';

const { language, setLanguage } = useLanguage();

const activeIndex = computed(() => LANGUAGES.indexOf(language.value));
</script>
