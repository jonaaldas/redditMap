import type { CategoryKey, FilterKey } from '../../shared/types';

export const CATEGORY_COLORS: Record<CategoryKey, { bg: string; c: string; dot: string }> = {
  food:   { bg: '#fff3ee', c: '#cc3800', dot: '#ff6314' },
  safety: { bg: '#ffeeee', c: '#aa0018', dot: '#ea0027' },
  gems:   { bg: '#eefaf8', c: '#0b7a6e', dot: '#0bbfae' },
  cowork: { bg: '#eef3ff', c: '#1a5fa8', dot: '#4a8fd4' },
  tips:   { bg: '#f4eeff', c: '#6120b0', dot: '#9060d0' },
  events: { bg: '#fff0ee', c: '#aa2500', dot: '#ff4500' },
};

export const CATEGORY_EMOJI: Record<CategoryKey, string> = {
  food: '🍜',
  safety: '🔒',
  gems: '💎',
  cowork: '💻',
  tips: '📍',
  events: '🎉',
};

export const CATEGORY_FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'food', label: '🍜 Food' },
  { key: 'safety', label: '🔒 Safety' },
  { key: 'gems', label: '💎 Gems' },
  { key: 'cowork', label: '💻 Cowork' },
  { key: 'tips', label: '📍 Tips' },
  { key: 'events', label: '🎉 Events' },
];

export function colorsFor(tag: string) {
  return (CATEGORY_COLORS as Record<string, typeof CATEGORY_COLORS.tips>)[tag] || CATEGORY_COLORS.tips;
}

export function emojiFor(tag: string) {
  return (CATEGORY_EMOJI as Record<string, string>)[tag] || '📍';
}
