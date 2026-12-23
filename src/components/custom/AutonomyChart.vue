<template>
    <figure>
        <figcaption class="mb-4 text-sm font-medium">{{ CAPTION[lang] }}</figcaption>

        <ul class="flex flex-col gap-2">
            <li v-for="(tool, i) in rows" :key="i"
                class="grid grid-cols-[9rem_1fr_6rem] sm:grid-cols-[12rem_1fr_6.5rem] items-center gap-3 px-2 py-1 rounded-lg hover:bg-background/40">
                <span class="flex items-center gap-2 min-w-0 text-sm font-medium">
                    <span class="flex justify-center w-10 shrink-0">
                        <img v-if="tool.logo" :src="tool.logo" alt="" class="h-5 max-w-10 object-contain rounded-sm" />
                        <svg v-else-if="tool.icon" viewBox="0 0 24 24" class="size-5 fill-current" aria-hidden="true">
                            <path :d="tool.icon.path" />
                        </svg>
                    </span>
                    {{ typeof tool.name === 'string' ? tool.name : tool.name[lang] }}
                </span>

                <span class="grid grid-cols-3 gap-1 h-4" aria-hidden="true">
                    <span v-for="step in 3" :key="step" class="rounded-sm bg-background/50 overflow-hidden">
                        <span v-if="step <= tool.level" class="step block h-full bg-(--series-1)"
                            :style="{ animationDelay: `${i * 0.08 + (step - 1) * 0.3}s` }" />
                    </span>
                </span>

                <span class="text-sm font-bold text-end">{{ LEVELS[tool.level][lang] }}</span>
            </li>
        </ul>
    </figure>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Tool } from '@/data/technologies';
import { useLanguage } from '@/stores/language';

const props = defineProps<{ tools: Tool[] }>();

const { lang } = useLanguage();

const CAPTION = {
    es: 'Nivel de autonomía con cada herramienta',
    en: 'Level of independence with each tool',
    ca: "Nivell d'autonomia amb cada eina",
};

const LEVELS = {
    1: { es: 'Básico', en: 'Basic', ca: 'Bàsic' },
    2: { es: 'Autónomo', en: 'Independent', ca: 'Autònom' },
    3: { es: 'Avanzado', en: 'Advanced', ca: 'Avançat' },
};

const rows = computed(() => [...props.tools].sort((a, b) => b.level - a.level));
</script>

<style scoped>
.step {
    transform-origin: left;
    animation: crecer 0.3s ease-out both;
}

@keyframes crecer {
    from {
        transform: scaleX(0);
    }
}

@media (prefers-reduced-motion: reduce) {
    .step {
        animation: none;
    }
}
</style>
