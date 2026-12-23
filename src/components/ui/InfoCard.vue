<template>
    <div class="w-full md:flex-1 xl:flex-3 min-w-0 max-w-4xl text-center md:text-start">
        <h1 style="--retraso: 0.3s" class="entra text-3xl md:text-4xl lg:text-5xl font-bold text-balance">Gabriel Junior Nivicela Masaco</h1>
        <h2 style="--retraso: 0.55s" class="entra mt-2 text-xl md:text-2xl lg:text-3xl font-semibold italic">Backend web Developer</h2>

        <div class="mt-4 flex flex-col gap-2 text-base lg:text-lg font-medium">
            <p style="--retraso: 0.8s" class="entra flex items-center justify-center md:justify-start gap-2">
                <Cake class="shrink-0" :size="20" />
                {{ age }} {{ YEARS[lang] }}
            </p>
            <p style="--retraso: 1s" class="entra flex items-center justify-center md:justify-start gap-2">
                <MapPin class="shrink-0" :size="20" />
                <a href="https://maps.app.goo.gl/YEDGnCdcNG2BYLM58" class="hover:underline">L'Hospitalet de l'Infant, Tarragona</a>
            </p>
            <p style="--retraso: 1.15s" class="entra flex items-center justify-center md:justify-start gap-2">
                <Languages class="shrink-0" :size="20" />
                {{ LANGS[lang] }}
            </p>
        </div>

        <p style="--retraso: 1.35s" class="entra mt-4 text-base lg:text-lg leading-relaxed">{{ BIO[lang] }}</p>
    </div>
</template>

<script setup lang="ts">
import { useAge } from '@/composables/useAge';
import { useLanguage } from '@/stores/language';
import { BIO } from '@/utils/constants';
import { MapPin, Cake, Languages } from '@lucide/vue';

const { age } = useAge();

const { lang } = useLanguage();

const LANGS = {
    es: 'Castellano y catalán nativos · Inglés\u00a0básico\u00a0(A1)',
    en: 'Native Spanish and Catalan · Basic\u00a0English\u00a0(A1)',
    ca: 'Castellà i català natius · Anglès\u00a0bàsic\u00a0(A1)',
};

const YEARS = { es: 'años', en: 'years old', ca: 'anys' };




</script>

