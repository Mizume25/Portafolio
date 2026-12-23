<template>
    <figure class="w-full md:w-56 lg:w-72 shrink-0 flex flex-col items-center gap-4">
        <img src="@/assets/Perfil.jpeg"
            class="entra-foto size-44 md:size-52 lg:size-64 rounded-full object-cover object-center shadow-2xl"
            alt="Foto de perfil" />
        <figcaption class="max-w-xs text-center text-sm lg:text-base">
            <p class="entra italic text-balance" style="--desde: 0 16px; --retraso: 0.9s">“{{ QUOTE[lang] }}”</p>
            <p class="entra mt-1 text-xs lg:text-sm opacity-75 text-balance" style="--desde: 0 16px; --retraso: 1.1s">{{ AUTOR[lang] }}</p>
        </figcaption>
    </figure>
</template>

<script setup lang="ts">
import { QUOTE, AUTOR } from '@/utils/constants';
import { useLanguage } from '@/stores/language';

const { lang } = useLanguage();
</script>

<style lang="scss" scoped></style>