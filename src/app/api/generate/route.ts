import { NextRequest, NextResponse } from 'next/server';
import { ai, MODEL_ID } from '@/lib/gemini';
import { buildPrompt } from '@/lib/prompts';
import { GenerateRequest, GenerateResponse, SocialNetwork, Tone } from '@/types';

const VALID_TONES: Tone[] = [
  'professional', 'casual', 'humorous', 'inspiring',
  'educational', 'provocative', 'storytelling',
];
const VALID_NETWORKS: SocialNetwork[] = ['twitter', 'linkedin'];

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json();
    const { topic, tone, network } = body;

    if (!topic || typeof topic !== 'string' || topic.trim().length === 0) {
      return NextResponse.json(
        { error: 'Topic is required' },
        { status: 400 }
      );
    }

    if (!VALID_TONES.includes(tone)) {
      return NextResponse.json(
        { error: 'Invalid tone selected' },
        { status: 400 }
      );
    }

    if (!VALID_NETWORKS.includes(network)) {
      return NextResponse.json(
        { error: 'Invalid network selected' },
        { status: 400 }
      );
    }

    const { system, user } = buildPrompt(topic.trim(), tone, network);

    const response = await ai.models.generateContent({
      model: MODEL_ID,
      contents: user,
      config: {
        systemInstruction: system,
        temperature: 0.8,
        topP: 0.95,
        maxOutputTokens: 1024,
      },
    });

    const content = response.text?.trim() ?? '';
    const hashtags = content.match(/#\w+/g) || [];

    const result: GenerateResponse = {
      content,
      hashtags,
      characterCount: content.length,
      network,
    };

    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error('Generation error:', error);

    if (error && typeof error === 'object' && 'status' in error && error.status === 429) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please wait a moment and try again.' },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to generate content. Please try again.' },
      { status: 500 }
    );
  }
}
