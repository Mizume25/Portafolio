<template>
    <div class="w-full md:flex-1 xl:flex-3 min-w-0 max-w-4xl text-center md:text-start">
        <h1 style="--retraso: 0.3s" class="entra text-3xl md:text-4xl lg:text-5xl font-bold text-balance">Gabriel Junior Nivicela Masaco</h1>
        <h2 style="--retraso: 0.55s" class="entra mt-2 text-xl md:text-2xl lg:text-3xl font-semibold italic">Backend web Developer</h2>

        <div class="mt-4 flex flex-col gap-2 text-base lg:text-lg font-medium">
            <p style="--retraso: 0.8s" class="entra flex items-center justify-center md:justify-start gap-2">
                <Cake class="shrink-0" :size="20" />
                21 de mayo de 2005 - {{ age }} años
            </p>
            <p style="--retraso: 1s" class="entra flex items-center justify-center md:justify-start gap-2">
                <MapPin class="shrink-0" :size="20" />
                <a href="https://maps.app.goo.gl/YEDGnCdcNG2BYLM58" class="hover:underline">L'Hospitalet de l'Infant, Tarragona</a>
            </p>
        </div>

        <p style="--retraso: 1.25s" class="entra mt-4 text-base lg:text-lg leading-relaxed">{{ BIO[lang] }}</p>
    </div>
</template>

<script setup lang="ts">
import { useAge } from '@/composables/useAge';
import { useLanguage } from '@/stores/language';
import { BIO } from '@/utils/constants';
import { MapPin, Cake, Book } from '@lucide/vue';

const { age } = useAge();

const { lang } = useLanguage();




</script>

