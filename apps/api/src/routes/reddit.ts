import { Hono } from 'hono';
import { HTTPException } from 'hono/http-exception';
import { CITIES, type CityName, type Thread } from '@redditmap/shared';
import { guessTag, timeAgo } from '../lib/guessTag';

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
  const res = await fetch('https://www.reddit.com/api/v1/access_token', {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + Buffer.from(clientId + ':').toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': 'RedditMaps/1.0 (server)',
    },
    body: 'grant_type=https://oauth.reddit.com/grants/installed_client&device_id=DO_NOT_TRACK_THIS_DEVICE',
  });
  if (!res.ok) {
    throw new HTTPException(401, {
      message: `Reddit auth failed (HTTP ${res.status}). Check your client_id.`,
    });
  }
  const data = (await res.json()) as { access_token: string; expires_in: number; error?: string };
  if (data.error) throw new HTTPException(401, { message: 'Reddit said: ' + data.error });
  return data.access_token;
}

async function searchSub(sub: string, query: string, token: string): Promise<RedditPost[]> {
  const url = new URL(`https://oauth.reddit.com/r/${sub}/search`);
  url.searchParams.set('q', query);
  url.searchParams.set('sort', 'top');
  url.searchParams.set('t', 'year');
  url.searchParams.set('limit', '4');
  url.searchParams.set('restrict_sr', '1');
  try {
    const res = await fetch(url, {
      headers: {
        Authorization: 'Bearer ' + token,
        'User-Agent': 'RedditMaps/1.0 (server)',
      },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { data?: { children?: { data: RedditPost }[] } };
    return data.data?.children?.map((c) => c.data) ?? [];
  } catch {
    return [];
  }
}

export const reddit = new Hono();

reddit.post('/', async (c) => {
  const { city, clientId } = await c.req.json<Body>();
  if (!clientId) throw new HTTPException(400, { message: 'clientId is required' });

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
    throw new HTTPException(404, { message: 'No posts found — try a different city.' });
  }
  return c.json({ threads });
});
