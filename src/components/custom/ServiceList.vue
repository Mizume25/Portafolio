<template>
    <figure>
        <figcaption class="mb-4 text-sm font-medium">{{ CAPTION[lang] }}</figcaption>

        <ul class="flex flex-col gap-3">
            <li v-for="(service, i) in SERVICES" :key="i"
                class="flex items-center gap-4 p-4 rounded-xl bg-background text-text">
                <span class="flex justify-center items-center size-12 shrink-0 p-1.5 rounded-lg bg-white text-black">
                    <img v-if="service.logo" :src="service.logo" alt="" class="max-h-full max-w-full object-contain" />
                    <svg v-else-if="service.icon" viewBox="0 0 24 24" class="size-7 fill-current" aria-hidden="true">
                        <path :d="service.icon.path" />
                    </svg>
                </span>
                <span class="min-w-0">
                    <span class="block font-bold">
                        {{ typeof service.name === 'string' ? service.name : service.name[lang] }}
                    </span>
                    <span v-if="service.use" class="block text-sm">{{ service.use[lang] }}</span>
                </span>
            </li>
        </ul>
    </figure>
</template>

<script setup lang="ts">
import { PROJECTS } from '@/data/projects';
import { useLanguage } from '@/stores/language';

const { lang } = useLanguage();

const CAPTION = {
    es: 'Para qué he usado cada servicio',
    en: 'What I have used each service for',
    ca: 'Per a què he fet servir cada servei',
};

const SERVICES = PROJECTS.flatMap((project) => project.services);
</script>
