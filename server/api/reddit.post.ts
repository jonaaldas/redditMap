import { CITIES } from '../../shared/cities';
import type { CityName, Thread } from '../../shared/types';
import { guessTag, timeAgo } from '../utils/guessTag';

interface Body {
  city: CityName;
  clientId: string;
}

interface RedditPost {
  title: string;
  subreddit: string;
  score: number;
  num_comments: number;
  created_utc: number;
  selftext?: string;
  link_flair_text?: string | null;
  permalink: string;
}

async function getToken(clientId: string): Promise<string> {
  const res = await $fetch<{ access_token: string; expires_in: number; error?: string }>(
    'https://www.reddit.com/api/v1/access_token',
    {
      method: 'POST',
      headers: {
        Authorization: 'Basic ' + Buffer.from(clientId + ':').toString('base64'),
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'RedditMaps/1.0 (server)',
      },
      body: 'grant_type=https://oauth.reddit.com/grants/installed_client&device_id=DO_NOT_TRACK_THIS_DEVICE',
    },
  );
  if (res.error) throw createError({ statusCode: 401, statusMessage: 'Reddit said: ' + res.error });
  return res.access_token;
}

async function searchSub(sub: string, query: string, token: string): Promise<RedditPost[]> {
  try {
    const data = await $fetch<{ data?: { children?: { data: RedditPost }[] } }>(
      `https://oauth.reddit.com/r/${sub}/search`,
      {
        query: { q: query, sort: 'top', t: 'year', limit: 4, restrict_sr: 1 },
        headers: {
          Authorization: 'Bearer ' + token,
          'User-Agent': 'RedditMaps/1.0 (server)',
        },
      },
    );
    return data.data?.children?.map((c) => c.data) ?? [];
  } catch {
    return [];
  }
}

export default defineEventHandler(async (event): Promise<{ threads: Thread[] }> => {
  const { city, clientId } = await readBody<Body>(event);
  if (!clientId) throw createError({ statusCode: 400, statusMessage: 'clientId is required' });

  const cd = CITIES[city] ?? CITIES['San Francisco'];
  const token = await getToken(clientId);

  const hoods = cd.hoods.slice(0, 8);
  const results = await Promise.all(
    hoods.map(async (h) => {
      const sub = cd.subs[Math.floor(Math.random() * cd.subs.length)]!;
      const posts = await searchSub(sub, h.n, token);
      return posts.slice(0, 2).map<Thread>((p) => ({
        title: p.title,
        subreddit: p.subreddit,
        upvotes: p.score,
        comments: p.num_comments,
        time_ago: timeAgo(p.created_utc),
        snippet: p.selftext
          ? p.selftext.slice(0, 180).replace(/\n/g, ' ') + '…'
          : 'Tap to read the full thread on Reddit.',
        tag: guessTag(p.title, p.link_flair_text),
        place_name: h.n,
        lat: h.lat + (Math.random() - 0.5) * 0.005,
        lng: h.lng + (Math.random() - 0.5) * 0.005,
        permalink: p.permalink,
      }));
    }),
  );

  const threads = results.flat().filter((t) => t.upvotes > 0);
  if (!threads.length) {
    throw createError({ statusCode: 404, statusMessage: 'No posts found — try a different city.' });
  }
  return { threads };
});
