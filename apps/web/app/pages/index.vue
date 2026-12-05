<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';

const landing = ref<HTMLElement | null>(null);
const routePath = ref<SVGPathElement | null>(null);
const pathLength = ref(580);
const elapsed = ref(0);
const phaseDuration = 5500;
const phase = computed(() => (elapsed.value < phaseDuration ? 'mod' : 'app'));
const modTime = computed(() => (phase.value === 'mod' ? elapsed.value : 0));
const appTime = computed(() => (phase.value === 'app' ? elapsed.value - phaseDuration : 0));
const demoProgress = computed(() => ((elapsed.value % phaseDuration) / phaseDuration) * 100);
const routeProgress = computed(() => {
  const progress = Math.min(Math.max((appTime.value - 400) / 2200, 0), 1);
  return progress < 0.5 ? 2 * progress * progress : -1 + (4 - 2 * progress) * progress;
});
const routePoint = computed(
  () => routePath.value?.getPointAtLength(routeProgress.value * pathLength.value) ?? { x: 42, y: 168 }
);

let startTime = 0;
let animationFrame = 0;
let observer: IntersectionObserver | undefined;

function selectPhase(selected: 'mod' | 'app') {
  const offset = selected === 'mod' ? 0 : phaseDuration;
  startTime = performance.now() - offset;
  elapsed.value = offset;
}

function tick(timestamp: number) {
  elapsed.value = (timestamp - startTime) % (phaseDuration * 2);
  animationFrame = requestAnimationFrame(tick);
}

onMounted(() => {
  pathLength.value = routePath.value?.getTotalLength() || 580;
  startTime = performance.now();
  animationFrame = requestAnimationFrame(tick);
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer?.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.07 }
  );
  landing.value?.querySelectorAll('.fu').forEach((element) => observer?.observe(element));
});

onUnmounted(() => {
  cancelAnimationFrame(animationFrame);
  observer?.disconnect();
});

const subs = [
  'r/nyc',
  'r/LosAngeles',
  'r/chicago',
  'r/Austin',
  'r/Seattle',
  'r/Tokyo',
  'r/london',
  'r/paris',
  'r/berlin',
  'r/toronto',
  'r/boston',
  'r/Portland',
  'r/Denver',
  'r/Miami',
  'r/Atlanta',
  'r/SanFrancisco',
  'r/Vancouver',
  'r/Amsterdam',
  'r/Sydney',
  'r/Barcelona',
  'r/Nashville',
  'r/bogota',
  'r/Colombia',
  'r/InternationalAndes',
  'r/AskNYC',
  'r/AskSF',
  'r/Singapore',
  'r/Seoul',
];
const tickerSubs = [...subs, ...subs];
const configGroups = ref([
  [
    { label: '100', active: false },
    { label: '200', active: true },
    { label: '500', active: false },
  ],
  [
    { label: '7 days', active: false },
    { label: '30 days', active: true },
    { label: '90 days', active: false },
    { label: 'All time', active: false },
  ],
  [
    { label: '🥘 Food', active: true },
    { label: '💎 Gems', active: true },
    { label: '🔒 Safety', active: true },
    { label: '💻 Cowork', active: false },
    { label: '📍 Tips', active: true },
    { label: '🎉 Events', active: false },
  ],
]);
</script>

<template>
  <div ref="landing" class="landing-page">
    <!-- NAV -->
    <nav>
      <a href="#" class="nav-logo">
        <div class="snoo">
          <svg width="16" height="16" viewBox="0 0 20 20" fill="white">
            <path
              d="M18 10c0-1.1-.9-2-2-2-.5 0-1 .2-1.3.5C13.3 7.6 11.7 7 10 7h-.1l.9-3 2.5.5c0 .6.5 1 1 1s1-.4 1-1-.4-1-1-1c-.4 0-.8.3-.9.6L10.7 3.6c-.1 0-.2.1-.2.2l-1 3.3C7.7 7.2 6.2 7.8 5.3 8.5 5 8.2 4.5 8 4 8c-1.1 0-2 .9-2 2 0 .8.5 1.5 1.2 1.8 0 .2-.1.4-.1.6 0 2.5 2.7 4.6 6 4.6s6-2.1 6-4.6c0-.2 0-.4-.1-.6.6-.4 1-1 1-1.8zM7.5 11c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1zm5 0c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1zm-2.5 3c-1.4 0-2.5-.6-2.5-1h5c0 .4-1.1 1-2.5 1z"
            />
          </svg>
        </div>
        Reddit<span class="r">Maps</span>
      </a>
      <div class="nright">
        <a href="#mod-tool" class="nlink">For Mods</a>
        <a href="#the-app" class="nlink">The App</a>
        <a href="https://reddit.com" target="_blank" rel="noopener noreferrer" class="nbtn"
          >Open on Reddit ↗</a
        >
      </div>
    </nav>

    <!-- HERO -->
    <div class="hero-wrap">
      <div class="hero">
        <!-- Left -->
        <div>
          <div class="hbadge"><span class="btag">Live</span> Two ways to explore Reddit differently</div>
          <h1>Reddit,<br />but make it<br />a <span class="hl">map.</span></h1>
          <p class="hsub">
            A mod tool that visualizes your community geographically — and an app that brings Reddit's local
            knowledge to your route. Same idea. Two different superpowers.
          </p>
          <div class="hpills">
            <a href="#mod-tool" class="hpill primary">🛠️ For Mods</a>
            <a href="#the-app" class="hpill ghost">🗺️ The App</a>
          </div>
        </div>

        <!-- RIGHT: LIVE DEMO -->
        <div class="demo-outer">
          <!-- Switcher + progress -->
          <div class="demo-switcher">
            <button
              class="dsw-tab"
              id="dtab0"
              type="button"
              :class="{ active: phase === 'mod' }"
              :aria-pressed="phase === 'mod'"
              @click="selectPhase('mod')"
            >
              🛠️ Mod Tool
            </button>
            <button
              class="dsw-tab"
              id="dtab1"
              type="button"
              :class="{ active: phase === 'app', blue: phase === 'app' }"
              :aria-pressed="phase === 'app'"
              @click="selectPhase('app')"
            >
              🗺️ The App
            </button>
            <div class="demo-prog-wrap">
              <div
                class="demo-prog-bar"
                id="dpbar"
                :class="{ blue: phase === 'app' }"
                :style="{ width: `${demoProgress}%` }"
              ></div>
            </div>
          </div>

          <!-- Browser frame -->
          <div class="demo-frame">
            <div class="demo-browser-bar">
              <div class="trdot" style="background: #ff5f57"></div>
              <div class="trdot" style="background: #ffbd2e"></div>
              <div class="trdot" style="background: #28c840"></div>
              <div class="demo-url" id="demoUrl">
                {{ phase === 'mod' ? 'reddit.com/r/InternationalAndes' : 'redditmaps.com · Bogotá' }}
              </div>
            </div>

            <!-- ── MOD VIEW ── -->
            <div class="dview" id="modView" :class="{ active: phase === 'mod' }" v-show="phase === 'mod'">
              <div class="sub-bar">
                <span class="sub-icon-sm">🌍</span>
                <span class="sub-name">r/InternationalAndes</span>
                <span class="rm-badge">📍 RedditMaps</span>
              </div>
              <div class="filter-bar" id="fbar">
                <span class="fchip on" :class="{ vis: modTime >= 0 }">All</span>
                <span class="fchip" :class="{ vis: modTime >= 120 }">🥘 Food</span>
                <span class="fchip" :class="{ vis: modTime >= 240 }">💎 Gems</span>
                <span class="fchip" :class="{ vis: modTime >= 360 }">🔒 Safety</span>
                <span class="fchip" :class="{ vis: modTime >= 480 }">💻 Cowork</span>
              </div>

              <!-- MAP -->
              <div class="map-stage">
                <!-- Geographic features -->
                <svg class="features" viewBox="0 0 460 188" preserveAspectRatio="none">
                  <!-- Park Bogotá -->
                  <rect x="18" y="98" width="62" height="52" rx="3" fill="#C5D9A8" />
                  <text
                    x="49"
                    y="128"
                    text-anchor="middle"
                    font-size="8"
                    fill="#6A8A5A"
                    font-family="sans-serif"
                  >
                    Parque
                  </text>
                  <!-- Plaza -->
                  <rect x="195" y="68" width="30" height="22" rx="2" fill="#D4C8A8" />
                  <!-- Diagonal Carrera 7 style -->
                  <line
                    x1="0"
                    y1="188"
                    x2="460"
                    y2="55"
                    stroke="white"
                    stroke-width="4"
                    stroke-opacity=".7"
                  />
                  <!-- Water right edge -->
                  <path
                    d="M 420,0 L 460,0 L 460,188 L 440,188 Q 430,150 438,100 Q 445,60 420,0Z"
                    fill="#B8D4E8"
                    opacity=".7"
                  />
                </svg>

                <!-- PINS SVG (mod tool) -->
                <svg class="pins-layer" viewBox="0 0 460 188" id="pinsLayer">
                  <!-- Pin 1: Food, Bogotá Centro -->
                  <g class="pin-g" id="pin1" :class="{ vis: modTime > 600 }">
                    <circle cx="105" cy="72" r="17" fill="#FF4500" filter="url(#ps)" />
                    <text x="105" y="77" text-anchor="middle" font-size="13">🥘</text>
                    <rect
                      x="113"
                      y="56"
                      width="28"
                      height="15"
                      rx="7"
                      fill="white"
                      stroke="#FF4500"
                      stroke-width="1.2"
                    />
                    <text
                      x="127"
                      y="67"
                      text-anchor="middle"
                      font-size="7.5"
                      font-weight="700"
                      fill="#FF4500"
                    >
                      4.3k
                    </text>
                  </g>
                  <!-- Pin 2: Gems, Usaquén -->
                  <g class="pin-g" id="pin2" :class="{ vis: modTime > 1000 }">
                    <circle cx="310" cy="58" r="16" fill="#0DD3BB" filter="url(#ps)" />
                    <text x="310" y="63" text-anchor="middle" font-size="12">💎</text>
                    <rect
                      x="318"
                      y="43"
                      width="26"
                      height="14"
                      rx="7"
                      fill="white"
                      stroke="#0DD3BB"
                      stroke-width="1.2"
                    />
                    <text x="331" y="53" text-anchor="middle" font-size="7" font-weight="700" fill="#0DD3BB">
                      1.1k
                    </text>
                  </g>
                  <!-- Pin 3: Food, Chapinero -->
                  <g class="pin-g" id="pin3" :class="{ vis: modTime > 1350 }">
                    <circle cx="218" cy="108" r="16" fill="#FF4500" filter="url(#ps)" />
                    <text x="218" y="113" text-anchor="middle" font-size="12">🥘</text>
                    <rect
                      x="226"
                      y="93"
                      width="28"
                      height="14"
                      rx="7"
                      fill="white"
                      stroke="#FF4500"
                      stroke-width="1.2"
                    />
                    <text x="240" y="103" text-anchor="middle" font-size="7" font-weight="700" fill="#FF4500">
                      876
                    </text>
                  </g>
                  <!-- Pin 4: Food, Quito -->
                  <g class="pin-g" id="pin4" :class="{ vis: modTime > 1700 }">
                    <circle cx="365" cy="125" r="16" fill="#FF4500" filter="url(#ps)" />
                    <text x="365" y="130" text-anchor="middle" font-size="12">🥘</text>
                    <rect
                      x="373"
                      y="110"
                      width="28"
                      height="14"
                      rx="7"
                      fill="white"
                      stroke="#FF4500"
                      stroke-width="1.2"
                    />
                    <text x="387" y="120" text-anchor="middle" font-size="7" font-weight="700" fill="#FF4500">
                      2.1k
                    </text>
                  </g>
                  <!-- Pin 5: Safety -->
                  <g class="pin-g" id="pin5" :class="{ vis: modTime > 2050 }">
                    <circle cx="155" cy="148" r="15" fill="#0079D3" filter="url(#ps)" />
                    <text x="155" y="153" text-anchor="middle" font-size="11">🔒</text>
                    <rect
                      x="163"
                      y="134"
                      width="26"
                      height="13"
                      rx="6"
                      fill="white"
                      stroke="#0079D3"
                      stroke-width="1.2"
                    />
                    <text x="176" y="143" text-anchor="middle" font-size="7" font-weight="700" fill="#0079D3">
                      543
                    </text>
                  </g>
                  <!-- Pin 6: Gem, Zona Rosa -->
                  <g class="pin-g" id="pin6" :class="{ vis: modTime > 2350 }">
                    <circle cx="270" cy="80" r="15" fill="#0DD3BB" filter="url(#ps)" />
                    <text x="270" y="85" text-anchor="middle" font-size="11">💎</text>
                  </g>
                  <defs>
                    <filter id="ps" x="-30%" y="-30%" width="160%" height="160%">
                      <feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity=".2" />
                    </filter>
                  </defs>
                </svg>

                <!-- Route layer (hidden in mod view) -->
                <svg class="route-layer" viewBox="0 0 460 188" id="routeLayer" style="display: none">
                  <defs>
                    <filter id="rs" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="2" stdDeviation="3" flood-opacity=".25" />
                    </filter>
                    <marker id="rarrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                      <circle cx="3" cy="3" r="2.5" fill="#0079D3" />
                    </marker>
                  </defs>
                  <!-- Route path -->
                  <path
                    id="routePath"
                    d="M 42,168 C 80,158 115,140 155,118 S 230,88 280,78 S 360,65 418,48"
                    fill="none"
                    stroke="#0079D3"
                    stroke-width="3.5"
                    stroke-linecap="round"
                    stroke-dasharray="600"
                    stroke-dashoffset="600"
                    opacity=".9"
                  />
                  <!-- Walked path (fills as dot moves) -->
                  <path
                    id="walkedPath"
                    d="M 42,168 C 80,158 115,140 155,118 S 230,88 280,78 S 360,65 418,48"
                    fill="none"
                    stroke="#FF4500"
                    stroke-width="3.5"
                    stroke-linecap="round"
                    stroke-dasharray="600"
                    stroke-dashoffset="600"
                    opacity=".9"
                  />
                  <!-- Moving dot -->
                  <circle
                    id="routeDot"
                    cx="42"
                    cy="168"
                    r="7"
                    fill="#0079D3"
                    filter="url(#rs)"
                    style="display: none"
                  />
                  <circle
                    id="routeDotOuter"
                    cx="42"
                    cy="168"
                    r="12"
                    fill="rgba(0,121,211,.2)"
                    style="display: none"
                  />
                  <!-- Thread popups on route -->
                  <g id="popup1" opacity="0" transform="translate(155,118)">
                    <rect
                      x="-58"
                      y="-38"
                      width="116"
                      height="34"
                      rx="8"
                      fill="white"
                      stroke="#E5E7EB"
                      stroke-width="1"
                    />
                    <text x="0" y="-22" text-anchor="middle" font-size="7.5" font-weight="700" fill="#FF4500">
                      r/bogota
                    </text>
                    <text x="0" y="-12" text-anchor="middle" font-size="7" fill="#576069">
                      Masa Madre — go early 🥐
                    </text>
                    <text x="0" y="-3" text-anchor="middle" font-size="6.5" fill="#9CA3AF">
                      ▲ 876 · 0.2 mi away
                    </text>
                    <polygon points="0,0 -5,-4 5,-4" fill="white" />
                  </g>
                  <g id="popup2" opacity="0" transform="translate(295,72)">
                    <rect
                      x="-60"
                      y="-38"
                      width="120"
                      height="34"
                      rx="8"
                      fill="white"
                      stroke="#E5E7EB"
                      stroke-width="1"
                    />
                    <text x="0" y="-22" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0DD3BB">
                      r/Colombia
                    </text>
                    <text x="0" y="-12" text-anchor="middle" font-size="7" fill="#576069">
                      Zona Rosa coffee is 🔥
                    </text>
                    <text x="0" y="-3" text-anchor="middle" font-size="6.5" fill="#9CA3AF">
                      ▲ 2.4k · 0.4 mi away
                    </text>
                    <polygon points="0,0 -5,-4 5,-4" fill="white" />
                  </g>
                </svg>
              </div>

              <!-- Thread cards -->
              <div class="thread-tray" id="modThreads">
                <div class="mini-thread" id="mt1" :class="{ vis: modTime > 2900 }">
                  <div class="mt-top">
                    <span class="mt-sub">r/InternationalAndes</span><span class="mt-ago">3d ago</span>
                  </div>
                  <div class="mt-loc">📍 Usaquén, Bogotá</div>
                  <div class="mt-title">
                    Best Asian restaurants in Bogotá? Here's my actual ranking after 3 years
                  </div>
                  <div class="mt-footer">
                    <span class="mt-stat"><span class="mt-arr">▲</span> 4.3k</span>
                    <span class="mt-stat">💬 312</span>
                    <span class="mt-tag tag-food">FOOD</span>
                    <a href="https://reddit.com" class="mt-open">Open Reddit ↗</a>
                  </div>
                </div>
                <div class="mini-thread" id="mt2" :class="{ vis: modTime > 3600 }">
                  <div class="mt-top">
                    <span class="mt-sub tl">r/InternationalAndes</span><span class="mt-ago">1d ago</span>
                  </div>
                  <div class="mt-loc">📍 Zona Rosa, Bogotá</div>
                  <div class="mt-title">
                    Hidden gems in Zona Rosa — the spots locals actually go to (not the tourist traps)
                  </div>
                  <div class="mt-footer">
                    <span class="mt-stat"><span class="mt-arr">▲</span> 1.1k</span>
                    <span class="mt-stat">💬 87</span>
                    <span class="mt-tag tag-gem">GEM</span>
                    <a href="https://reddit.com" class="mt-open">Open Reddit ↗</a>
                  </div>
                </div>
              </div>
            </div>

            <!-- ── APP VIEW ── -->
            <div class="dview" id="appView" :class="{ active: phase === 'app' }" v-show="phase === 'app'">
              <div class="app-search">
                <div class="asr">
                  <div class="asr-dot org"></div>
                  Hotel Sofitel, Bogotá
                </div>
                <div style="display: flex; align-items: center; gap: 8px; padding-left: 4px">
                  <div class="asr-line"></div>
                </div>
                <div class="asr">
                  <div class="asr-dot blu"></div>
                  Masa Madre · 0.8 mi · 16 min walk
                </div>
              </div>

              <!-- APP MAP (same stage, route shown) -->
              <div class="map-stage" id="appMapStage">
                <svg class="features" viewBox="0 0 460 188" preserveAspectRatio="none">
                  <rect x="18" y="98" width="62" height="52" rx="3" fill="#C5D9A8" />
                  <rect x="195" y="68" width="30" height="22" rx="2" fill="#D4C8A8" />
                  <line
                    x1="0"
                    y1="188"
                    x2="460"
                    y2="55"
                    stroke="white"
                    stroke-width="4"
                    stroke-opacity=".7"
                  />
                  <path
                    d="M 420,0 L 460,0 L 460,188 L 440,188 Q 430,150 438,100 Q 445,60 420,0Z"
                    fill="#B8D4E8"
                    opacity=".7"
                  />
                </svg>
                <svg class="route-layer" viewBox="0 0 460 188" id="appRouteLayer">
                  <defs>
                    <filter id="rs2" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="2" stdDeviation="3" flood-opacity=".25" />
                    </filter>
                  </defs>
                  <path
                    id="appRoutePath"
                    ref="routePath"
                    d="M 42,168 C 80,158 115,140 155,118 S 230,88 280,78 S 360,65 418,48"
                    fill="none"
                    stroke="#E5E7EB"
                    stroke-width="3.5"
                    stroke-linecap="round"
                  />
                  <path
                    id="appWalked"
                    d="M 42,168 C 80,158 115,140 155,118 S 230,88 280,78 S 360,65 418,48"
                    fill="none"
                    stroke="#0079D3"
                    stroke-width="3.5"
                    stroke-linecap="round"
                    :stroke-dasharray="pathLength"
                    :stroke-dashoffset="pathLength * (1 - routeProgress)"
                  />
                  <circle
                    id="appDot"
                    :cx="routePoint.x"
                    :cy="routePoint.y"
                    v-show="appTime > 400"
                    r="8"
                    fill="#0079D3"
                    filter="url(#rs2)"
                  />
                  <circle
                    id="appDotRing"
                    :cx="routePoint.x"
                    :cy="routePoint.y"
                    v-show="appTime > 400"
                    r="14"
                    fill="rgba(0,121,211,.15)"
                  />
                  <!-- Popup cards in SVG -->
                  <g
                    id="svgPopup1"
                    style="transition: opacity 0.4s"
                    :style="{ opacity: routeProgress > 0.32 ? 1 : 0 }"
                  >
                    <rect
                      x="168"
                      y="92"
                      width="130"
                      height="40"
                      rx="8"
                      fill="white"
                      stroke="#E5E7EB"
                      stroke-width="1.2"
                    />
                    <text x="233" y="107" text-anchor="middle" font-size="8" font-weight="700" fill="#FF4500">
                      r/bogota
                    </text>
                    <text x="233" y="118" text-anchor="middle" font-size="7.5" fill="#576069">
                      "Go early — worth every minute"
                    </text>
                    <text x="233" y="128" text-anchor="middle" font-size="7" fill="#9CA3AF">
                      ▲ 876 · 📍 0.2 mi from route
                    </text>
                  </g>
                  <g
                    id="svgPopup2"
                    style="transition: opacity 0.4s"
                    :style="{ opacity: routeProgress > 0.62 ? 1 : 0 }"
                  >
                    <rect
                      x="295"
                      y="52"
                      width="130"
                      height="40"
                      rx="8"
                      fill="white"
                      stroke="#E5E7EB"
                      stroke-width="1.2"
                    />
                    <text x="360" y="67" text-anchor="middle" font-size="8" font-weight="700" fill="#0DD3BB">
                      r/Colombia
                    </text>
                    <text x="360" y="78" text-anchor="middle" font-size="7.5" fill="#576069">
                      "Zona Rosa coffee scene is wild"
                    </text>
                    <text x="360" y="88" text-anchor="middle" font-size="7" fill="#9CA3AF">
                      ▲ 2.4k · 📍 0.3 mi from route
                    </text>
                  </g>
                </svg>
                <svg
                  class="features"
                  viewBox="0 0 460 188"
                  style="position: absolute; inset: 0; pointer-events: none"
                ></svg>
              </div>

              <!-- App thread cards -->
              <div class="thread-tray" id="appThreads">
                <div class="rt-thread" id="rtt1" :class="{ vis: appTime > 1800 }">
                  <div class="rt-dist-badge">0.2 mi<strong>away</strong></div>
                  <div class="rt-body">
                    <div class="mt-top">
                      <span class="mt-sub">r/bogota</span><span class="mt-ago">2d ago</span>
                    </div>
                    <div class="mt-title">
                      Masa Madre has the best sourdough in the city — show up at 8am or you'll wait
                    </div>
                    <div class="mt-footer">
                      <span class="mt-stat"><span class="mt-arr">▲</span> 876</span>
                      <span class="mt-stat">💬 134</span>
                      <span class="mt-tag tag-food">FOOD</span>
                      <a href="https://reddit.com" class="mt-open">Open ↗</a>
                    </div>
                  </div>
                </div>
                <div class="rt-thread" id="rtt2" :class="{ vis: appTime > 2700 }">
                  <div class="rt-dist-badge">0.4 mi<strong>away</strong></div>
                  <div class="rt-body">
                    <div class="mt-top">
                      <span class="mt-sub tl">r/Colombia</span><span class="mt-ago">5d ago</span>
                    </div>
                    <div class="mt-title">
                      Zona Rosa coffee scene is actually incredible — here's every spot worth going to
                    </div>
                    <div class="mt-footer">
                      <span class="mt-stat"><span class="mt-arr">▲</span> 2.4k</span>
                      <span class="mt-stat">💬 201</span>
                      <span class="mt-tag tag-gem">GEM</span>
                      <a href="https://reddit.com" class="mt-open">Open ↗</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- end demo-outer -->
      </div>
      <!-- end hero -->
    </div>
    <!-- end hero-wrap -->

    <!-- TICKER -->
    <div class="ticker-wrap">
      <div class="ticker-track" id="ticker">
        <div v-for="(sub, index) in tickerSubs" :key="`${sub}-${index}`" class="tpill">
          <div class="tdot"></div>
          {{ sub }}
        </div>
      </div>
    </div>

    <!-- ── MOD TOOL SECTION ── -->
    <div class="wrap">
      <div class="pdiv" id="mod-tool"><div class="pdinner">🛠️ &nbsp;Product 1 — The Mod Tool</div></div>
    </div>
    <div class="mod-sec">
      <div class="wrap">
        <div class="mod-hd fu">
          <div class="mod-hd-l">
            <div class="stag or">For Subreddit Mods</div>
            <h2 class="stitle">See where your<br />community actually is.</h2>
            <p class="ssub">
              A Devvit app that lives natively inside your subreddit. It scans posts and comments, uses AI to
              identify every real place people mention, and pins them to an interactive map — right at the top
              of your feed. No code. No hosting. Just install and go.
            </p>
            <div class="for-chips">
              <span class="fc2">🏙️ City subreddits</span>
              <span class="fc2">✈️ Travel communities</span>
              <span class="fc2">🍜 Food subreddits</span>
              <span class="fc2">🌎 Expat groups</span>
              <span class="fc2">🏠 Local subs</span>
            </div>
          </div>
          <a
            href="https://developers.reddit.com/apps/maps-of-places"
            target="_blank"
            rel="noopener noreferrer"
            class="install-btn"
            >Install on your subreddit ↗</a
          >
        </div>
        <div class="mod-grid">
          <div class="fu">
            <div class="stag or" style="margin-bottom: 14px">How it works</div>
            <div class="steps">
              <div class="step">
                <div class="snc">01</div>
                <div class="sb">
                  <strong>Install via Devvit</strong
                  ><span
                    >Add from the Reddit Developer platform. Shows up as a pinned post at the top of your
                    subreddit — no code needed.</span
                  >
                </div>
              </div>
              <div class="step">
                <div class="snc">02</div>
                <div class="sb">
                  <strong>Configure what to map</strong
                  ><span
                    >Set your city, write an AI prompt, set date range and scan depth. Smart defaults are
                    already filled in — just hit preview.</span
                  >
                </div>
              </div>
              <div class="step">
                <div class="snc">03</div>
                <div class="sb">
                  <strong>Map auto-populates</strong
                  ><span
                    >Every pin is a real post or comment from your community. Filters for Food, Gems, Safety,
                    Cowork, Events, and more.</span
                  >
                </div>
              </div>
              <div class="step">
                <div class="snc">04</div>
                <div class="sb">
                  <strong>Community explores it</strong
                  ><span
                    >Members pan and zoom through conversations. Each pin opens the original thread. Updates
                    as your community keeps posting.</span
                  >
                </div>
              </div>
            </div>
          </div>
          <div class="fu" style="transition-delay: 0.12s">
            <div class="stag or" style="margin-bottom: 14px">Mod setup panel</div>
            <div class="config-panel">
              <div class="cfg-top">
                <div class="cfg-dot"></div>
                RedditMaps · Subreddit Configuration
              </div>
              <div class="cfg-body">
                <div class="cfg-row">
                  <div class="cfg-label">Cities to map</div>
                  <div class="cfg-field">Bogotá, Quito</div>
                </div>
                <div class="cfg-row">
                  <div class="cfg-label">AI prompt</div>
                  <div class="cfg-field">
                    Show Asian restaurants mentioned positively in Bogotá and Quito — include comments
                  </div>
                </div>
                <div class="cfg-row">
                  <div class="cfg-label">Posts to scan</div>
                  <div class="cfg-chips">
                    <button
                      v-for="chip in configGroups[0]"
                      :key="chip.label"
                      type="button"
                      class="cc"
                      :class="{ on: chip.active }"
                      :aria-pressed="chip.active"
                      @click="chip.active = !chip.active"
                    >
                      {{ chip.label }}
                    </button>
                  </div>
                </div>
                <div class="cfg-row">
                  <div class="cfg-label">Date range</div>
                  <div class="cfg-chips">
                    <button
                      v-for="chip in configGroups[1]"
                      :key="chip.label"
                      type="button"
                      class="cc"
                      :class="{ on: chip.active }"
                      :aria-pressed="chip.active"
                      @click="chip.active = !chip.active"
                    >
                      {{ chip.label }}
                    </button>
                  </div>
                </div>
                <div class="cfg-row">
                  <div class="cfg-label">Categories</div>
                  <div class="cfg-chips">
                    <button
                      v-for="chip in configGroups[2]"
                      :key="chip.label"
                      type="button"
                      class="cc"
                      :class="{ on: chip.active }"
                      :aria-pressed="chip.active"
                      @click="chip.active = !chip.active"
                    >
                      {{ chip.label }}
                    </button>
                  </div>
                </div>
                <div class="cfg-btn">Preview Map →</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ── APP SECTION ── -->
    <div class="wrap">
      <div class="pdiv" id="the-app">
        <div class="pdinner" style="color: var(--bl); border-color: #c5d9f0; background: #f0f7ff">
          🗺️ &nbsp;Product 2 — The App
        </div>
      </div>
    </div>
    <div class="app-sec">
      <div class="wrap">
        <div class="fu" style="margin-bottom: 48px">
          <div class="stag bl">For Everyone</div>
          <h2 class="stitle">Get directions.<br />Get the Reddit brief.</h2>
          <p class="ssub" style="max-width: 520px">
            You already look up Reddit before going anywhere. The app makes that automatic — surfacing local
            thread intelligence along your actual route, in real time, as you move through a city. No more
            tab-switching.
          </p>
        </div>
        <div class="app-grid">
          <div class="fu">
            <div class="stag bl" style="margin-bottom: 14px">What makes it different</div>
            <div class="feat-cards">
              <div class="feat">
                <div class="ficon">📍</div>
                <div class="fbody">
                  <strong>Route-aware Reddit intelligence</strong
                  ><span
                    >Threads surface as you physically approach the place they're about. Your route becomes a
                    live Reddit feed.</span
                  >
                </div>
              </div>
              <div class="feat">
                <div class="ficon">🔍</div>
                <div class="fbody">
                  <strong>Intent-based search</strong
                  ><span
                    >"Best late-night ramen in the West Village" → ranked by Reddit consensus. No ads, no
                    affiliates.</span
                  >
                </div>
              </div>
              <div class="feat">
                <div class="ficon">📋</div>
                <div class="fbody">
                  <strong>Reddit Verdict at every destination</strong
                  ><span
                    >Community rating, top quote, vibe check, and warnings — sourced from real threads at
                    every stop.</span
                  >
                </div>
              </div>
              <div class="feat">
                <div class="ficon">💾</div>
                <div class="fbody">
                  <strong>Save spots, build routes</strong
                  ><span
                    >Bookmark pins into multi-stop itineraries. Your saved layer feeds back into routing
                    automatically.</span
                  >
                </div>
              </div>
            </div>
            <div class="wl-box">
              <input
                class="wl-in"
                type="email"
                aria-label="Email address for early access"
                placeholder="your@email.com"
              />
              <button class="wl-btn" type="button">Join Waitlist</button>
              <span class="wl-note">The .com app is in development. Drop your email for early access.</span>
            </div>
          </div>
          <div class="fu" style="transition-delay: 0.12s">
            <div class="stag bl" style="margin-bottom: 14px">How the route works</div>
            <div
              style="
                background: white;
                border: 1px solid var(--bd);
                border-radius: 14px;
                overflow: hidden;
                box-shadow: 0 4px 16px rgba(0, 0, 0, 0.07);
              "
            >
              <div
                style="
                  background: var(--bg2);
                  border-bottom: 1px solid var(--bd);
                  padding: 10px 14px;
                  font-size: 0.74rem;
                  font-weight: 600;
                  color: var(--tx2);
                  display: flex;
                  align-items: center;
                  gap: 8px;
                "
              >
                <div style="width: 7px; height: 7px; border-radius: 50%; background: var(--bl)"></div>
                Live Route · Bogotá
              </div>
              <div
                style="
                  padding: 12px 14px;
                  border-bottom: 1px solid var(--bd);
                  display: flex;
                  flex-direction: column;
                  gap: 5px;
                "
              >
                <div class="asr">
                  <div class="asr-dot org"></div>
                  Hotel Sofitel, Calle 100
                </div>
                <div class="asr">
                  <div class="asr-dot blu"></div>
                  Masa Madre · 0.8 mi · 16 min walk
                </div>
              </div>
              <div id="routeThreadsStatic">
                <div class="rt-thread vis">
                  <div class="rt-dist-badge">0.2 mi<strong>away</strong></div>
                  <div class="rt-body">
                    <div class="mt-top">
                      <span class="mt-sub">r/bogota</span><span class="mt-ago">2d</span>
                    </div>
                    <div class="mt-title">Masa Madre — show up at 8am or you'll wait an hour</div>
                    <div class="mt-footer">
                      <span class="mt-stat"><span class="mt-arr">▲</span> 876</span
                      ><span class="mt-stat">💬 134</span><span class="mt-tag tag-food">FOOD</span
                      ><a href="https://reddit.com" class="mt-open">Open ↗</a>
                    </div>
                  </div>
                </div>
                <div class="rt-thread vis">
                  <div class="rt-dist-badge">0.4 mi<strong>away</strong></div>
                  <div class="rt-body">
                    <div class="mt-top">
                      <span class="mt-sub tl">r/Colombia</span><span class="mt-ago">5d</span>
                    </div>
                    <div class="mt-title">
                      Zona Rosa coffee scene is actually incredible — here's every spot
                    </div>
                    <div class="mt-footer">
                      <span class="mt-stat"><span class="mt-arr">▲</span> 2.4k</span
                      ><span class="mt-stat">💬 201</span><span class="mt-tag tag-gem">GEM</span
                      ><a href="https://reddit.com" class="mt-open">Open ↗</a>
                    </div>
                  </div>
                </div>
                <div class="rt-thread vis">
                  <div class="rt-dist-badge">0.6 mi<strong>away</strong></div>
                  <div class="rt-body">
                    <div class="mt-top">
                      <span class="mt-sub" style="color: var(--bl)">r/AskBogota</span
                      ><span class="mt-ago">1w</span>
                    </div>
                    <div class="mt-title">
                      Is La Candelaria safe to walk through at night? Honest answer please
                    </div>
                    <div class="mt-footer">
                      <span class="mt-stat"><span class="mt-arr">▲</span> 1.2k</span
                      ><span class="mt-stat">💬 289</span><span class="mt-tag tag-safe">SAFETY</span
                      ><a href="https://reddit.com" class="mt-open">Open ↗</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- CTA -->
    <div class="cta-sec">
      <div class="cta-in fu">
        <h2>The internet's best<br />local knowledge, <span style="color: var(--or)">mapped.</span></h2>
        <p>
          Whether you mod a city subreddit or just want better directions — RedditMaps puts the knowledge
          where it should've been all along.
        </p>
        <div class="cta-btns">
          <a
            href="https://developers.reddit.com"
            target="_blank"
            rel="noopener noreferrer"
            class="hpill primary"
            >🛠️ Install the Mod Tool</a
          >
          <a href="#the-app" class="hpill ghost" style="color: var(--bl); border-color: #c5d9f0"
            >🗺️ Join App Waitlist</a
          >
        </div>
        <p class="cta-note">The mod tool is free on Devvit. The app is in development.</p>
      </div>
    </div>

    <!-- FOOTER -->
    <footer>
      <a href="#" class="flogo">Reddit<span class="r">Maps</span></a>
      <p>Built on Reddit. For Redditors. Everywhere.</p>
      <div class="policy-links" role="navigation" aria-label="App policies">
        <a href="/terms">Terms of Service</a>
        <a href="/privacy">Privacy Policy</a>
      </div>
      <p>Reddit® trademarks are property of Reddit, Inc.</p>
    </footer>
  </div>
</template>

<style scoped>
.landing-page {
  --or: #ff4500;
  --or2: #e03d00;
  --or-pale: #fff3ef;
  --bl: #0079d3;
  --bl-pale: #eef5fc;
  --tl: #0dd3bb;
  --tl-pale: #edfaf8;
  --bg: #fff;
  --bg2: #f6f7f8;
  --bd: #e5e7eb;
  --bd2: #d1d5db;
  --tx: #1a1a1b;
  --tx2: #576069;
  --tx3: #9ca3af;
  --shadow: 0 20px 60px rgba(0, 0, 0, 0.1), 0 4px 16px rgba(0, 0, 0, 0.06);
}
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.landing-page {
  background: var(--bg);
  color: var(--tx);
  font-family:
    'IBM Plex Sans',
    -apple-system,
    sans-serif;
  line-height: normal;
  overflow-x: clip;
}

/* ── NAV ── */
nav {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--bd);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 40px;
  height: 54px;
}
.nav-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--tx);
  text-decoration: none;
  letter-spacing: -0.3px;
}
.snoo {
  width: 28px;
  height: 28px;
  background: var(--or);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.nav-logo .r {
  color: var(--or);
}
.nright {
  display: flex;
  align-items: center;
  gap: 6px;
}
.nlink {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--tx2);
  text-decoration: none;
  padding: 6px 14px;
  border-radius: 100px;
  transition: 0.15s;
}
.nlink:hover {
  background: var(--bg2);
  color: var(--tx);
}
.nbtn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--or);
  color: #fff;
  font-size: 0.85rem;
  font-weight: 700;
  padding: 7px 18px;
  border-radius: 100px;
  text-decoration: none;
  transition: 0.15s;
}
.nbtn:hover {
  background: var(--or2);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(255, 69, 0, 0.3);
}

/* ── HERO ── */
.hero-wrap {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 32px;
}
.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 52px;
  align-items: center;
  padding: 68px 0 60px;
}
.hbadge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--or-pale);
  border: 1px solid rgba(255, 69, 0, 0.2);
  border-radius: 100px;
  padding: 5px 14px 5px 8px;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--or);
  margin-bottom: 22px;
  animation: fadeUp 0.45s ease both;
}
.btag {
  background: var(--or);
  color: #fff;
  font-size: 0.64rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 100px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
h1 {
  font-size: clamp(2.4rem, 4.5vw, 3.6rem);
  font-weight: 700;
  line-height: 1.07;
  letter-spacing: -1.5px;
  margin-bottom: 18px;
  animation: fadeUp 0.45s 0.07s ease both;
}
h1 .hl {
  color: var(--or);
}
.hsub {
  font-size: 1.05rem;
  color: var(--tx2);
  line-height: 1.72;
  max-width: 420px;
  margin-bottom: 32px;
  animation: fadeUp 0.45s 0.14s ease both;
}
.hpills {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  animation: fadeUp 0.45s 0.21s ease both;
}
.hpill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
  font-weight: 700;
  padding: 11px 22px;
  border-radius: 100px;
  text-decoration: none;
  transition: 0.15s;
  cursor: pointer;
}
.hpill.primary {
  background: var(--or);
  color: #fff;
  box-shadow: 0 2px 10px rgba(255, 69, 0, 0.22);
}
.hpill.primary:hover {
  background: var(--or2);
  transform: translateY(-1px);
}
.hpill.ghost {
  background: transparent;
  color: var(--tx2);
  border: 1px solid var(--bd);
}
.hpill.ghost:hover {
  border-color: #cbd5e0;
  color: var(--tx);
}

/* ══════════════════════════════════════
   DEMO COMPONENT
══════════════════════════════════════ */
.demo-outer {
  animation: fadeUp 0.55s 0.1s ease both;
}

.demo-switcher {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}
.dsw-tab {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 100px;
  font-size: 0.75rem;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid var(--bd);
  color: var(--tx3);
  background: white;
  transition: 0.2s;
  user-select: none;
}
.dsw-tab.active {
  background: var(--or);
  color: white;
  border-color: var(--or);
}
.dsw-tab.active.blue {
  background: var(--bl);
  border-color: var(--bl);
}
.demo-prog-wrap {
  flex: 1;
  height: 3px;
  background: var(--bd);
  border-radius: 100px;
  overflow: hidden;
}
.demo-prog-bar {
  height: 100%;
  width: 0%;
  background: var(--or);
  border-radius: 100px;
  transition: background 0.3s;
}
.demo-prog-bar.blue {
  background: var(--bl);
}

/* Browser frame */
.demo-frame {
  border-radius: 14px;
  overflow: hidden;
  box-shadow:
    var(--shadow),
    0 0 0 1px var(--bd);
  background: white;
}
.demo-browser-bar {
  background: #f5f5f5;
  border-bottom: 1px solid var(--bd);
  padding: 9px 12px;
  display: flex;
  align-items: center;
  gap: 6px;
}
.trdot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
.demo-url {
  flex: 1;
  text-align: center;
  background: white;
  border: 1px solid var(--bd);
  border-radius: 6px;
  padding: 3px 10px;
  font-size: 0.68rem;
  color: var(--tx3);
  margin: 0 8px;
  transition: all 0.4s ease;
}

/* View panels */
.dview {
  display: none;
  flex-direction: column;
}
.dview.active {
  display: flex;
}

/* ── MOD VIEW ── */
.sub-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--bd);
  background: white;
}
.sub-icon-sm {
  font-size: 1rem;
}
.sub-name {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--tx);
}
.rm-badge {
  margin-left: auto;
  background: var(--or-pale);
  border: 1px solid rgba(255, 69, 0, 0.2);
  border-radius: 100px;
  padding: 2px 10px;
  font-size: 0.65rem;
  font-weight: 700;
  color: var(--or);
}
.filter-bar {
  display: flex;
  gap: 6px;
  padding: 8px 10px;
  border-bottom: 1px solid var(--bd);
  overflow: hidden;
}
.fchip {
  padding: 4px 12px;
  border-radius: 100px;
  font-size: 0.72rem;
  font-weight: 600;
  border: 1px solid var(--bd);
  background: white;
  color: var(--tx2);
  cursor: default;
  opacity: 0;
  transform: translateY(6px);
  transition: 0.25s;
}
.fchip.on {
  background: var(--or);
  color: white;
  border-color: var(--or);
}
.fchip.vis {
  opacity: 1;
  transform: translateY(0);
}

/* Map canvas */
.map-stage {
  position: relative;
  height: 188px;
  overflow: hidden;
  background: #ede6d9;
}
.map-stage svg.features {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.map-stage svg.pins-layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.map-stage svg.route-layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

/* CSS street grid */
.map-stage::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(white 2.5px, transparent 2.5px), linear-gradient(90deg, white 2.5px, transparent 2.5px),
    linear-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.4) 1px, transparent 1px);
  background-size:
    100px 80px,
    100px 80px,
    33px 27px,
    33px 27px;
  background-position:
    -2px -2px,
    -2px -2px,
    -1px -1px,
    -1px -1px;
}

/* Pins */
.pin-g {
  opacity: 0;
  transform: translateY(-20px) scale(0.6);
  transition:
    opacity 0.35s,
    transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.pin-g.vis {
  opacity: 1;
  transform: translateY(0) scale(1);
}

/* Thread tray */
.thread-tray {
  display: flex;
  flex-direction: column;
  gap: 0;
}
.mini-thread {
  padding: 9px 12px;
  border-top: 1px solid var(--bd);
  display: flex;
  flex-direction: column;
  gap: 3px;
  opacity: 0;
  transform: translateY(8px);
  transition:
    opacity 0.3s,
    transform 0.3s ease;
}
.mini-thread.vis {
  opacity: 1;
  transform: translateY(0);
}
.mt-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.mt-sub {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--or);
}
.mt-sub.tl {
  color: var(--tl);
}
.mt-ago {
  font-size: 0.67rem;
  color: var(--tx3);
}
.mt-loc {
  font-size: 0.67rem;
  color: var(--tx3);
  margin-bottom: 1px;
}
.mt-title {
  font-size: 0.8rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--tx);
}
.mt-footer {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 2px;
}
.mt-stat {
  font-size: 0.67rem;
  font-weight: 600;
  color: var(--tx3);
}
.mt-arr {
  color: var(--or);
}
.mt-tag {
  font-size: 0.6rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 1px 6px;
  border-radius: 3px;
}
.tag-food {
  color: var(--or);
  background: var(--or-pale);
}
.tag-gem {
  color: var(--tl);
  background: var(--tl-pale);
}
.tag-safe {
  color: var(--bl);
  background: var(--bl-pale);
}
.mt-open {
  font-size: 0.67rem;
  font-weight: 700;
  color: var(--bl);
  text-decoration: none;
  margin-left: auto;
}

/* ── APP VIEW ── */
.app-search {
  padding: 10px 12px;
  border-bottom: 1px solid var(--bd);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.asr {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--tx2);
}
.asr-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  flex-shrink: 0;
}
.asr-dot.org {
  background: var(--or);
}
.asr-dot.blu {
  background: var(--bl);
}
.asr-line {
  width: 1px;
  height: 10px;
  background: var(--bd);
  margin-left: 4px;
}

/* Route thread cards (same as mini-thread but with distance badge) */
.rt-thread {
  padding: 9px 12px;
  border-top: 1px solid var(--bd);
  display: flex;
  gap: 9px;
  align-items: flex-start;
  opacity: 0;
  transform: translateX(-8px);
  transition:
    opacity 0.3s,
    transform 0.3s ease;
}
.rt-thread.vis {
  opacity: 1;
  transform: translateX(0);
}
.rt-dist-badge {
  flex-shrink: 0;
  background: var(--bg2);
  border: 1px solid var(--bd);
  border-radius: 8px;
  padding: 4px 8px;
  font-size: 0.64rem;
  font-weight: 700;
  color: var(--tx3);
  text-align: center;
  line-height: 1.3;
}
.rt-dist-badge strong {
  display: block;
  font-size: 0.72rem;
  color: var(--tx2);
}
.rt-body {
  flex: 1;
  min-width: 0;
}

/* ── TICKER ── */
.ticker-wrap {
  overflow: hidden;
  border-top: 1px solid var(--bd);
  border-bottom: 1px solid var(--bd);
  padding: 12px 0;
  background: var(--bg2);
}
.ticker-track {
  display: flex;
  gap: 10px;
  animation: tickerAnim 32s linear infinite;
  width: max-content;
}
@keyframes tickerAnim {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}
.tpill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: white;
  border: 1px solid var(--bd);
  border-radius: 100px;
  padding: 5px 14px;
  font-size: 0.775rem;
  font-weight: 600;
  color: var(--tx2);
  white-space: nowrap;
  flex-shrink: 0;
}
.tdot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--or);
}

/* ── SECTIONS ── */
.wrap {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 32px;
}
.stag {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 10px;
}
.stag.or {
  color: var(--or);
}
.stag.bl {
  color: var(--bl);
}
.stitle {
  font-size: clamp(1.7rem, 3vw, 2.5rem);
  font-weight: 700;
  letter-spacing: -1px;
  line-height: 1.1;
  margin-bottom: 14px;
}
.ssub {
  font-size: 1rem;
  color: var(--tx2);
  line-height: 1.7;
}
hr.div {
  border: none;
  border-top: 1px solid var(--bd);
}

/* Product dividers */
.pdiv {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px 0;
}
.pdiv::before,
.pdiv::after {
  content: '';
  flex: 1;
  border-top: 1px solid var(--bd);
}
.pdinner {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--bg2);
  border: 1px solid var(--bd);
  border-radius: 100px;
  padding: 6px 20px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--tx2);
  white-space: nowrap;
}

/* Mod section */
.mod-sec {
  padding: 72px 0;
}
.mod-hd {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 40px;
  margin-bottom: 48px;
}
.mod-hd-l {
  max-width: 520px;
}
.install-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: var(--or);
  color: #fff;
  font-size: 0.875rem;
  font-weight: 700;
  padding: 11px 22px;
  border-radius: 100px;
  text-decoration: none;
  transition: 0.15s;
  white-space: nowrap;
  flex-shrink: 0;
  margin-top: 4px;
  box-shadow: 0 2px 10px rgba(255, 69, 0, 0.2);
}
.install-btn:hover {
  background: var(--or2);
  transform: translateY(-1px);
}
.mod-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: start;
}
.for-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 24px;
}
.fc2 {
  display: flex;
  align-items: center;
  gap: 5px;
  background: var(--bg2);
  border: 1px solid var(--bd);
  border-radius: 100px;
  padding: 5px 13px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--tx2);
}

/* Steps */
.steps {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.step {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  background: white;
  border: 1px solid var(--bd);
  border-radius: 13px;
  padding: 14px 16px;
  transition: 0.2s;
}
.step:hover {
  border-color: rgba(255, 69, 0, 0.25);
  box-shadow: 0 4px 14px rgba(255, 69, 0, 0.07);
}
.snc {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--or-pale);
  color: var(--or);
  font-size: 0.7rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 1px;
}
.sb strong {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 2px;
}
.sb span {
  font-size: 0.78rem;
  color: var(--tx2);
  line-height: 1.6;
}

/* Config panel */
.config-panel {
  background: white;
  border: 1px solid var(--bd);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.07);
}
.cfg-top {
  background: var(--bg2);
  border-bottom: 1px solid var(--bd);
  padding: 11px 14px;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--tx2);
  display: flex;
  align-items: center;
  gap: 7px;
}
.cfg-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--or);
}
.cfg-body {
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 11px;
}
.cfg-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.cfg-label {
  font-size: 0.67rem;
  font-weight: 700;
  color: var(--tx3);
  text-transform: uppercase;
  letter-spacing: 0.07em;
}
.cfg-field {
  background: var(--bg2);
  border: 1px solid var(--bd);
  border-radius: 8px;
  padding: 7px 11px;
  font-size: 0.78rem;
  color: var(--tx);
  font-family: inherit;
  line-height: 1.45;
}
.cfg-chips {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
}
.cc {
  background: white;
  border: 1px solid var(--bd);
  border-radius: 100px;
  padding: 4px 11px;
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--tx2);
  cursor: pointer;
  transition: 0.15s;
}
.cc.on {
  background: var(--or);
  color: white;
  border-color: var(--or);
}
.cfg-btn {
  background: var(--or);
  color: white;
  font-size: 0.78rem;
  font-weight: 700;
  padding: 10px;
  border-radius: 8px;
  text-align: center;
  cursor: pointer;
  margin-top: 3px;
}

/* App section */
.app-sec {
  padding: 72px 0;
  background: var(--bg2);
  border-top: 1px solid var(--bd);
  border-bottom: 1px solid var(--bd);
}
.app-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: start;
}
.feat-cards {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.feat {
  display: flex;
  align-items: flex-start;
  gap: 13px;
  background: white;
  border: 1px solid var(--bd);
  border-radius: 13px;
  padding: 14px 16px;
  transition: 0.2s;
}
.feat:hover {
  border-color: rgba(0, 121, 211, 0.28);
  box-shadow: 0 4px 14px rgba(0, 121, 211, 0.07);
  transform: translateX(3px);
}
.ficon {
  font-size: 1.3rem;
  flex-shrink: 0;
}
.fbody strong {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 2px;
}
.fbody span {
  font-size: 0.78rem;
  color: var(--tx2);
  line-height: 1.55;
}
.wl-box {
  background: white;
  border: 1px solid var(--bd);
  border-radius: 13px;
  padding: 18px;
  margin-top: 24px;
  display: flex;
  gap: 9px;
  align-items: center;
  flex-wrap: wrap;
}
.wl-in {
  flex: 1;
  min-width: 160px;
  background: var(--bg2);
  border: 1px solid var(--bd);
  border-radius: 8px;
  padding: 9px 13px;
  font-size: 0.85rem;
  color: var(--tx);
  font-family: inherit;
  outline: none;
}
.wl-in:focus {
  border-color: rgba(0, 121, 211, 0.4);
}
.wl-btn {
  background: var(--bl);
  color: white;
  font-size: 0.85rem;
  font-weight: 700;
  padding: 9px 20px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-family: inherit;
  transition: 0.15s;
  white-space: nowrap;
}
.wl-btn:hover {
  background: #006bbf;
  transform: translateY(-1px);
}
.wl-note {
  font-size: 0.7rem;
  color: var(--tx3);
  width: 100%;
}

/* CTA */
.cta-sec {
  padding: 90px 32px;
}
.cta-in {
  max-width: 620px;
  margin: 0 auto;
  text-align: center;
}
.cta-in h2 {
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  font-weight: 700;
  letter-spacing: -1.2px;
  line-height: 1.1;
  margin-bottom: 14px;
}
.cta-in p {
  font-size: 1rem;
  color: var(--tx2);
  line-height: 1.7;
  margin-bottom: 34px;
}
.cta-btns {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}
.cta-note {
  margin-top: 14px;
  font-size: 0.73rem;
  color: var(--tx3);
}

/* Footer */
footer {
  border-top: 1px solid var(--bd);
  padding: 24px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}
.flogo {
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--tx3);
  text-decoration: none;
}
.flogo .r {
  color: var(--or);
}
.policy-links {
  display: flex;
  gap: 16px;
  font-size: 0.8rem;
}
.policy-links a {
  text-decoration: underline;
  text-underline-offset: 3px;
}
footer p {
  font-size: 0.73rem;
  color: var(--tx3);
}

/* Fade-up scroll reveal */
.fu {
  opacity: 0;
  transform: translateY(22px);
  transition:
    opacity 0.6s ease,
    transform 0.6s ease;
}
.fu.in {
  opacity: 1;
  transform: none;
}

/* Global animations */
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive */
@media (max-width: 820px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 36px;
    padding: 48px 0 36px;
  }
  .mod-hd {
    flex-direction: column;
    gap: 16px;
  }
  .mod-grid,
  .app-grid {
    grid-template-columns: 1fr;
  }
  nav {
    padding: 0 20px;
  }
  .nlink {
    display: none;
  }
  .wrap {
    padding: 0 20px;
  }
  .hero-wrap {
    padding: 0 20px;
  }
  .mod-sec,
  .app-sec {
    padding: 52px 0;
  }
  footer {
    padding: 20px;
    flex-direction: column;
    align-items: flex-start;
  }
  .cta-sec {
    padding: 60px 20px;
  }
}

.dsw-tab,
.cc {
  font-family: inherit;
}
.dsw-tab:focus-visible,
.cc:focus-visible {
  outline: 2px solid var(--bl);
  outline-offset: 3px;
}
#mod-tool,
#the-app {
  scroll-margin-top: 70px;
}
</style>
