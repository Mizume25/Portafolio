<template>
  <div class="min-h-screen w-full overflow-x-hidden">

    <!--- Nav de Items --->
    <Navitems />
  </div>
</template>

<script setup lang="ts">
import Navitems from '@/components/Navitems.vue';
import Header from '@/components/Header.vue';




</script>

<style scoped>
.background--header {
  background-image: var(--bg-header);
}

.background--card {
  background-color: var(--bg-card);
}
</style>