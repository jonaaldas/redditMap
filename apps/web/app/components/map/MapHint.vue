<script setup lang="ts">
defineProps<{
  show: boolean;
  message: string;
  error?: boolean;
}>();
</script>

<template>
  <div v-if="show" id="rmhint">
    <div class="hpill" :style="{ color: error ? '#ea0027' : '#878a8c' }">
      {{ message }}
    </div>
  </div>
</template>
