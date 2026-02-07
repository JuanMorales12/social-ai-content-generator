import { Tone, SocialNetwork } from '@/types';

export const TWITTER_CHAR_LIMIT = 280;
export const LINKEDIN_CHAR_LIMIT = 3000;

export const TONES: { value: Tone; label: string; emoji: string }[] = [
  { value: 'professional', label: 'Professional', emoji: '💼' },
  { value: 'casual', label: 'Casual', emoji: '😎' },
  { value: 'humorous', label: 'Humorous', emoji: '😂' },
  { value: 'inspiring', label: 'Inspiring', emoji: '✨' },
  { value: 'educational', label: 'Educational', emoji: '📚' },
  { value: 'provocative', label: 'Provocative', emoji: '🔥' },
  { value: 'storytelling', label: 'Storytelling', emoji: '📖' },
];

export const NETWORKS: {
  value: SocialNetwork;
  label: string;
  charLimit: number;
  description: string;
}[] = [
  {
    value: 'twitter',
    label: 'Twitter / X',
    charLimit: TWITTER_CHAR_LIMIT,
    description: 'Short, punchy content. 280 characters max.',
  },
  {
    value: 'linkedin',
    label: 'LinkedIn',
    charLimit: LINKEDIN_CHAR_LIMIT,
    description: 'Professional, longer-form content. Up to 3,000 characters.',
  },
];
