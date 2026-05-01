import type { CategoryKey } from '../../shared/types';

export function guessTag(title: string, flair?: string | null): CategoryKey {
  const t = (title + ' ' + (flair || '')).toLowerCase();
  if (/food|eat|restaurant|coffee|cafe|bar|drink|brunch|pizza|ramen|taco|burger|sushi/.test(t)) return 'food';
  if (/safe|crime|danger|night|avoid|sketch|police|incident|mugging|assault/.test(t)) return 'safety';
  if (/hidden|secret|gem|underrated|discover|unknown|nobody knows|best kept/.test(t)) return 'gems';
  if (/work|cowork|wifi|laptop|remote|office|study|desk/.test(t)) return 'cowork';
  if (/event|show|concert|festival|market|fair|tonight|weekend/.test(t)) return 'events';
  return 'tips';
}

export function timeAgo(utc: number): string {
  const d = Math.floor(Date.now() / 1000 - utc);
  if (d < 3600) return Math.floor(d / 60) + 'm ago';
  if (d < 86400) return Math.floor(d / 3600) + 'h ago';
  if (d < 604800) return Math.floor(d / 86400) + 'd ago';
  return Math.floor(d / 604800) + 'w ago';
}
