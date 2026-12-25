<template>
    <ul class="grid lg:grid-cols-2 gap-6">
        <li v-for="stack in stacks" :key="stack.id"
            class="flex flex-col gap-5 min-w-0 p-5 md:p-6 rounded-xl bg-background text-text">
            <h4 class="text-xl font-bold">{{ stack.name }}</h4>

            <ul class="flex flex-wrap gap-2">
                <li v-for="tech in stack.techs" :key="tech.name"
                    class="flex items-center gap-2 min-h-9 px-3 py-1 rounded-xl bg-primary text-on-primary text-sm font-medium">
                    <img :src="tech.logo" alt="" class="h-5 w-auto shrink-0 rounded-sm" />
                    {{ tech.name }}
                </li>
            </ul>

            <dl class="flex flex-col gap-4">
                <div v-for="point in POINTS" :key="point.id" class="flex gap-3">
                    <component :is="point.icon" :size="20" class="mt-0.5 shrink-0" aria-hidden="true" />
                    <div class="min-w-0">
                        <dt class="font-bold">{{ point.label[lang] }}</dt>
                        <dd class="mt-1 leading-relaxed">{{ stack[point.id][lang] }}</dd>
                    </div>
                </div>
            </dl>
        </li>
    </ul>
</template>

<script setup lang="ts">
import { Briefcase, ThumbsUp, TrendingUp } from '@lucide/vue';
import type { WorkStack } from '@/data/technologies';
import { useLanguage } from '@/stores/language';

defineProps<{ stacks: WorkStack[] }>();

const { lang } = useLanguage();

const POINTS = [
    { id: 'usage', icon: Briefcase, label: { es: 'Dónde lo he usado', en: 'Where I have used it', ca: "On l'he fet servir" } },
    { id: 'strong', icon: ThumbsUp, label: { es: 'Punto fuerte', en: 'Strength', ca: 'Punt fort' } },
    { id: 'weak', icon: TrendingUp, label: { es: 'A mejorar', en: 'To improve', ca: 'A millorar' } },
] as const;
</script>
