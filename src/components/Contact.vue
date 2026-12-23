<template>
    <footer id="contact"
        class="sticky bottom-0 z-30 w-full flex items-center justify-between gap-6 px-3 py-2 md:px-8 md:py-3 bg-background/90 text-text backdrop-blur-sm border-t border-line/40">
        <h2 class="hidden md:block text-lg font-bold">{{ TITLE[lang] }}</h2>

        <ul class="w-full md:w-auto grid grid-cols-4 md:flex gap-2 md:gap-3">
            <li v-for="item in CONTACT" :key="item.id">
                <a :href="item.to" :download="item.id === 'cv' ? 'Gabriel Junior Nivicela Masaco' : undefined"
                    class="flex flex-col md:flex-row items-center justify-center gap-0.5 md:gap-2 min-h-11 px-2 md:px-4 py-1 rounded-xl bg-nav-items text-nav-text text-xs md:text-base font-medium transition-opacity duration-300 hover:opacity-80">
                    <component :is="item.icon" :size="20" class="shrink-0" />
                    {{ LABELS[item.id]?.[lang] ?? item.label }}
                </a>
            </li>
        </ul>
    </footer>
</template>

<script setup lang="ts">
import { CONTACT } from '@/utils/constants';
import { useLanguage, type Language } from '@/stores/language';

const { lang } = useLanguage();

const TITLE = { es: 'Contacto', en: 'Contact', ca: 'Contacte' };

const LABELS: Record<string, Record<Language, string>> = {
    mail: { es: 'Correo', en: 'Email', ca: 'Correu' },
    github: { es: 'GitHub', en: 'GitHub', ca: 'GitHub' },
    linkedin: { es: 'LinkedIn', en: 'LinkedIn', ca: 'LinkedIn' },
    cv: { es: 'CV', en: 'CV', ca: 'CV' },
};
</script>
