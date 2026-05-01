<script setup lang="ts">
import type { FilterKey } from '../../../shared/types';
import { CATEGORY_FILTERS } from '../../constants/categories';

defineProps<{
  active: FilterKey;
}>();

const emit = defineEmits<{
  (e: 'update:active', value: FilterKey): void;
}>();
</script>

<template>
  <div id="rmcats">
    <button
      v-for="cat in CATEGORY_FILTERS"
      :key="cat.key"
      class="rcat"
      :class="{ on: active === cat.key }"
      @click="emit('update:active', cat.key)"
    >
      {{ cat.label }}
    </button>
  </div>
</template>
