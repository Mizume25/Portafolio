<template>
    <DialogRoot v-model:open="open">
        <DialogTrigger :aria-label="TEXTS.open[lang]"
            class="flex justify-center items-center size-11 rounded-xl border-2 border-background bg-nav-items text-nav-text shadow-lg cursor-pointer">
            <Menu :size="22" />
        </DialogTrigger>

        <DialogPortal>
            <DialogOverlay class="sidebar-overlay fixed inset-0 z-40 bg-overlay" />

            <DialogContent :aria-describedby="undefined" @close-auto-focus="keepScroll"
                class="sidebar-panel fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] flex flex-col gap-6 p-5 overflow-y-auto bg-background text-text shadow-2xl [&_.fill-in]:animate-none!">

                <div class="flex items-center justify-between">
                    <DialogTitle class="text-xl font-bold">{{ TEXTS.title[lang] }}</DialogTitle>
                    <DialogClose :aria-label="TEXTS.close[lang]"
                        class="flex justify-center items-center size-11 rounded-xl bg-nav-items text-nav-text cursor-pointer">
                        <X :size="22" />
                    </DialogClose>
                </div>

                <!-- Nav de links -->
                <nav class="flex flex-col gap-2">
                    <a v-for="item in NAV_MAIN" :key="item.id" :href="item.to"
                        :class="[ITEM, item.active ? 'bg-nav-items/50 text-text' : 'bg-nav-items text-nav-text']"
                        :aria-current="item.active ? 'true' : undefined"
                        @click="go(item.id)">
                        <component :is="item.icon" :size="20" class="shrink-0" />
                        {{ item.label[lang] }}
                    </a>
                </nav>

                <!-- Contacto -->
                <div class="flex flex-col gap-2 pt-6 border-t border-line">
                    <a v-for="item in CONTACT" :key="item.id" :href="item.to" :class="[ITEM, 'bg-nav-items text-nav-text']"
                        :download="item.id === 'cv' ? 'Gabriel Junior Nivicela Masaco' : undefined"
                        @click="open = false">
                        <component :is="item.icon" :size="20" class="shrink-0" />
                        {{ item.label }}
                    </a>
                </div>

                <!-- Ajustes -->
                <div class="mt-auto flex items-center justify-between pt-6 border-t border-line">
                    <LanguageSwitch />
                    <ToogleDark />
                </div>
            </DialogContent>
        </DialogPortal>
    </DialogRoot>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { DialogClose, DialogContent, DialogOverlay, DialogPortal, DialogRoot, DialogTitle, DialogTrigger } from 'reka-ui';
import { Menu, X } from '@lucide/vue';
import { CONTACT, NAV_MAIN, change } from '@/utils/constants';
import { useLanguage } from '@/stores/language';
import LanguageSwitch from './LanguageSwitch.vue';
import ToogleDark from './ToogleDark.vue';

const { lang } = useLanguage();
const open = ref(false);

let navigating = false;

const go = (id: string) => {
    change(id);
    navigating = true;
    open.value = false;
};

const keepScroll = (event: Event) => {
    if (navigating) event.preventDefault();
    navigating = false;
};

const ITEM = 'flex items-center gap-3 h-11 px-4 rounded-xl capitalize font-medium cursor-pointer';

const TEXTS = {
    title: { es: 'Menú', en: 'Menu', ca: 'Menú' },
    open: { es: 'Abrir menú', en: 'Open menu', ca: 'Obrir menú' },
    close: { es: 'Cerrar menú', en: 'Close menu', ca: 'Tancar menú' },
};

const desktop = window.matchMedia('(min-width: 64rem)');
const closeOnDesktop = () => { if (desktop.matches) open.value = false; };
onMounted(() => desktop.addEventListener('change', closeOnDesktop));
onBeforeUnmount(() => desktop.removeEventListener('change', closeOnDesktop));
</script>
