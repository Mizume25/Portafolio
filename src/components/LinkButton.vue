<script setup lang="ts">
import type { LucideIcon } from '@lucide/vue';
import type { SimpleIcon } from 'simple-icons';


const props = defineProps<{
    label: string,
    icon: LucideIcon | SimpleIcon
    stl: string
}>();

</script>

<template>

    <!---Boton de la app --->
    <a class="group flex flex-row items-center justify-center lg:justify-center gap-2  h-10 p-4 lg:ps-2 lg:pe-2 rounded-xl nav-items"
        :class="props.stl">
        <component :is="props.icon" :size="20" class="shrink-0" />
        <span class="hidden lg:block capitalize whitespace-nowrap">
            {{ props.label }}
        </span>
    </a>
</template>



<style lang="scss" scoped></style>