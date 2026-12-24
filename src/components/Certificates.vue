<template>
    <section id="certificates" class="w-full px-5 py-10 md:px-8 lg:px-16 lg:py-16">
        <h2 class="mb-3 text-3xl lg:text-4xl font-bold">{{ TEXTS.title[lang] }}</h2>
        <p class="mb-6 leading-relaxed">{{ TEXTS.desc[lang] }}</p>

        <!-- Carrusel deslizable, sin flechas -->
        <CarouselRoot drag-free :aria-label="TEXTS.title[lang]">
            <CarouselViewport
                class="py-2 rounded-2xl cursor-grab select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden data-dragging:cursor-grabbing">
                <CarouselContent class="gap-4 lg:gap-6">
                    <CarouselItem v-for="item in CERTIFICATES" :key="item.id" :aria-label="item.name[lang]"
                        class="w-64 md:w-72">
                        <article
                            class="certificate flex flex-col items-center gap-4 h-full p-5 rounded-2xl text-black shadow-md">
                            <!-- Logo de la entidad -->
                            <div class="flex justify-center items-center w-full h-32">
                                <img :src="item.logo" :alt="item.issuer" draggable="false"
                                    class="max-w-full max-h-full object-contain" />
                            </div>

                            <div class="text-center">
                                <h3 class="font-semibold">{{ item.name[lang] }}</h3>
                                <p class="mt-1 text-sm text-black/70">{{ item.date[lang] }}</p>
                            </div>

                            <!-- Descarga -->
                            <a :href="item.file" download draggable="false"
                                :aria-label="`${TEXTS.download[lang]}: ${item.name[lang]}`"
                                class="mt-auto flex justify-center items-center gap-2 w-full min-h-11 px-4 rounded-xl bg-primary text-on-primary text-sm font-medium transition-opacity duration-300 hover:opacity-80">
                                <Download :size="18" class="shrink-0" />
                                {{ TEXTS.download[lang] }}
                            </a>
                        </article>
                    </CarouselItem>
                </CarouselContent>
            </CarouselViewport>
        </CarouselRoot>
    </section>
</template>

<script setup lang="ts">
import { CarouselContent, CarouselItem, CarouselRoot, CarouselViewport } from 'reka-ui';
import { Download } from '@lucide/vue';
import { CERTIFICATES } from '@/data/certificates';
import { useLanguage } from '@/stores/language';

const { lang } = useLanguage();

const TEXTS = {
    title: { es: 'Certificados', en: 'Certificates', ca: 'Certificats' },
    desc: {
        es: 'He ido obteniendo estos certificados desde que comencé mi carrera y no reflejan necesariamente mi nivel actual: React, por ejemplo, lo domino con bastante soltura pese a tener solo el de fundamentos, ya que lo he perfeccionado sobre todo en proyectos personales.',
        en: "I've earned these certificates since starting my career, and they don't necessarily reflect my current level: I'm quite fluent in React, for example, despite only holding the fundamentals certificate, as I've honed it mainly through personal projects.",
        ca: "He anat obtenint aquests certificats des que vaig començar la meva carrera i no reflecteixen necessàriament el meu nivell actual: React, per exemple, el domino amb força soltesa tot i tenir només el de fonaments, ja que l'he perfeccionat sobretot en projectes personals.",
    },
    download: { es: 'Descargar', en: 'Download', ca: 'Descarregar' },
};
</script>

<style scoped>
/* Gris brillante: base metálica con un reflejo que la recorre */
.certificate {
    background:
        linear-gradient(110deg, transparent 40%, rgb(255 255 255 / 0.85) 50%, transparent 60%) 150% 0 / 250% 100% no-repeat,
        linear-gradient(145deg, #f1f2f4, #c9ccd1 50%, #e4e6e9);
    animation: brillo 5s ease-in-out infinite;
}

@keyframes brillo {
    60%,
    to {
        background-position: -50% 0, 0 0;
    }
}

@media (prefers-reduced-motion: reduce) {
    .certificate {
        animation: none;
    }
}
</style>
