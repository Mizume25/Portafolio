<template>
    <section id="projects" class="w-full px-5 py-10 md:px-8 lg:px-16 lg:py-16">
        <h2 class="mb-6 text-3xl lg:text-4xl font-bold">{{ TEXTS.title[lang] }}</h2>

        <div class="grid lg:grid-cols-[3fr_2fr] items-start gap-6 lg:gap-12">

            <!-- Carrusel -->
            <CarouselRoot v-model="current" fade loop :aria-label="TEXTS.title[lang]" class="min-w-0">
                <div class="relative">
                    <CarouselViewport class="overflow-hidden rounded-2xl bg-card shadow-xl">
                        <CarouselContent>
                            <CarouselItem v-for="project in PROJECTS" :key="project.id" :aria-label="project.name"
                                class="slide min-w-0 transition-opacity duration-500 motion-reduce:transition-none">
                                <img :src="project.image" :alt="project.name" draggable="false"
                                    class="w-full aspect-2/1"
                                    :class="project.isLogo ? 'bg-white object-contain p-8 md:p-16' : 'object-cover object-top'" />
                            </CarouselItem>
                        </CarouselContent>
                    </CarouselViewport>

                    <CarouselPrevious :aria-label="TEXTS.previous[lang]" :class="ARROW" class="left-3">
                        <ChevronLeft :size="24" />
                    </CarouselPrevious>
                    <CarouselNext :aria-label="TEXTS.next[lang]" :class="ARROW" class="right-3">
                        <ChevronRight :size="24" />
                    </CarouselNext>
                </div>

                <div class="mt-4 flex justify-center">
                    <CarouselIndicator v-for="(project, i) in PROJECTS" :key="project.id" :index="i"
                        :aria-label="project.name" class="group p-2 cursor-pointer">
                        <span
                            class="block h-2.5 w-2.5 rounded-full bg-card/40 transition-all duration-300 group-data-active:w-7 group-data-active:bg-card" />
                    </CarouselIndicator>
                </div>
            </CarouselRoot>

            <!-- Información -->
            <div class="grid min-w-0">
                <article v-for="(project, i) in PROJECTS" :key="project.id" :aria-hidden="i !== current"
                    class="[grid-area:1/1] flex flex-col gap-5 transition-all duration-500 motion-reduce:transition-none"
                    :class="i === current ? 'opacity-100' : 'invisible pointer-events-none opacity-0 translate-x-6'">
                    <div>
                        <div class="flex flex-wrap items-center gap-3">
                            <h3 class="text-2xl lg:text-3xl font-bold">{{ project.name }}</h3>
                            <span class="px-3 py-1 rounded-full border border-card text-sm font-medium">
                                {{ project.active ? TEXTS.active[lang] : TEXTS.archived[lang] }}
                            </span>
                            <a :href="project.repo" target="_blank" rel="noopener noreferrer"
                                :aria-label="`${project.name} - GitHub`"
                                class="flex items-center gap-2 h-9 px-3 rounded-xl bg-primary text-on-primary text-sm font-medium transition-transform duration-150 hover:scale-105">
                                <svg viewBox="0 0 24 24" class="size-5 fill-current" aria-hidden="true">
                                    <path :d="siGithub.path" />
                                </svg>
                                GitHub
                            </a>
                            <a v-if="project.url" :href="project.url" target="_blank" rel="noopener noreferrer"
                                :aria-label="`${TEXTS.visit[lang]} - ${project.name}`"
                                class="flex items-center gap-2 h-9 px-3 rounded-xl bg-primary text-on-primary text-sm font-medium transition-transform duration-150 hover:scale-105">
                                <ExternalLink :size="20" aria-hidden="true" />
                                {{ TEXTS.visit[lang] }}
                            </a>
                        </div>
                        <p class="mt-3 leading-relaxed">{{ project.desc[lang] }}</p>
                    </div>

                    <template v-for="group in GROUPS" :key="group">
                        <div v-if="project[group].length">
                            <h4 class="mb-2 text-lg font-semibold">{{ TEXTS[group][lang] }}</h4>
                            <ul class="flex flex-wrap gap-2">
                                <li v-for="(tag, t) in project[group]" :key="t"
                                    class="flex items-center gap-2 min-h-9 px-3 py-1 rounded-xl bg-primary text-on-primary text-sm font-medium">
                                    <img v-if="tag.logo" :src="tag.logo" alt="" class="h-5 w-auto shrink-0 rounded-sm" />
                                    <svg v-else-if="tag.icon" viewBox="0 0 24 24" class="size-5 shrink-0 fill-current"
                                        aria-hidden="true">
                                        <path :d="tag.icon.path" />
                                    </svg>
                                    <span>
                                        {{ typeof tag.name === 'string' ? tag.name : tag.name[lang] }}
                                        <span v-if="tag.use" class="font-normal opacity-80">· {{ tag.use[lang] }}</span>
                                    </span>
                                </li>
                            </ul>
                            <p v-if="group === 'services' && project.note" class="mt-2 text-sm opacity-80">
                                {{ project.note[lang] }}
                            </p>
                        </div>
                    </template>
                </article>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { CarouselContent, CarouselIndicator, CarouselItem, CarouselNext, CarouselPrevious, CarouselRoot, CarouselViewport } from 'reka-ui';
import { ChevronLeft, ChevronRight, ExternalLink } from '@lucide/vue';
import { siGithub } from 'simple-icons';
import { PROJECTS } from '@/data/projects';
import { useLanguage } from '@/stores/language';

const { lang } = useLanguage();
const current = ref(0);

const GROUPS = ['stack', 'services', 'tools'] as const;

const ARROW = 'absolute top-1/2 -translate-y-1/2 flex justify-center items-center size-9 md:size-11 rounded-full bg-nav-items text-nav-text shadow-lg cursor-pointer transition-transform duration-150 hover:scale-110';

const TEXTS = {
    title: { es: 'Proyectos', en: 'Projects', ca: 'Projectes' },
    stack: { es: 'Stack tecnológico', en: 'Tech stack', ca: 'Stack tecnològic' },
    services: { es: 'Servicios', en: 'Services', ca: 'Serveis' },
    tools: { es: 'Herramientas', en: 'Tools', ca: 'Eines' },
    active: { es: 'Activo', en: 'Active', ca: 'Actiu' },
    archived: { es: 'Archivado', en: 'Archived', ca: 'Arxivat' },
    visit: { es: 'Ver web', en: 'Visit site', ca: 'Veure web' },
    previous: { es: 'Proyecto anterior', en: 'Previous project', ca: 'Projecte anterior' },
    next: { es: 'Proyecto siguiente', en: 'Next project', ca: 'Projecte següent' },
};
</script>
