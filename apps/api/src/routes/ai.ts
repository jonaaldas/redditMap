import { Hono } from 'hono';
import { HTTPException } from 'hono/http-exception';
import { CITIES, type CityName, type Thread } from '@redditmap/shared';

interface Body {
  city: CityName;
}

interface AnthropicResponse {
  content?: { text?: string }[];
  error?: { message: string };
}

export const ai = new Hono();

ai.post('/', async (c) => {
  const { city } = await c.req.json<Body>();
  const cd = CITIES[city] ?? CITIES['San Francisco'];

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new HTTPException(500, {
      message: 'ANTHROPIC_API_KEY is not configured on the server.',
    });
  }

  const prompt =
    'Generate exactly 9 realistic Reddit threads, each pinned to a real specific place in ' +
    city +
    '. ' +
    'Use subreddits: r/' +
    cd.subs.join(', r/') +
    ', r/travel, r/solotravel, r/digitalnomad. ' +
    'Spread across different neighborhoods. GPS coordinates must be within: ' +
    cd.bbox +
    '. ' +
    'Respond with ONLY raw JSON — no markdown, no extra text:\n' +
    '{"threads":[{"title":"thread title","subreddit":"subredditname","upvotes":1240,"comments":87,"time_ago":"2d ago","snippet":"Top comment insight. Specific local detail. 2 sentences.","tag":"food","place_name":"Real Place Name","lat":37.762,"lng":-122.419}]}\n' +
    'tag must be exactly one of: food safety gems cowork tips events — use each at least once.';

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 2500,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new HTTPException(502, { message: `Anthropic HTTP ${res.status}: ${txt.slice(0, 200)}` });
  }

  const data = (await res.json()) as AnthropicResponse;
  if (data.error) throw new HTTPException(502, { message: data.error.message });

  const raw = (data.content ?? [])
    .map((b) => b.text ?? '')
    .join('')
    .trim();
  const match = raw.match(/\{[\s\S]*\}/);
  if (!match) throw new HTTPException(502, { message: 'No JSON in AI response' });

  const result = JSON.parse(match[0]) as { threads?: Thread[] };
  const threads = result.threads ?? [];
  if (!threads.length) {
    throw new HTTPException(502, { message: 'Empty threads array' });
  }
  return c.json({ threads });
});
