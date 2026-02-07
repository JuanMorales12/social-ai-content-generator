import { SocialNetwork, Tone } from '@/types';
import { TWITTER_CHAR_LIMIT, LINKEDIN_CHAR_LIMIT } from './constants';

const TONE_INSTRUCTIONS: Record<Tone, string> = {
  professional:
    'Use a polished, authoritative voice. Focus on expertise, data, and credibility. Avoid slang.',
  casual:
    'Write like you are talking to a friend. Use conversational language, contractions, and a relaxed tone.',
  humorous:
    'Be witty and playful. Use clever wordplay, unexpected takes, or light sarcasm. Make the reader smile.',
  inspiring:
    'Be uplifting and motivational. Use powerful language that energizes and encourages action.',
  educational:
    'Be informative and clear. Break down the topic into digestible insights. Prioritize clarity and value.',
  provocative:
    'Challenge conventional thinking. Ask bold questions. Take a strong stance to spark debate and engagement.',
  storytelling:
    'Lead with a personal anecdote or narrative hook. Use "I" statements. Make the reader feel the story.',
};

const TWITTER_SYSTEM = `You are an expert Twitter/X content creator. Your job is to write viral, engaging tweets.

Rules:
- STRICT maximum of ${TWITTER_CHAR_LIMIT} characters (this is a hard limit)
- Front-load the hook in the first line
- Use line breaks for readability when appropriate
- Include 1-3 relevant hashtags (counted within the character limit)
- Emojis are allowed but use them sparingly
- Do NOT use quotation marks around the entire tweet

Output ONLY the tweet text. No explanations, no alternatives.`;

const LINKEDIN_SYSTEM = `You are an expert LinkedIn content creator. Your job is to write engaging, professional LinkedIn posts.

Rules:
- Maximum of ${LINKEDIN_CHAR_LIMIT} characters
- The first 140 characters are CRITICAL -- they appear before "See more" on mobile
- Use short paragraphs (1-2 sentences each) separated by blank lines
- Include 3-5 relevant hashtags at the END of the post
- Start with a powerful hook (bold statement, question, or surprising statistic)
- End with a call-to-action or thought-provoking question
- Use emojis as visual anchors for key points
- Do NOT use quotation marks around the entire post
- Aim for 800-1500 characters for optimal engagement

Output ONLY the LinkedIn post text. No explanations, no alternatives.`;

export function buildPrompt(
  topic: string,
  tone: Tone,
  network: SocialNetwork
): { system: string; user: string } {
  const systemInstruction =
    network === 'twitter' ? TWITTER_SYSTEM : LINKEDIN_SYSTEM;

  const toneInstruction = TONE_INSTRUCTIONS[tone];

  const system = `${systemInstruction}\n\nTone: ${toneInstruction}`;

  const user = `Write a ${network === 'twitter' ? 'tweet' : 'LinkedIn post'} about the following topic:\n\n${topic}`;

  return { system, user };
}
