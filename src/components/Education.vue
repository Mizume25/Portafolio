<template>
    <Timeline id="education" :title="TITLE" :items="EDUCATION" :icon="GraduationCap" />
</template>

<script setup lang="ts">
import { GraduationCap } from '@lucide/vue';
import Timeline from './ui/Timeline.vue';
import { EDUCATION } from '@/data/education';

const TITLE = { es: 'Formación', en: 'Education', ca: 'Formació' };
</script>
