<script setup lang="ts">
import type { Map as LMap, Marker, TileLayer } from 'leaflet';
import type { CityName, Thread } from '../../../shared/types';
import { CITIES } from '../../../shared/cities';
import { colorsFor, emojiFor } from '../../constants/categories';
import { fmt } from '../../utils/format';

const props = defineProps<{
  city: CityName;
  threads: Thread[];
  activeIndex: number;
}>();

const emit = defineEmits<{
  (e: 'select', index: number): void;
}>();

const mapEl = ref<HTMLDivElement | null>(null);
let map: LMap | null = null;
let markers: Marker[] = [];

const TILE_URLS = [
  'https://maps.wikimedia.org/osm-intl/{z}/{x}/{y}.png',
  'https://mt0.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
  'https://a.tile.openstreetmap.org/{z}/{x}/{y}.png',
];

function tryTile(L: typeof import('leaflet'), m: LMap, i: number, current: TileLayer | null = null) {
  if (i >= TILE_URLS.length) return;
  if (current) m.removeLayer(current);
  const layer = L.tileLayer(TILE_URLS[i]!, {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 19,
    crossOrigin: '',
  }).addTo(m);
  let ok = false;
  layer.once('tileload', () => {
    ok = true;
  });
  layer.once('tileerror', () => {
    if (!ok) setTimeout(() => tryTile(L, m, i + 1, layer), 200);
  });
}

function clearPins() {
  if (!map) return;
  markers.forEach((m) => map!.removeLayer(m));
  markers = [];
}

function renderPins(L: typeof import('leaflet'), threads: Thread[]) {
  if (!map) return;
  clearPins();
  threads.forEach((t, i) => {
    if (!t.lat || !t.lng) return;
    const colors = colorsFor(t.tag);
    const icon = L.divIcon({
      className: '',
      html:
        `<div class="rpin" data-idx="${i}" style="background:${colors.dot}">` +
        emojiFor(t.tag) +
        `<div class="rpbadge">${fmt(t.upvotes)}</div></div>`,
      iconSize: [40, 40],
      iconAnchor: [20, 20],
    });
    const m = L.marker([t.lat, t.lng], { icon }).addTo(map!);
    m.on('click', () => emit('select', i));
    markers.push(m);
  });
}

function applyActivePin(idx: number) {
  document.querySelectorAll<HTMLElement>('.rpin.on').forEach((el) => el.classList.remove('on'));
  if (idx < 0) return;
  const el = document.querySelector<HTMLElement>(`.rpin[data-idx="${idx}"]`);
  el?.classList.add('on');
  const t = props.threads[idx];
  if (t && t.lat && t.lng && map) map.panTo([t.lat, t.lng], { animate: true, duration: 0.5 });
}

onMounted(async () => {
  const L = await import('leaflet');
  await import('leaflet/dist/leaflet.css');

  const cd = CITIES[props.city];
  map = L.map(mapEl.value!, { center: cd.c, zoom: cd.z });
  tryTile(L, map, 0);
  setTimeout(() => map?.invalidateSize(), 300);

  watch(
    () => props.city,
    (name) => {
      const c = CITIES[name];
      map?.setView(c.c, c.z);
    },
  );

  watch(
    () => props.threads,
    (threads) => {
      renderPins(L, threads);
      const pts = threads
        .filter((t) => t.lat && t.lng)
        .map((t) => [t.lat, t.lng] as [number, number]);
      if (pts.length > 1) map?.fitBounds(pts, { padding: [90, 90], maxZoom: 15 });
      else if (pts.length === 1) map?.setView(pts[0]!, 15);
    },
    { deep: false },
  );

  watch(() => props.activeIndex, applyActivePin);
});

onBeforeUnmount(() => {
  clearPins();
  map?.remove();
  map = null;
});
</script>

<template>
  <div id="rmmap" ref="mapEl" />
</template>
