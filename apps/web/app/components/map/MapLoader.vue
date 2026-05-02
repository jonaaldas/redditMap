<script setup lang="ts">
defineProps<{
  show: boolean;
  message?: string;
}>();
</script>

<template>
  <div v-if="show" id="rmloader" style="display: flex; flex-direction: row">
    <div class="lspin" />
    <div class="ltxt">{{ message || 'Loading…' }}</div>
  </div>
</template>
