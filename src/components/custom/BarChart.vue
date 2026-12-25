<template>
    <figure>
        <figcaption class="mb-4" :class="heading ? 'text-lg font-bold' : 'text-sm font-medium'">{{ caption }}</figcaption>

        <ul class="flex flex-col gap-2">
            <li v-for="(row, i) in rows" :key="row.name" :title="row.hint"
                class="grid grid-cols-[9.5rem_1fr_2.5rem] sm:grid-cols-[12rem_1fr_2.5rem] items-center gap-3 px-2 py-1 rounded-lg hover:bg-background/40">
                <span class="flex items-center gap-2 min-w-0 text-sm font-medium">
                    <span class="flex justify-center w-10 shrink-0">
                        <img v-if="row.logo" :src="row.logo" alt="" class="h-5 max-w-10 object-contain rounded-sm" />
                        <svg v-else-if="row.icon" viewBox="0 0 24 24" class="size-5 fill-current" aria-hidden="true">
                            <path :d="row.icon.path" />
                        </svg>
                    </span>
                    {{ row.name }}
                </span>

                <span class="h-4 rounded-r bg-background/50" aria-hidden="true">
                    <span class="bar block h-full rounded-r bg-(--series-1)"
                        :style="{ width: `${row.percent}%`, animationDelay: `${i * 0.08}s` }" />
                </span>

                <span class="text-sm font-bold text-end tabular-nums">{{ row.value }}</span>
                <span v-if="row.hint" class="sr-only">{{ row.hint }}</span>
            </li>
        </ul>
    </figure>
</template>

<script setup lang="ts">
import type { SimpleIcon } from 'simple-icons';

export type Bar = {
    name: string,
    percent: number,
    value: string,
    hint?: string,
    logo?: string,
    icon?: SimpleIcon
}

defineProps<{
    caption: string,
    rows: Bar[],
    heading?: boolean
}>();
</script>

<style scoped>
.bar {
    transform-origin: left;
    animation: crecer 0.8s ease-out both;
}

@keyframes crecer {
    from {
        transform: scaleX(0);
    }
}

@media (prefers-reduced-motion: reduce) {
    .bar {
        animation: none;
    }
}
</style>
