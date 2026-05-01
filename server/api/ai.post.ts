import { CITIES } from '../../shared/cities';
import type { CityName, Thread } from '../../shared/types';

interface Body {
  city: CityName;
}

interface AnthropicResponse {
  content?: { text?: string }[];
  error?: { message: string };
}

export default defineEventHandler(async (event): Promise<{ threads: Thread[] }> => {
  const { city } = await readBody<Body>(event);
  const cd = CITIES[city] ?? CITIES['San Francisco'];

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw createError({
      statusCode: 500,
      statusMessage: 'ANTHROPIC_API_KEY is not configured on the server.',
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

  const data = await $fetch<AnthropicResponse>('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: {
      model: 'claude-sonnet-4-6',
      max_tokens: 2500,
      messages: [{ role: 'user', content: prompt }],
    },
  });

  if (data.error) throw createError({ statusCode: 502, statusMessage: data.error.message });

  const raw = (data.content || [])
    .map((b) => b.text || '')
    .join('')
    .trim();
  const match = raw.match(/\{[\s\S]*\}/);
  if (!match) throw createError({ statusCode: 502, statusMessage: 'No JSON in AI response' });

  const result = JSON.parse(match[0]) as { threads?: Thread[] };
  const threads = result.threads ?? [];
  if (!threads.length) {
    throw createError({ statusCode: 502, statusMessage: 'Empty threads array' });
  }
  return { threads };
});
