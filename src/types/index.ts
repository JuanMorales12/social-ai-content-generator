export type SocialNetwork = 'twitter' | 'linkedin';

export type Tone =
  | 'professional'
  | 'casual'
  | 'humorous'
  | 'inspiring'
  | 'educational'
  | 'provocative'
  | 'storytelling';

export interface GenerateRequest {
  topic: string;
  tone: Tone;
  network: SocialNetwork;
}

export interface GenerateResponse {
  content: string;
  hashtags: string[];
  characterCount: number;
  network: SocialNetwork;
}
