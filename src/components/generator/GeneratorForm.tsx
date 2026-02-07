'use client';

import { Tone, SocialNetwork } from '@/types';
import { ToneSelector } from './ToneSelector';
import { NetworkSelector } from './NetworkSelector';

interface GeneratorFormProps {
  topic: string;
  onTopicChange: (topic: string) => void;
  tone: Tone;
  onToneChange: (tone: Tone) => void;
  network: SocialNetwork;
  onNetworkChange: (network: SocialNetwork) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

export function GeneratorForm({
  topic,
  onTopicChange,
  tone,
  onToneChange,
  network,
  onNetworkChange,
  onGenerate,
  isLoading,
}: GeneratorFormProps) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 shadow-sm">
      <div className="space-y-6">
        {/* Topic */}
        <div>
          <label
            htmlFor="topic"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Topic
          </label>
          <textarea
            id="topic"
            value={topic}
            onChange={(e) => onTopicChange(e.target.value)}
            placeholder="What do you want to post about? e.g. 'The future of AI in healthcare' or 'Tips for remote work productivity'"
            rows={3}
            maxLength={500}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent resize-none transition-all"
          />
          <div className="text-xs text-gray-400 dark:text-gray-500 text-right mt-1">
            {topic.length}/500
          </div>
        </div>

        {/* Tone */}
        <ToneSelector selected={tone} onChange={onToneChange} />

        {/* Network */}
        <NetworkSelector selected={network} onChange={onNetworkChange} />

        {/* Generate Button */}
        <button
          onClick={onGenerate}
          disabled={!topic.trim() || isLoading}
          className="w-full py-3.5 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-md hover:shadow-lg cursor-pointer flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <svg
                className="animate-spin h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Generating...
            </>
          ) : (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
              Generate Content
            </>
          )}
        </button>
      </div>
    </div>
  );
}
