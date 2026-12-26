<script setup lang="ts">
import { computed } from 'vue';
import { ArrowUpRight } from '@lucide/vue';
import type { Icon } from '@tabler/icons-vue';

const props = defineProps<{
    nombre: string,
    usuario: string,
    href: string,
    logo: Icon,
    /** Color de la red: tiene que contrastar con el blanco */
    marca: string
}>();

const externo = computed(() => props.href.startsWith('http'));
</script>

<template>
    <a class="red" :href="href" :style="{ '--marca': marca }" :target="externo ? '_blank' : undefined"
        :rel="externo ? 'noopener noreferrer' : undefined">
        <span class="red-logo">
            <component :is="logo" :size="30" aria-hidden="true" />
        </span>

        <span class="red-texto">
            <span class="red-nombre">{{ nombre }}</span>
            <span class="red-usuario">{{ usuario }}</span>
        </span>

        <span class="red-flecha" aria-hidden="true">
            <ArrowUpRight :size="24" />
            <ArrowUpRight :size="24" />
        </span>
    </a>
</template>

<style scoped>
.red {
    /* Ajustes del botón */
    --sobre-marca: #ffffff;
    --logo: 3.5rem;
    --margen: 0.5rem;
    --radio: 1.25rem;
    --duracion: 0.55s;
    --curva: cubic-bezier(0.22, 1, 0.36, 1);
    --rebote: cubic-bezier(0.34, 1.56, 0.64, 1);

    position: relative;
    isolation: isolate;
    overflow: hidden;
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: var(--margen);
    padding-inline-end: 1.25rem;
    border-radius: var(--radio);
    background: color-mix(in srgb, var(--primary) 45%, var(--background));
    color: var(--text);
    transition:
        color 0.25s ease,
        scale 0.3s var(--rebote);
}

/* La mancha de color: nace en el centro del logo e inunda el botón */
.red::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: var(--marca);
    clip-path: circle(0 at calc(var(--margen) + var(--logo) / 2) 50%);
    transition: clip-path var(--duracion) var(--curva);
}

.red-logo {
    flex-shrink: 0;
    display: grid;
    place-items: center;
    width: var(--logo);
    height: var(--logo);
    border-radius: calc(var(--radio) - var(--margen));
    background: var(--marca);
    color: var(--sobre-marca);
    transition:
        background-color 0.25s ease,
        color 0.25s ease,
        rotate var(--duracion) var(--rebote);
}

.red-texto {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    transition: translate var(--duracion) var(--curva);
}

.red-nombre {
    font-size: 1.125rem;
    font-weight: 600;
    line-height: 1.3;
}

.red-usuario {
    font-size: 0.875rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

/* Dos flechas apiladas: una sale por la esquina y la otra entra detrás */
.red-flecha {
    flex-shrink: 0;
    display: grid;
    overflow: hidden;
}

.red-flecha > * {
    grid-area: 1 / 1;
    transition: translate var(--duracion) var(--curva);
}

.red-flecha > :last-child {
    translate: -100% 100%;
}

.red:focus-visible {
    outline: 3px solid var(--text);
    outline-offset: 3px;
}

.red:active {
    scale: 0.97;
}

/* :active cubre el móvil, donde no hay hover */
.red:is(:hover, :focus-visible, :active) {
    color: var(--sobre-marca);

    &::before {
        clip-path: circle(150% at calc(var(--margen) + var(--logo) / 2) 50%);
    }

    .red-logo {
        background: var(--sobre-marca);
        color: var(--marca);
        rotate: -8deg;
    }

    .red-texto {
        translate: 0.25rem 0;
    }

    .red-flecha > :first-child {
        translate: 100% -100%;
    }

    .red-flecha > :last-child {
        translate: 0 0;
    }
}

/* Sin movimiento: solo cambia el color */
@media (prefers-reduced-motion: reduce) {
    .red,
    .red *,
    .red::before {
        transition: none;
    }

    .red:active {
        scale: 1;
    }

    .red:is(:hover, :focus-visible, :active) :is(.red-logo, .red-texto) {
        rotate: none;
        translate: none;
    }
}
</style>
