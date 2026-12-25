<template>
    <section id="stack" class="w-full px-5 py-10 md:px-8 lg:px-16 lg:py-16">
        <h2 class="mb-6 text-3xl lg:text-4xl font-bold">{{ TITLE[lang] }}</h2>

        <TabsRoot default-value="profile"
            class="overflow-hidden rounded-2xl bg-primary text-on-primary shadow-xl">

            <!-- Tabs -->
            <TabsList :aria-label="TITLE[lang]"
                class="grid grid-cols-2 lg:grid-cols-5 gap-2 p-3 border-b-2 border-background">
                <TabsTrigger v-for="tab in TABS" :key="tab.id" :value="tab.id"
                    class="last:col-span-2 lg:last:col-span-1 flex justify-center items-center gap-2 min-h-11 px-3 py-2 rounded-xl text-sm md:text-base font-semibold cursor-pointer transition-colors duration-300 hover:bg-background/40 data-[state=active]:bg-background data-[state=active]:text-text">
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

            <!-- Niveles -->
            <TabsContent value="stacks" :class="PANEL">
                <TabBlock wide :title="BLOCKS.stacks[lang].title" :text="BLOCKS.stacks[lang].text">
                    <LevelChart :groups="STACK_GROUPS" />
                </TabBlock>
            </TabsContent>

            <!-- Stacks de trabajo -->
            <TabsContent value="workStacks" :class="PANEL">
                <TabBlock wide :title="BLOCKS.workStacks[lang].title" :text="BLOCKS.workStacks[lang].text">
                    <StackList :stacks="WORK_STACKS" />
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
import { ChartNoAxesColumn, Cloud, Code, Layers, Wrench } from '@lucide/vue';
import { useLanguage } from '@/stores/language';
import ProfileTech from './custom/ProfileTech.vue';
import AutonomyChart from './custom/AutonomyChart.vue';
import LevelChart from './custom/LevelChart.vue';
import TabBlock from './custom/TabBlock.vue';
import StackList from './custom/StackList.vue';
import ServiceList from './custom/ServiceList.vue';
import { STACK_GROUPS, TECH_BLOCKS as BLOCKS, TOOL_LEVELS, WORK_STACKS } from '@/data/technologies';

const { lang } = useLanguage();

const PANEL = 'min-h-72 p-5 md:p-8';

const TITLE = { es: 'Tecnologías', en: 'Technologies', ca: 'Tecnologies' };

const TABS = [
    { id: 'profile', icon: Code, label: { es: 'Perfil técnico', en: 'Technical profile', ca: 'Perfil tècnic' } },
    { id: 'stacks', icon: ChartNoAxesColumn, label: { es: 'Niveles', en: 'Levels', ca: 'Nivells' } },
    { id: 'workStacks', icon: Layers, label: { es: 'Stacks', en: 'Stacks', ca: 'Stacks' } },
    { id: 'tools', icon: Wrench, label: { es: 'Herramientas', en: 'Tools', ca: 'Eines' } },
    { id: 'services', icon: Cloud, label: { es: 'Servicios', en: 'Services', ca: 'Serveis' } },
];
</script>
