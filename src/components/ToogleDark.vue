<template>
    <button
        class=" fill-in flex flex-row justify-center items-center rounded-xl enlarge-item bg-nav-items text-nav-text  p-2 lg:w-10 h-10 "
        @click="toggleDark">
        <component :is="isDark ? Sun : Moon" />
    </button>
</template>

<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue';
import { useTheme } from '@/stores/theme';

const { isDark, toggleDark } = useTheme();
</script>

<style lang="scss" scoped></style>