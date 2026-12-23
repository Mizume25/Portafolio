<template>
    <Timeline id="experience" :title="TITLE" :items="EXPERIENCE" :icon="Briefcase" />
</template>

<script setup lang="ts">
import { Briefcase } from '@lucide/vue';
import Timeline from './ui/Timeline.vue';
import { EXPERIENCE } from '@/data/experience';

const TITLE = { es: 'Experiencia', en: 'Experience', ca: 'Experiència' };
</script>
