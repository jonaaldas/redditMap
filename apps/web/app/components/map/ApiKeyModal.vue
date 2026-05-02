<script setup lang="ts">
defineProps<{
  show: boolean;
}>();

const emit = defineEmits<{
  (e: 'connect', clientId: string): void;
  (e: 'use-ai'): void;
}>();

const key = ref('');

function connect() {
  const trimmed = key.value.trim();
  if (!trimmed) return;
  emit('connect', trimmed);
}
</script>

<template>
  <div v-if="show" id="rmmodal" style="display: flex">
    <div class="rmcard">
      <div style="font-size: 28px">🔑</div>
      <h2>Connect Reddit API</h2>
      <p>
        Free setup — 2 minutes:<br>
        1. Go to
        <a href="https://www.reddit.com/prefs/apps" target="_blank">reddit.com/prefs/apps</a><br>
        2. Create an <strong>installed app</strong><br>
        3. Any redirect URI (e.g. http://localhost)<br>
        4. Paste your <strong>client_id</strong> below
      </p>
      <input
        v-model="key"
        type="text"
        placeholder="client_id (e.g. abc123XYZ…)"
        autocomplete="off"
        autocorrect="off"
        spellcheck="false"
        @keyup.enter="connect"
      >
      <button class="rmbtn" @click="connect">Connect & Explore Live Posts</button>
      <button class="rmbtn-ghost" @click="emit('use-ai')">Use AI preview mode instead</button>
    </div>
  </div>
</template>
