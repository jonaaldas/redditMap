<script setup lang="ts">
useHead({ link: [{ rel: 'icon', href: 'data:,' }] });
</script>

<template>
  <main class="policy">
    <slot />
    <footer>
      <a href="/terms">Terms of Service</a>
      <a href="/privacy">Privacy Policy</a>
    </footer>
  </main>
</template>

<style scoped>
.policy {
  max-width: 50rem;
  margin: 0 auto;
  padding: clamp(2rem, 7vw, 5rem) 1.25rem;
  color: #202925;
  line-height: 1.65;
}
.policy :deep(h1) {
  font-size: clamp(2rem, 6vw, 3rem);
  line-height: 1.12;
  font-weight: 700;
}
.policy :deep(h2) {
  margin-top: 2.25rem;
  font-size: 1.4rem;
  font-weight: 600;
}
.policy :deep(p), .policy :deep(table) { margin-top: 1rem; }
.policy :deep(time) { color: #536059; }
.policy :deep(table) { width: 100%; border-collapse: collapse; }
.policy :deep(th), .policy :deep(td) {
  border-bottom: 1px solid #ced8d2;
  padding: 0.65rem 0.5rem;
  text-align: left;
  vertical-align: top;
  overflow-wrap: anywhere;
}
.policy :deep(th:first-child) { width: 30%; }
.policy :deep(code) { font-size: 0.88em; }
.policy :deep(a) { color: #155b45; text-decoration: underline; text-underline-offset: 3px; }
footer { margin-top: 2.5rem; display: flex; gap: 1.25rem; }
</style>
