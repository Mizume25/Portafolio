<template>
    <div class="grid items-center gap-8" :class="wide ? '' : 'lg:grid-cols-2 lg:gap-12'">

        <!-- Gráfico -->
        <div class="w-full mx-auto min-w-0" :class="wide ? 'order-last' : 'max-w-2xl'">
            <slot />
        </div>

        <!-- Título y explicación -->
        <div class="min-w-0">
            <h3 class="text-2xl lg:text-3xl font-bold text-balance">{{ title }}</h3>
            <p v-for="paragraph in text" :key="paragraph" class="mt-4 lg:text-lg leading-relaxed">
                {{ paragraph }}
            </p>
        </div>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    title: string,
    text: string[],
    wide?: boolean
}>();
</script>
