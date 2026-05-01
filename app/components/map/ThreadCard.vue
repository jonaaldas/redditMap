<script setup lang="ts">
import type { Thread } from '../../../shared/types';
import { colorsFor } from '../../constants/categories';
import { fmt } from '../../utils/format';

const props = defineProps<{
  thread: Thread;
  index: number;
  active: boolean;
}>();

const emit = defineEmits<{
  (e: 'select', index: number): void;
  (e: 'open', url: string): void;
}>();

const colors = computed(() => colorsFor(props.thread.tag));

const url = computed(() =>
  props.thread.permalink
    ? 'https://reddit.com' + props.thread.permalink
    : `https://www.reddit.com/r/${props.thread.subreddit}/search/?q=${encodeURIComponent(
        props.thread.place_name || props.thread.title.slice(0, 40),
      )}&restrict_sr=1&sort=top`,
);

function onClick(e: MouseEvent) {
  if ((e.target as HTMLElement).classList.contains('rlink')) {
    emit('open', url.value);
    return;
  }
  emit('select', props.index);
}
</script>

<template>
  <div class="rtc" :class="{ on: active }" @click="onClick">
    <div class="rtc-row">
      <div class="rdot" :style="{ background: colors.dot }" />
      <span class="rsr">r/{{ thread.subreddit }}</span>
      <span class="rag">{{ thread.time_ago }}</span>
    </div>
    <div v-if="thread.place_name" class="rplace">📌 {{ thread.place_name }}</div>
    <div class="rtitle">{{ thread.title }}</div>
    <div class="rsnip">{{ thread.snippet }}</div>
    <div class="rfoot">
      <span class="rvt">▲ {{ fmt(thread.upvotes) }}</span>
      <span class="rcm">💬 {{ thread.comments }}</span>
      <span class="rbadge" :style="{ background: colors.bg, color: colors.c }">{{ thread.tag }}</span>
      <span class="rlink">Open Reddit ↗</span>
    </div>
  </div>
</template>
