<script setup lang="ts">
import type { CityName } from '../../../shared/types';
import { CITY_NAMES } from '../../../shared/cities';

defineProps<{
  city: CityName;
  busy: boolean;
}>();

const emit = defineEmits<{
  (e: 'update:city', value: CityName): void;
  (e: 'explore'): void;
}>();
</script>

<template>
  <nav id="rmnav">
    <div id="rmlogo">Reddit<b>Maps</b></div>
    <select
      id="rmcitysel"
      :value="city"
      @change="emit('update:city', ($event.target as HTMLSelectElement).value as CityName)"
    >
      <option v-for="name in CITY_NAMES" :key="name" :value="name">{{ name }}</option>
    </select>
    <button id="rmgo" :disabled="busy" @click="emit('explore')">Explore ↗</button>
  </nav>
</template>
