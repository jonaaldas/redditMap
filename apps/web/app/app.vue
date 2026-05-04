<script setup lang="ts">
import { Analytics } from '@vercel/analytics/nuxt';

const mode = import.meta.dev ? 'development' : 'production';
</script>

<template>
  <NuxtPage />
  <Analytics :mode="mode" />
</template>
