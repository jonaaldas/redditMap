<script setup lang="ts">
import type { CityName, FilterKey, Thread } from '../../shared/types';
import MapNav from '../components/map/MapNav.vue';
import CategoryChips from '../components/map/CategoryChips.vue';
import MapLoader from '../components/map/MapLoader.vue';
import MapHint from '../components/map/MapHint.vue';
import ThreadCarousel from '../components/map/ThreadCarousel.vue';
import ApiKeyModal from '../components/map/ApiKeyModal.vue';
import LeafletCanvas from '../components/map/LeafletCanvas.vue';

useHead({ title: 'RedditMaps — Explore' });

const city = ref<CityName>('San Francisco');
const filter = ref<FilterKey>('all');
const activeIndex = ref(-1);

const allThreads = ref<Thread[]>([]);
const caption = ref('');

const loading = ref(false);
const loadingMessage = ref('Loading…');
const busy = computed(() => loading.value);

const hint = ref({ show: true, message: 'Pick a city and tap Explore ↗', error: false });
const modalOpen = ref(false);
const redditClientId = ref<string | null>(null);

const visibleThreads = computed(() =>
  filter.value === 'all'
    ? allThreads.value
    : allThreads.value.filter((t) => t.tag === filter.value),
);

watch(filter, () => {
  activeIndex.value = -1;
});

watch(city, () => {
  allThreads.value = [];
  activeIndex.value = -1;
  caption.value = '';
  hint.value = { show: true, message: 'Pick a city and tap Explore ↗', error: false };
});

async function exploreReddit(clientId: string) {
  hint.value.show = false;
  loading.value = true;
  loadingMessage.value = 'Fetching live Reddit posts…';
  try {
    const { threads } = await $fetch<{ threads: Thread[] }>('/api/reddit', {
      method: 'POST',
      body: { city: city.value, clientId },
    });
    allThreads.value = threads;
    activeIndex.value = -1;
    caption.value = `✦ Live Reddit posts · ${threads.length} threads`;
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : 'Something went wrong';
    hint.value = { show: true, message: '⚠️ ' + msg, error: true };
  } finally {
    loading.value = false;
  }
}

async function exploreAI() {
  hint.value.show = false;
  loading.value = true;
  loadingMessage.value = 'Generating AI preview…';
  try {
    const { threads } = await $fetch<{ threads: Thread[] }>('/api/ai', {
      method: 'POST',
      body: { city: city.value },
    });
    allThreads.value = threads;
    activeIndex.value = -1;
    caption.value = '✦ AI-generated previews — tap Open Reddit ↗ to find real threads';
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : 'Something went wrong';
    hint.value = { show: true, message: '⚠️ ' + msg, error: true };
  } finally {
    loading.value = false;
  }
}

function onExploreClick() {
  if (redditClientId.value) {
    exploreReddit(redditClientId.value);
  } else {
    modalOpen.value = true;
  }
}

function onConnect(clientId: string) {
  redditClientId.value = clientId;
  modalOpen.value = false;
  exploreReddit(clientId);
}

function onUseAI() {
  modalOpen.value = false;
  exploreAI();
}

function onSelect(i: number) {
  activeIndex.value = i;
}

function onOpen(url: string) {
  if (import.meta.client) window.open(url, '_blank');
}
</script>

<template>
  <div id="rm">
    <LeafletCanvas
      :city="city"
      :threads="visibleThreads"
      :active-index="activeIndex"
      @select="onSelect"
    />

    <MapNav v-model:city="city" :busy="busy" @explore="onExploreClick" />
    <CategoryChips v-model:active="filter" />

    <MapLoader :show="loading" :message="loadingMessage" />
    <MapHint :show="hint.show" :message="hint.message" :error="hint.error" />

    <ThreadCarousel
      v-if="allThreads.length"
      :threads="visibleThreads"
      :active-index="activeIndex"
      :caption="caption"
      :filter="filter"
      @select="onSelect"
      @open="onOpen"
    />

    <ApiKeyModal :show="modalOpen" @connect="onConnect" @use-ai="onUseAI" />
  </div>
</template>

<style>
#rm {
  position: relative;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #f6f7f8;
}

#rmmap {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: #e8e0d8;
}

#rmnav {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 500;
  background: rgba(255, 255, 255, 0.97);
  border-bottom: 1px solid #edeff1;
  height: 52px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  gap: 10px;
}

#rmlogo {
  font-size: 17px;
  font-weight: 900;
  color: #1c1c1c;
  flex-shrink: 0;
  letter-spacing: -0.4px;
}
#rmlogo b {
  color: #ff4500;
}

#rmcitysel {
  background: #f6f7f8;
  border: 1px solid #edeff1;
  border-radius: 8px;
  padding: 5px 10px;
  color: #1c1c1c;
  font-size: 13px;
  font-family: inherit;
  cursor: pointer;
  outline: none;
  flex: 1;
  min-width: 0;
}

#rmgo {
  background: #ff4500;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 7px 16px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  flex-shrink: 0;
  white-space: nowrap;
}
#rmgo:disabled {
  background: #ccc;
  cursor: default;
}

#rmcats {
  position: absolute;
  top: 52px;
  left: 0;
  right: 0;
  z-index: 499;
  display: flex;
  gap: 5px;
  padding: 8px 14px;
  overflow-x: auto;
  background: rgba(255, 255, 255, 0.95);
  border-bottom: 1px solid #edeff1;
}
#rmcats::-webkit-scrollbar {
  display: none;
}

.rcat {
  padding: 5px 13px;
  border-radius: 100px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid #edeff1;
  color: #878a8c;
  background: #fff;
  font-family: inherit;
  flex-shrink: 0;
  white-space: nowrap;
}
.rcat.on {
  border-color: #ff4500;
  color: #fff;
  background: #ff4500;
}

#rmloader {
  position: absolute;
  inset: 0;
  z-index: 600;
  background: rgba(255, 255, 255, 0.88);
  align-items: center;
  justify-content: center;
}

.lspin {
  width: 30px;
  height: 30px;
  border: 3px solid #edeff1;
  border-top-color: #ff4500;
  border-radius: 50%;
  animation: sp 0.7s linear infinite;
  flex-shrink: 0;
}

@keyframes sp {
  to {
    transform: rotate(360deg);
  }
}

.ltxt {
  font-size: 14px;
  color: #878a8c;
  font-weight: 600;
  margin-left: 12px;
}

#rmhint {
  position: absolute;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 400;
  white-space: nowrap;
  pointer-events: none;
}

.hpill {
  display: inline-block;
  background: rgba(255, 255, 255, 0.97);
  border: 1px solid #edeff1;
  border-radius: 100px;
  padding: 10px 22px;
  font-size: 13px;
  color: #878a8c;
  font-weight: 500;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12);
}

#rmbottom {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 500;
  background: linear-gradient(transparent, rgba(255, 255, 255, 0.6) 25%, rgba(255, 255, 255, 0.98));
}

#rmai {
  padding: 6px 14px 0;
  font-size: 10px;
  color: #878a8c;
}

#rmcards {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding: 16px 14px 20px;
  -webkit-overflow-scrolling: touch;
}
#rmcards::-webkit-scrollbar {
  display: none;
}

.rtc {
  flex-shrink: 0;
  width: 260px;
  background: #fff;
  border: 1.5px solid #edeff1;
  border-radius: 14px;
  padding: 13px;
  cursor: pointer;
  box-shadow: 0 2px 14px rgba(0, 0, 0, 0.07);
  transition: border-color 0.2s, box-shadow 0.2s;
}
.rtc.on {
  border-color: #ff4500;
  box-shadow: 0 4px 22px rgba(255, 69, 0, 0.18);
}

.rtc-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 6px;
}

.rdot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.rsr {
  font-size: 11px;
  font-weight: 700;
  color: #ff4500;
  font-family: monospace;
}

.rag {
  font-size: 10px;
  color: #878a8c;
  margin-left: auto;
}

.rplace {
  font-size: 10px;
  color: #0b7a6e;
  font-weight: 600;
  margin-bottom: 4px;
}

.rtitle {
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;
  color: #1c1c1c;
  margin-bottom: 5px;
}

.rsnip {
  font-size: 11px;
  color: #878a8c;
  line-height: 1.5;
  margin-bottom: 8px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.rfoot {
  display: flex;
  align-items: center;
  gap: 6px;
}

.rvt {
  font-size: 11px;
  font-weight: 700;
  color: #ff4500;
  font-family: monospace;
}

.rcm {
  font-size: 11px;
  color: #878a8c;
  font-family: monospace;
}

.rbadge {
  padding: 2px 7px;
  border-radius: 100px;
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.rlink {
  margin-left: auto;
  font-size: 11px;
  font-weight: 700;
  color: #0079d3;
  white-space: nowrap;
  flex-shrink: 0;
}

.rpin {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 3px solid #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  cursor: pointer;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.28);
  position: relative;
  user-select: none;
  transition: transform 0.15s;
}
.rpin.on {
  transform: scale(1.22);
}

.rpbadge {
  position: absolute;
  top: -7px;
  right: -7px;
  background: #ff4500;
  color: #fff;
  font-size: 8px;
  font-weight: 700;
  border-radius: 100px;
  padding: 1px 5px;
  min-width: 18px;
  text-align: center;
  border: 2px solid #fff;
  line-height: 1.5;
  font-family: monospace;
}

#rmmodal {
  position: absolute;
  inset: 0;
  z-index: 700;
  background: rgba(0, 0, 0, 0.45);
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.rmcard {
  background: #fff;
  border-radius: 16px;
  padding: 28px 24px;
  max-width: 360px;
  width: 100%;
  text-align: center;
  box-shadow: 0 12px 48px rgba(0, 0, 0, 0.18);
}
.rmcard h2 {
  font-size: 17px;
  font-weight: 800;
  color: #1c1c1c;
  margin: 10px 0 8px;
}
.rmcard p {
  font-size: 13px;
  color: #878a8c;
  line-height: 1.65;
  margin-bottom: 16px;
}
.rmcard p a {
  color: #ff4500;
  text-decoration: none;
  font-weight: 600;
}
.rmcard input {
  width: 100%;
  padding: 10px 12px;
  border: 1.5px solid #edeff1;
  border-radius: 8px;
  font-size: 13px;
  font-family: monospace;
  outline: none;
  margin-bottom: 10px;
}
.rmcard input:focus {
  border-color: #ff4500;
}

.rmbtn {
  width: 100%;
  background: #ff4500;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 11px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  margin-bottom: 6px;
}
.rmbtn-ghost {
  width: 100%;
  background: transparent;
  color: #878a8c;
  border: none;
  padding: 8px;
  font-size: 12px;
  cursor: pointer;
  font-family: inherit;
}

.leaflet-control-attribution {
  font-size: 9px !important;
}
.leaflet-control-zoom {
  margin-top: 112px !important;
}
</style>
