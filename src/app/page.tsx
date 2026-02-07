'use client';

import { useState } from 'react';
import { GeneratorForm } from '@/components/generator/GeneratorForm';
import { GeneratedContent } from '@/components/generator/GeneratedContent';
import { PreviewWrapper } from '@/components/preview/PreviewWrapper';
import { useGenerate } from '@/hooks/useGenerate';
import { Tone, SocialNetwork } from '@/types';

export default function Home() {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState<Tone>('professional');
  const [network, setNetwork] = useState<SocialNetwork>('twitter');

  const { generate, result, isLoading, error } = useGenerate();

  const handleGenerate = () => {
    if (topic.trim()) {
      generate({ topic, tone, network });
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12">
      {/* Hero */}
      <section className="text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
          Generate{' '}
          <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
            AI-Powered
          </span>{' '}
          Social Content
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Write your topic, pick a tone, choose your platform. Get optimized
          social media posts in seconds.
        </p>
      </section>

      {/* Generator Form */}
      <GeneratorForm
        topic={topic}
        onTopicChange={setTopic}
        tone={tone}
        onToneChange={setTone}
        network={network}
        onNetworkChange={setNetwork}
        onGenerate={handleGenerate}
        isLoading={isLoading}
      />

      {/* Results */}
      {(result || isLoading || error) && (
        <section className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <GeneratedContent
            result={result}
            isLoading={isLoading}
            error={error}
            onRegenerate={handleGenerate}
          />
          <PreviewWrapper
            content={result?.content ?? ''}
            network={network}
            isLoading={isLoading}
          />
        </section>
      )}
    </div>
  );
}
