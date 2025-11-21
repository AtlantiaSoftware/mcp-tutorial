import { Mood } from '../types/index.js';

export const MOOD_EMOJIS: Record<Mood, string> = {
  party: '🎉',
  sad: '😢',
  workout: '💪',
  chill: '😌',
  romantic: '💕',
  focus: '🎯',
  rage: '😤',
};

export const GENRE_EMOJIS: Record<string, string> = {
  'Pop': '🎤',
  'Rock': '🎸',
  'Hip-Hop/Rap': '🎤',
  'Electronic': '🎧',
  'Country': '🤠',
  'R&B/Soul': '🎵',
  'Latin': '💃',
  'Jazz': '🎺',
  'Classical': '🎻',
  'Alternative': '🎸',
};

export function getGenreEmoji(genre: string): string {
  return GENRE_EMOJIS[genre] || '🎵';
}

export function getMoodEmoji(mood: Mood): string {
  return MOOD_EMOJIS[mood];
}
