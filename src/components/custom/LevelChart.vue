<template>
    <figure>
        <figcaption class="mb-6 text-sm font-medium">{{ CAPTION[lang] }}</figcaption>

        <div class="grid lg:grid-cols-2 items-start gap-x-12 gap-y-8">
            <BarChart v-for="group in rows" :key="group.id" :caption="group.title" :rows="group.rows" heading />
        </div>
    </figure>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { LevelGroup } from '@/data/technologies';
import { useLanguage } from '@/stores/language';
import BarChart from './BarChart.vue';

const props = defineProps<{ groups: LevelGroup[] }>();

const { lang } = useLanguage();

const CAPTION = {
    es: 'Nivel según el tiempo de práctica, por mi cuenta o en la empresa',
    en: 'Level based on time spent practising, on my own or on the job',
    ca: "Nivell segons el temps de pràctica, pel meu compte o a l'empresa",
};

const rows = computed(() => props.groups.map(({ id, title, levels }) => ({
    id,
    title: title[lang.value],
    rows: [...levels]
        .sort((a, b) => b.level - a.level)
        .map(({ name, level, logo }) => ({
            name: typeof name === 'string' ? name : name[lang.value],
            logo,
            percent: level,
            value: `${level}%`,
        })),
})));
</script>
