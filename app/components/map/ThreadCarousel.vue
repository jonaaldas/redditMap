<script setup lang="ts">
import type { Thread, FilterKey } from '../../../shared/types';
import ThreadCard from './ThreadCard.vue';

const props = defineProps<{
  threads: Thread[];
  activeIndex: number;
  caption: string;
  filter: FilterKey;
}>();

const emit = defineEmits<{
  (e: 'select', index: number): void;
  (e: 'open', url: string): void;
}>();

const cardsRef = ref<HTMLElement | null>(null);

watch(
  () => props.activeIndex,
  async (i) => {
    if (i < 0) return;
    await nextTick();
    const el = cardsRef.value?.querySelector<HTMLElement>(`[data-idx="${i}"]`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  },
);
</script>

<template>
  <div id="rmbottom" style="display: block">
    <div id="rmai">{{ caption }}</div>
    <div id="rmcards" ref="cardsRef">
      <div
        v-if="!threads.length"
        style="padding: 14px 4px; font-size: 13px; color: #878a8c; flex-shrink: 0"
      >
        No {{ filter }} threads — try All.
      </div>
      <ThreadCard
        v-for="(t, i) in threads"
        :key="i"
        :data-idx="i"
        :thread="t"
        :index="i"
        :active="i === activeIndex"
        @select="emit('select', $event)"
        @open="emit('open', $event)"
      />
    </div>
  </div>
</template>
