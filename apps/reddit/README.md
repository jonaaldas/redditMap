# R3dditmap$

A mod-powered map layer that turns subreddit posts and comments into local intel — food spots, safety tips, hidden gems, and neighborhood vibes — making communities easier to explore and more engaging.

Built on Reddit's Devvit platform.

## What it does

R3dditmap$ is a mod tool that transforms subreddit posts and comments into an interactive map displayed directly inside the subreddit.

Mods install the tool, set their filters, and write an AI prompt that tells the system what to look for. The AI scans subreddit conversations, identifies real places being discussed, and pins them geographically on a map that sits at the top of the subreddit. Each pin links directly back to the original Reddit post or comment where the location was mentioned.

Once installed, users can explore their community's collective knowledge visually — no more scrolling through endless threads to find a recommendation.

## How it works

**For moderators:**

1. Install R3dditmap$ from Reddit's mod tools — free, one click.
2. Configure the map: pick the city it should focus on (or let it auto-detect from the subreddit name).
3. Optionally override the AI prompt to control what gets pinned (the built-in default looks for Asian restaurants — paste your own to map anything).
4. Drop a map post with **Create a new R3dditmap$ post**, then use **R3dditmap$: re-scan top posts** to backfill pins from existing conversations.

**For everyone:**

- Open the map post pinned to the subreddit and pan around your city.
- Each pin shows a place pulled from a real post or comment, with a link back to the source.
- New posts are scanned live, so the map keeps filling in as the community talks.

## Moderator menu

- **Create a new R3dditmap$ post** — drops a fresh map post in the subreddit.
- **R3dditmap$: re-scan top posts** — refetches top posts and pins those that mention a known location.
- **R3dditmap$: clear all pins** — empties the pin store for the subreddit.
- **R3dditmap$: clear LLM debug log** — clears the saved per-call AI debug log (use before a fresh rescan).
- **R3dditmap$: import demo data** — pin top posts from another subreddit (testing/dev only).

## Fetch domains

The following external domains are requested by this app:

- `api.openai.com` — Calls OpenAI's chat completions API to extract named place mentions from each Reddit post and comment, returning the venue name plus lat/lng inside the configured city's bounding box. Used during the rescan / live-trigger backfill of pins. This domain is on the Devvit global fetch allowlist.

## Getting started (development)

> Make sure you have Node 22 installed before running.

1. `npm install`
2. `npm run login` — log into Devvit
3. `npm run dev` — runs `devvit playtest`

Built with [Devvit](https://developers.reddit.com/), [Vite](https://vite.dev/), [Vue 3](https://vuejs.org/), [Hono](https://hono.dev/), [Tailwind](https://tailwindcss.com/), and [TypeScript](https://www.typescriptlang.org/).

## Commands

- `npm run dev`: Starts a development server where you can develop your application live on Reddit.
- `npm run build`: Builds your client and server projects.
- `npm run deploy`: Uploads a new version of your app.
- `npm run launch`: Publishes your app for review.
- `npm run login`: Logs your CLI into Reddit.
- `npm run type-check`: Type-checks (`vue-tsc`) the project.
- `npm run lint`: Lints `src/**/*.{ts,vue}`.
