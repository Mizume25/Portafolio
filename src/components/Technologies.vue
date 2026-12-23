<template>
    <section id="stack" class="w-full px-5 py-10 md:px-8 lg:px-16 lg:py-16">
        <h2 class="mb-6 text-3xl lg:text-4xl font-bold">{{ TITLE[lang] }}</h2>

        <TabsRoot default-value="profile"
            class="overflow-hidden rounded-2xl bg-primary text-on-primary shadow-xl">

            <!-- Tabs -->
            <TabsList :aria-label="TITLE[lang]"
                class="grid grid-cols-2 lg:grid-cols-4 gap-2 p-3 border-b-2 border-background">
                <TabsTrigger v-for="tab in TABS" :key="tab.id" :value="tab.id"
                    class="flex justify-center items-center gap-2 min-h-11 px-3 py-2 rounded-xl text-sm md:text-base font-semibold cursor-pointer transition-colors duration-300 hover:bg-background/40 data-[state=active]:bg-background data-[state=active]:text-text">
                    <component :is="tab.icon" :size="20" class="shrink-0" />
                    {{ tab.label[lang] }}
                </TabsTrigger>
            </TabsList>

            <!-- Perfil técnico -->
            <TabsContent value="profile" :class="PANEL">
                <TabBlock :title="BLOCKS.profile[lang].title" :text="BLOCKS.profile[lang].text">
                    <ProfileTech />
                </TabBlock>
            </TabsContent>

            <!-- Stacks tecnológicos -->
            <TabsContent value="stacks" :class="PANEL">
                <TabBlock :title="BLOCKS.stacks[lang].title" :text="BLOCKS.stacks[lang].text">
                    <LevelChart :levels="STACK_LEVELS" />
                </TabBlock>
            </TabsContent>

            <!-- Herramientas -->
            <TabsContent value="tools" :class="PANEL">
                <TabBlock :title="BLOCKS.tools[lang].title" :text="BLOCKS.tools[lang].text">
                    <AutonomyChart :tools="TOOL_LEVELS" />
                </TabBlock>
            </TabsContent>

            <!-- Servicios -->
            <TabsContent value="services" :class="PANEL">
                <TabBlock :title="BLOCKS.services[lang].title" :text="BLOCKS.services[lang].text">
                    <ServiceList />
                </TabBlock>
            </TabsContent>
        </TabsRoot>
    </section>
</template>

<script setup lang="ts">
import { TabsContent, TabsList, TabsRoot, TabsTrigger } from 'reka-ui';
import { Cloud, Code, Layers, Wrench } from '@lucide/vue';
import { useLanguage } from '@/stores/language';
import ProfileTech from './custom/ProfileTech.vue';
import AutonomyChart from './custom/AutonomyChart.vue';
import LevelChart from './custom/LevelChart.vue';
import TabBlock from './custom/TabBlock.vue';
import ServiceList from './custom/ServiceList.vue';
import { STACK_LEVELS, TECH_BLOCKS as BLOCKS, TOOL_LEVELS } from '@/data/technologies';

const { lang } = useLanguage();

const PANEL = 'min-h-72 p-5 md:p-8';

const TITLE = { es: 'Tecnologías', en: 'Technologies', ca: 'Tecnologies' };

const TABS = [
    { id: 'profile', icon: Code, label: { es: 'Perfil técnico', en: 'Technical profile', ca: 'Perfil tècnic' } },
    { id: 'stacks', icon: Layers, label: { es: 'Stacks tecnológicos', en: 'Tech stacks', ca: 'Stacks tecnològics' } },
    { id: 'tools', icon: Wrench, label: { es: 'Herramientas', en: 'Tools', ca: 'Eines' } },
    { id: 'services', icon: Cloud, label: { es: 'Servicios', en: 'Services', ca: 'Serveis' } },
];
</script>
