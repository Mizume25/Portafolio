<template>
    <section :id="id" class="w-full px-5 py-10 md:px-8 lg:px-16 lg:py-16">
        <h2 class="mb-8 text-3xl lg:text-4xl font-bold">{{ title[lang] }}</h2>

        <TabsRoot v-model="current">

            <!-- Línea cronológica -->
            <TabsList :aria-label="title[lang]" class="relative grid"
                :style="{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }">
                <span class="absolute top-4 h-1 -translate-y-1/2 rounded-full bg-card/30"
                    :style="{ left: `${step / 2}%`, width: `${(items.length - 1) * step}%` }" />
                <span
                    class="absolute top-4 h-1 -translate-y-1/2 rounded-full bg-card transition-[width] duration-500 ease-in-out motion-reduce:transition-none"
                    :style="{ left: `${step / 2}%`, width: `${index * step}%` }" />

                <TabsTrigger v-for="(item, i) in items" :key="item.id" :value="item.id"
                    :aria-label="`${item.year} ${item.place}`"
                    class="group relative flex flex-col items-center gap-2 px-1 cursor-pointer">
                    <span class="flex justify-center items-center size-8">
                        <span
                            class="size-5 rounded-full border-4 border-card transition-all duration-300 group-hover:scale-125 group-data-[state=active]:size-8 group-data-[state=active]:bg-card"
                            :class="i < index ? 'bg-card' : 'bg-background'" />
                    </span>
                    <span class="text-sm md:text-base font-bold">{{ item.year }}</span>
                    <span class="hidden md:block text-sm opacity-80 group-data-[state=active]:opacity-100">
                        {{ item.place }}
                    </span>
                </TabsTrigger>
            </TabsList>

            <!-- Detalle -->
            <TabsContent v-for="item in items" :key="item.id" :value="item.id" class="mt-8">
                <article class="entra rounded-2xl p-5 md:p-8 bg-primary text-on-primary shadow-xl"
                    style="--desde: 0 16px">
                    <h3 class="text-2xl lg:text-3xl font-bold">{{ item.role[lang] }}</h3>
                    <p class="mt-1 text-lg lg:text-xl font-semibold italic">{{ item.place }}</p>

                    <ul class="mt-4 flex flex-col md:flex-row md:flex-wrap gap-x-6 gap-y-2 font-medium">
                        <li class="flex items-center gap-2">
                            <CalendarDays :size="20" class="shrink-0" />
                            {{ item.period[lang] }}
                        </li>
                        <li v-if="item.type" class="flex items-center gap-2">
                            <component :is="icon" :size="20" class="shrink-0" />
                            {{ item.type[lang] }}
                        </li>
                        <li v-for="location in item.locations" :key="location.name">
                            <a v-if="location.maps" :href="location.maps" target="_blank" rel="noopener noreferrer"
                                class="flex items-center gap-2 underline underline-offset-4">
                                <MapPin :size="20" class="shrink-0" />
                                {{ location.name }}
                            </a>
                            <span v-else class="flex items-center gap-2">
                                <Globe :size="20" class="shrink-0" />
                                {{ location.name }}
                            </span>
                        </li>
                    </ul>

                    <p class="mt-5 max-w-4xl leading-relaxed">{{ item.desc[lang] }}</p>

                    <template v-if="item.skills">
                        <h4 class="mt-5 mb-2 text-lg font-semibold">{{ SKILLS[lang] }}</h4>
                        <ul class="flex flex-wrap gap-2">
                            <li v-for="skill in item.skills" :key="skill.es"
                                class="flex items-center h-9 px-3 rounded-xl bg-background text-text text-sm font-medium">
                                {{ skill[lang] }}
                            </li>
                        </ul>
                    </template>
                </article>
            </TabsContent>
        </TabsRoot>
    </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { TabsContent, TabsList, TabsRoot, TabsTrigger } from 'reka-ui';
import { CalendarDays, Globe, MapPin, type LucideIcon } from '@lucide/vue';
import type { Texts, TimelineItem } from '@/data/timeline';
import { useLanguage } from '@/stores/language';

const props = defineProps<{
    id: string,
    title: Texts,
    items: TimelineItem[],
    icon: LucideIcon
}>();

const { lang } = useLanguage();

const current = ref(props.items.at(-1)?.id);
const index = computed(() => props.items.findIndex((item) => item.id === current.value));
const step = computed(() => 100 / props.items.length);

const SKILLS = { es: 'Habilidades desarrolladas', en: 'Skills developed', ca: 'Habilitats desenvolupades' };
</script>
