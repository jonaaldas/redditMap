<script setup lang="ts">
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
  'r/Phoenix',
  'r/Minneapolis',
  'r/NewOrleans',
  'r/Detroit',
  'r/Seoul',
  'r/Singapore',
];
const tickerSubs = [...subs, ...subs];

const categories = [
  { label: '🔴 All', active: true },
  { label: '🥘 Food' },
  { label: '🔒 Safety' },
  { label: '💎 Hidden Gems' },
  { label: '💻 Cowork' },
  { label: '📍 Local Tips' },
  { label: '🎉 Events' },
  { label: '🏠 Moving Here' },
  { label: '🥾 Outdoors' },
  { label: '🚌 Transit' },
];

const activeCategory = ref(0);

const useCases = [
  {
    icon: '🏡',
    title: '"Which neighborhood should I move to?"',
    desc: 'See where locals are hyped vs. quietly packing up and leaving.',
  },
  {
    icon: '✈️',
    title: '"What should I do in [city]?"',
    desc: 'Not TripAdvisor. Not Google. The actual locals who live there, being real.',
  },
  {
    icon: '🍜',
    title: '"Is this restaurant actually worth it?"',
    desc: 'No affiliate links. No sponsored spots. Just Redditors being Redditors.',
  },
  {
    icon: '🗺️',
    title: '"What\'s going on near [random spot]?"',
    desc: "Pan around any city and see what's making people talk right now.",
  },
];

const threads = [
  {
    sub: 'r/sanfrancisco',
    subColor: 'text-orange',
    ago: '2d ago',
    loc: '📍 Tartine Manufactory, Mission District',
    title: "Tartine is worth the hype but here's when to actually go (Tuesday mornings, thank me later)",
    upvotes: '3.8k',
    comments: '214',
    tag: 'FOOD',
    tagClass: 'text-orange bg-orange-pale',
  },
  {
    sub: 'r/AskSF',
    subColor: 'text-blue',
    ago: '5d ago',
    loc: '📍 UN Plaza, Civic Center',
    title: 'Is the Tenderloin actually as dangerous as people say? Genuinely asking before I sign a lease',
    upvotes: '1.2k',
    comments: '389',
    tag: 'SAFETY',
    tagClass: 'text-blue bg-[#EEF5FC]',
  },
  {
    sub: 'r/sanfrancisco',
    subColor: 'text-teal',
    ago: '1d ago',
    loc: '📍 Dragon Beaux, Richmond District',
    title: "Found the most underrated dim sum spot in the Richmond — locals only energy, don't blow it up",
    upvotes: '2.1k',
    comments: '176',
    tag: 'GEMS',
    tagClass: 'text-teal bg-[#EDFAF8]',
  },
];

const steps = [
  {
    num: '01',
    icon: '🗺️',
    title: 'Open the map',
    desc: "Head to RedditMaps from any browser or jump in from Reddit. Drop into any city in the world — or just zoom to wherever you're heading next.",
  },
  {
    num: '02',
    icon: '📍',
    title: 'Pins = real threads',
    desc: 'Every pin is an actual Reddit post tagged to that location. Bigger clusters = more conversation happening there. Filter by Food, Safety, Gems, and more.',
  },
  {
    num: '03',
    icon: '💬',
    title: 'Go down the rabbit hole',
    desc: 'Tap any pin to read the thread. Then hit "Open Reddit" when you\'re ready to weigh in on whether that deep dish place is actually worth the wait. (It is.)',
  },
];

onMounted(() => {
  const obs = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('in');
      }),
    { threshold: 0.08 }
  );
  document.querySelectorAll('.fade-up').forEach((el) => obs.observe(el));
});
</script>

<template>
  <div class="bg-white text-ink">
    <!-- NAV -->
    <nav
      class="sticky top-0 z-100 flex h-[54px] items-center justify-between border-b border-border-soft bg-white/95 px-5 backdrop-blur-md md:px-10"
    >
      <a href="#" class="flex items-center gap-2 text-[1.1rem] font-bold tracking-[-0.3px] text-ink no-underline">
        <div class="flex h-7 w-7 items-center justify-center rounded-full bg-orange">
          <svg width="17" height="17" viewBox="0 0 20 20" fill="white">
            <circle cx="10" cy="10" r="9.5" stroke="white" stroke-width="0" fill="transparent" />
            <path
              d="M18 10c0-1.1-.9-2-2-2-.5 0-1 .2-1.3.5C13.3 7.6 11.7 7 10 7h-.1l.9-3 2.5.5c0 .6.5 1 1 1s1-.4 1-1-.4-1-1-1c-.4 0-.8.3-.9.6L10.7 3.6c-.1 0-.2.1-.2.2l-1 3.3C7.7 7.2 6.2 7.8 5.3 8.5 5 8.2 4.5 8 4 8c-1.1 0-2 .9-2 2 0 .8.5 1.5 1.2 1.8 0 .2-.1.4-.1.6 0 2.5 2.7 4.6 6 4.6s6-2.1 6-4.6c0-.2 0-.4-.1-.6.6-.4 1-1 1-1.8zM7.5 11c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1zm5 0c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1zm-2.5 3c-1.4 0-2.5-.6-2.5-1h5c0 .4-1.1 1-2.5 1z"
            />
          </svg>
        </div>
        Reddit<span class="text-orange">Maps</span>
      </a>
      <div class="flex items-center gap-2">
        <a
          href="#how"
          class="hidden rounded-full px-3.5 py-1.5 text-sm font-medium text-ink-secondary no-underline transition-colors hover:bg-bg-soft hover:text-ink md:inline-block"
          >How it works</a
        >
        <a
          href="#explore"
          class="hidden rounded-full px-3.5 py-1.5 text-sm font-medium text-ink-secondary no-underline transition-colors hover:bg-bg-soft hover:text-ink md:inline-block"
          >Explore</a
        >
        <a
          href="https://reddit.com"
          target="_blank"
          class="inline-flex items-center gap-1.5 rounded-full bg-orange px-5 py-2 text-sm font-bold text-white no-underline transition-all duration-150 hover:-translate-y-px hover:bg-orange-hover hover:shadow-[0_4px_12px_rgba(255,69,0,0.3)]"
          >Open on Reddit ↗</a
        >
      </div>
    </nav>

    <!-- HERO -->
    <div class="mx-auto max-w-[1100px] px-5 md:px-8">
      <div class="grid grid-cols-1 items-center gap-9 py-12 md:grid-cols-2 md:gap-14 md:pt-[72px] md:pb-14">
        <div>
          <div
            class="mb-6 inline-flex animate-[var(--animate-fade-up)] items-center gap-2 rounded-full border border-orange/20 bg-orange-pale py-[5px] pr-3.5 pl-2 text-xs font-semibold text-orange"
          >
            <span
              class="rounded-full bg-orange px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.05em] text-white"
              >Beta</span
            >
            Live on Reddit now
          </div>
          <h1
            class="mb-5 animate-[var(--animate-fade-up-1)] text-[clamp(2.4rem,4.5vw,3.5rem)] font-bold leading-[1.08] tracking-[-1.5px]"
          >
            Reddit, but<br />make it a <span class="text-orange">map.</span>
          </h1>
          <p
            class="mb-9 max-w-[430px] animate-[var(--animate-fade-up-2)] text-[1.05rem] leading-[1.72] text-ink-secondary"
          >
            You already search Reddit before going anywhere new. Now you can just… look at the map. Every local thread,
            hidden gem, and "is this neighborhood safe?" post — pinned exactly where it belongs.
          </p>
          <div class="flex animate-[var(--animate-fade-up-3)] flex-wrap gap-3">
            <a
              href="https://reddit.com"
              target="_blank"
              class="inline-flex items-center gap-2 rounded-full bg-orange px-7 py-[13px] text-[0.9375rem] font-bold text-white no-underline shadow-[0_2px_10px_rgba(255,69,0,0.22)] transition-all duration-150 hover:-translate-y-px hover:bg-orange-hover hover:shadow-[0_6px_20px_rgba(255,69,0,0.3)]"
            >
              <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                <path
                  d="M18 10c0-1.1-.9-2-2-2-.5 0-1 .2-1.3.5C13.3 7.6 11.7 7 10 7h-.1l.9-3 2.5.5c0 .6.5 1 1 1s1-.4 1-1-.4-1-1-1c-.4 0-.8.3-.9.6L10.7 3.6c-.1 0-.2.1-.2.2l-1 3.3C7.7 7.2 6.2 7.8 5.3 8.5 5 8.2 4.5 8 4 8c-1.1 0-2 .9-2 2 0 .8.5 1.5 1.2 1.8 0 .2-.1.4-.1.6 0 2.5 2.7 4.6 6 4.6s6-2.1 6-4.6c0-.2 0-.4-.1-.6.6-.4 1-1 1-1.8zM7.5 11c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1zm5 0c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1zm-2.5 3c-1.4 0-2.5-.6-2.5-1h5c0 .4-1.1 1-2.5 1z"
                />
              </svg>
              Explore the Map
            </a>
            <a
              href="#how"
              class="inline-flex items-center gap-2 rounded-full border border-border-soft bg-transparent px-6 py-[13px] text-[0.9375rem] font-semibold text-ink-secondary no-underline transition-colors hover:border-[#CBD5E0] hover:text-ink"
              >How it works ↓</a
            >
          </div>
          <div class="mt-7 flex animate-[var(--animate-fade-up-4)] items-center gap-3.5">
            <div class="flex">
              <div
                class="-ml-[7px] flex h-[26px] w-[26px] items-center justify-center rounded-full border-2 border-white bg-orange text-[0.58rem] font-bold text-white first:ml-0"
              >
                u/
              </div>
              <div
                class="-ml-[7px] flex h-[26px] w-[26px] items-center justify-center rounded-full border-2 border-white bg-teal text-[0.58rem] font-bold text-white"
              >
                u/
              </div>
              <div
                class="-ml-[7px] flex h-[26px] w-[26px] items-center justify-center rounded-full border-2 border-white bg-blue text-[0.58rem] font-bold text-white"
              >
                u/
              </div>
              <div
                class="-ml-[7px] flex h-[26px] w-[26px] items-center justify-center rounded-full border-2 border-white bg-[#FF6534] text-[0.58rem] font-bold text-white"
              >
                u/
              </div>
            </div>
            <p class="text-[0.78rem] text-ink-muted">
              <strong class="font-semibold text-ink-secondary"
                >Redditors already exploring their cities on the map</strong
              >
            </p>
          </div>
        </div>

        <div class="animate-[var(--animate-hero-img)]">
          <div class="overflow-hidden rounded-2xl shadow-lg-soft ring-1 ring-border-soft">
            <div class="flex items-center gap-1.5 border-b border-border-soft bg-white px-3 py-[9px]">
              <div class="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <div class="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
              <div class="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              <div class="mx-2 flex-1 rounded-md bg-bg-soft px-2.5 py-[3px] text-center text-[0.68rem] text-ink-muted">
                redditmaps.com · San Francisco
              </div>
            </div>
            <div class="relative aspect-[4/3] w-full bg-gradient-to-br from-orange-pale via-white to-[#EDFAF8]">
              <div class="absolute inset-0 grid place-items-center text-center">
                <div>
                  <div class="text-5xl">🗺️</div>
                  <p class="mt-3 text-sm font-semibold text-ink-secondary">San Francisco · Live Reddit Pins</p>
                </div>
              </div>
              <div
                class="absolute left-[18%] top-[30%] flex h-7 w-7 items-center justify-center rounded-full bg-orange text-xs font-bold text-white shadow-md-soft"
              >
                12
              </div>
              <div
                class="absolute left-[55%] top-[22%] flex h-9 w-9 items-center justify-center rounded-full bg-orange text-sm font-bold text-white shadow-md-soft"
              >
                38
              </div>
              <div
                class="absolute left-[42%] top-[58%] flex h-6 w-6 items-center justify-center rounded-full bg-blue text-[0.7rem] font-bold text-white shadow-md-soft"
              >
                7
              </div>
              <div
                class="absolute left-[72%] top-[68%] flex h-6 w-6 items-center justify-center rounded-full bg-teal text-[0.7rem] font-bold text-white shadow-md-soft"
              >
                5
              </div>
              <div
                class="absolute left-[28%] top-[72%] flex h-7 w-7 items-center justify-center rounded-full bg-orange text-xs font-bold text-white shadow-md-soft"
              >
                21
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- TICKER -->
    <div class="overflow-hidden border-y border-border-soft bg-bg-soft py-3.5">
      <div class="flex w-max animate-[var(--animate-ticker)] gap-2.5">
        <div
          v-for="(s, i) in tickerSubs"
          :key="`${s}-${i}`"
          class="inline-flex flex-shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-border-soft bg-white px-3.5 py-[5px] text-[0.775rem] font-semibold text-ink-secondary"
        >
          <div class="h-1.5 w-1.5 rounded-full bg-orange" />
          {{ s }}
        </div>
      </div>
    </div>

    <!-- CATEGORY CHIPS -->
    <div id="explore" class="mx-auto max-w-[1100px] px-5 pt-[72px] pb-[52px] md:px-8">
      <div class="text-center">
        <div class="mb-2.5 text-[0.72rem] font-bold uppercase tracking-[0.1em] text-orange">
          Filter by what you're actually looking for
        </div>
        <h2 class="mx-auto max-w-[500px] text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-[1.1] tracking-[-1px]">
          Not just "things to do." Real categories.
        </h2>
        <p class="mx-auto mt-3 max-w-[480px] text-base leading-[1.7] text-ink-secondary">
          Reddit has a thread for everything. We mapped all of it — filter down to exactly what you need.
        </p>
      </div>
      <div class="mt-9 flex flex-wrap justify-center gap-2.5">
        <button
          v-for="(cat, i) in categories"
          :key="cat.label"
          type="button"
          :class="[
            'flex items-center gap-1.5 rounded-full border px-[18px] py-2 text-[0.85rem] font-semibold transition-all duration-150 cursor-pointer',
            activeCategory === i
              ? 'border-orange bg-orange text-white'
              : 'border-border-soft bg-white text-ink-secondary hover:border-orange hover:bg-orange-pale hover:text-orange',
          ]"
          @click="activeCategory = i"
        >
          {{ cat.label }}
        </button>
      </div>
    </div>

    <hr class="border-t border-border-soft" />

    <!-- WHY + THREADS -->
    <div class="border-y border-border-soft bg-bg-soft">
      <div class="mx-auto grid max-w-[1100px] grid-cols-1 items-start gap-13 px-5 py-20 md:grid-cols-2 md:px-8">
        <div class="fade-up">
          <div class="mb-2.5 text-[0.72rem] font-bold uppercase tracking-[0.1em] text-orange">
            Why it actually works
          </div>
          <h2 class="mb-3.5 text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-[1.1] tracking-[-1px]">
            You were already<br />Googling this.<br /><span class="text-orange">Now just look.</span>
          </h2>
          <p class="text-base leading-[1.7] text-ink-secondary">
            Before visiting anywhere, you already end up in a Reddit thread. RedditMaps just skips to that part —
            without the 47 sponsored results you ignore anyway.
          </p>
          <div class="mt-8 flex flex-col gap-2.5">
            <div
              v-for="card in useCases"
              :key="card.title"
              class="flex cursor-default items-start gap-3.5 rounded-2xl border border-border-soft bg-white px-[17px] py-[15px] transition-all duration-200 hover:translate-x-[3px] hover:border-orange/30 hover:shadow-[0_4px_16px_rgba(255,69,0,0.07)]"
            >
              <div class="flex-shrink-0 text-[1.35rem]">{{ card.icon }}</div>
              <div>
                <strong class="mb-0.5 block text-sm font-semibold">{{ card.title }}</strong>
                <span class="text-[0.8rem] leading-[1.55] text-ink-secondary">{{ card.desc }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="fade-up" style="transition-delay: 0.12s">
          <div class="mb-4 text-[0.72rem] font-bold uppercase tracking-[0.1em] text-orange">
            Real threads. Real places.
          </div>
          <div class="flex flex-col gap-2.5">
            <div
              v-for="t in threads"
              :key="t.title"
              class="rounded-2xl border border-border-soft bg-white px-4 py-3.5 transition-shadow duration-200 hover:shadow-md-soft"
            >
              <div class="mb-1 flex items-center justify-between">
                <a
                  href="https://reddit.com"
                  :class="['text-[0.75rem] font-bold no-underline hover:underline', t.subColor]"
                  >{{ t.sub }}</a
                >
                <span class="text-[0.7rem] text-ink-muted">{{ t.ago }}</span>
              </div>
              <div class="mb-1.5 text-[0.72rem] text-ink-muted">{{ t.loc }}</div>
              <div class="mb-2.5 text-[0.9rem] font-semibold leading-[1.4]">{{ t.title }}</div>
              <div class="flex items-center gap-3">
                <span class="flex items-center gap-1 text-[0.72rem] font-semibold text-ink-muted">
                  <span class="text-orange">▲</span> {{ t.upvotes }}
                </span>
                <span class="flex items-center gap-1 text-[0.72rem] font-semibold text-ink-muted"
                  >💬 {{ t.comments }}</span
                >
                <span
                  :class="['rounded px-[7px] py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.06em]', t.tagClass]"
                  >{{ t.tag }}</span
                >
                <a
                  href="https://reddit.com"
                  class="ml-auto text-[0.72rem] font-bold text-blue no-underline hover:underline"
                  >Open Reddit ↗</a
                >
              </div>
            </div>
            <div
              class="rounded-2xl border border-dashed border-border-soft bg-bg-soft p-3.5 text-center text-[0.8rem] text-ink-muted"
            >
              + thousands more threads mapped to this city →
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- HOW IT WORKS -->
    <div id="how" class="mx-auto max-w-[1100px] px-5 py-20 md:px-8">
      <div class="mb-2.5 text-[0.72rem] font-bold uppercase tracking-[0.1em] text-orange">How it works</div>
      <h2 class="mb-3.5 text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-[1.1] tracking-[-1px]">
        Three steps. Zero learning curve.
      </h2>
      <p class="max-w-[440px] text-base leading-[1.7] text-ink-secondary">
        It's a map. With Reddit threads on it. That's genuinely it.
      </p>

      <div class="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div
          v-for="(step, i) in steps"
          :key="step.num"
          class="step-card fade-up rounded-[18px] border border-border-soft bg-white px-6 py-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md-soft"
          :style="{ transitionDelay: `${i * 0.1}s` }"
        >
          <div
            class="mb-4 flex h-[30px] w-[30px] items-center justify-center rounded-[9px] bg-orange-pale text-[0.78rem] font-bold text-orange"
          >
            {{ step.num }}
          </div>
          <div class="mb-2.5 text-[1.6rem]">{{ step.icon }}</div>
          <div class="mb-2 text-base font-bold tracking-[-0.3px]">{{ step.title }}</div>
          <p class="text-[0.85rem] leading-[1.65] text-ink-secondary">{{ step.desc }}</p>
        </div>
      </div>
    </div>

    <!-- CTA -->
    <div class="border-t border-border-soft bg-bg-soft">
      <div class="fade-up mx-auto max-w-[640px] px-5 py-24 text-center md:px-8">
        <h2 class="mb-4 text-[clamp(1.8rem,4vw,2.9rem)] font-bold leading-[1.1] tracking-[-1.2px]">
          The internet's best local knowledge, <span class="text-orange">mapped.</span>
        </h2>
        <p class="mb-9 text-base leading-[1.7] text-ink-secondary">
          No new account. No new app. RedditMaps lives on Reddit — it's just a way better way to see what people are
          already saying about the places you care about.
        </p>
        <a
          href="https://reddit.com"
          target="_blank"
          class="inline-flex items-center gap-2 rounded-full bg-orange px-9 py-[15px] text-base font-bold text-white no-underline shadow-[0_2px_10px_rgba(255,69,0,0.22)] transition-all duration-150 hover:-translate-y-px hover:bg-orange-hover hover:shadow-[0_6px_20px_rgba(255,69,0,0.3)]"
        >
          <svg width="17" height="17" viewBox="0 0 20 20" fill="currentColor">
            <path
              d="M18 10c0-1.1-.9-2-2-2-.5 0-1 .2-1.3.5C13.3 7.6 11.7 7 10 7h-.1l.9-3 2.5.5c0 .6.5 1 1 1s1-.4 1-1-.4-1-1-1c-.4 0-.8.3-.9.6L10.7 3.6c-.1 0-.2.1-.2.2l-1 3.3C7.7 7.2 6.2 7.8 5.3 8.5 5 8.2 4.5 8 4 8c-1.1 0-2 .9-2 2 0 .8.5 1.5 1.2 1.8 0 .2-.1.4-.1.6 0 2.5 2.7 4.6 6 4.6s6-2.1 6-4.6c0-.2 0-.4-.1-.6.6-.4 1-1 1-1.8zM7.5 11c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1zm5 0c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1zm-2.5 3c-1.4 0-2.5-.6-2.5-1h5c0 .4-1.1 1-2.5 1z"
            />
          </svg>
          Explore RedditMaps on Reddit
        </a>
        <p class="mt-4 text-[0.775rem] text-ink-muted">Free. Always. It's Reddit.</p>
      </div>
    </div>

    <!-- FOOTER -->
    <footer
      class="flex flex-col flex-wrap items-start gap-3 border-t border-border-soft px-5 py-6 md:flex-row md:items-center md:justify-between md:px-10"
    >
      <a href="#" class="text-[0.9rem] font-bold text-ink-muted no-underline"
        >Reddit<span class="text-orange">Maps</span></a
      >
      <p class="text-[0.75rem] text-ink-muted">Built on Reddit. For Redditors. Everywhere.</p>
      <p class="text-[0.75rem] text-ink-muted">Reddit® trademarks are property of Reddit, Inc.</p>
    </footer>
  </div>
</template>
