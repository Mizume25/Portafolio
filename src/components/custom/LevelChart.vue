<template>
    <BarChart :caption="CAPTION[lang]" :rows="rows" />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Level } from '@/data/technologies';
import { useLanguage } from '@/stores/language';
import BarChart from './BarChart.vue';

const props = defineProps<{ levels: Level[] }>();

const { lang } = useLanguage();

const CAPTION = {
    es: 'Nivel según el tiempo de práctica, por mi cuenta o en la empresa',
    en: 'Level based on time spent practising, on my own or on the job',
    ca: "Nivell segons el temps de pràctica, pel meu compte o a l'empresa",
};

const rows = computed(() => [...props.levels]
    .sort((a, b) => b.level - a.level)
    .map(({ name, level, logo }) => ({
        name: typeof name === 'string' ? name : name[lang.value],
        logo,
        percent: level,
        value: `${level}%`,
    })));
</script>
