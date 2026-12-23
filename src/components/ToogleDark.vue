<template>
    <button
        class=" fill-in flex flex-row justify-center items-center rounded-xl enlarge-item bg-nav-items text-nav-text  p-2 lg:w-10 h-10 "
        @click="toogle">
        <component :is="icon" />
    </button>
</template>

<script setup lang="ts">
import { Moon, Sun, type LucideIcon } from '@lucide/vue';
import { ref } from 'vue';

function toggleDark() {
    document.documentElement.classList.toggle('dark')
}


let icon = ref<LucideIcon>(Moon);

const toogle = () => {
    icon.value = icon.value == Moon ? Sun : Moon;
    toggleDark();
}



</script>

<style lang="scss" scoped></style>