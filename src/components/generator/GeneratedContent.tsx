'use client';

import { GenerateResponse } from '@/types';
import { TWITTER_CHAR_LIMIT, LINKEDIN_CHAR_LIMIT } from '@/lib/constants';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';

interface GeneratedContentProps {
  result: GenerateResponse | null;
  isLoading: boolean;
  error: string | null;
  onRegenerate: () => void;
}

export function GeneratedContent({
  result,
  isLoading,
  error,
  onRegenerate,
}: GeneratedContentProps) {
  const { copy, copied } = useCopyToClipboard();

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
          Generated Content
        </h3>
        <div className="space-y-3 animate-pulse">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-4/6" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/6" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white dark:bg-gray-900 rounded-2xl border-2 border-red-200 dark:border-red-900 p-6 shadow-sm">
        <div className="flex items-center gap-2 text-red-600 dark:text-red-400 mb-3">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span className="font-medium text-sm">Error</span>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error}</p>
        <button
          onClick={onRegenerate}
          className="text-sm font-medium text-violet-600 dark:text-violet-400 hover:underline cursor-pointer"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!result) return null;

  const charLimit =
    result.network === 'twitter' ? TWITTER_CHAR_LIMIT : LINKEDIN_CHAR_LIMIT;
  const percentage = (result.characterCount / charLimit) * 100;
  const barColor =
    percentage > 95
      ? 'bg-red-500'
      : percentage > 80
        ? 'bg-yellow-500'
        : 'bg-green-500';

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
          Generated Content
        </h3>
        <div className="flex items-center gap-2">
          <button
            onClick={onRegenerate}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
            title="Regenerate"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 4 23 10 17 10" />
              <polyline points="1 20 1 14 7 14" />
              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
            </svg>
          </button>
          <button
            onClick={() => copy(result.content)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
              copied
                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {copied ? (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                Copy
              </>
            )}
          </button>
        </div>
      </div>

      <div className="text-gray-800 dark:text-gray-200 whitespace-pre-wrap leading-relaxed text-sm mb-4">
        {result.content}
      </div>

      {/* Character count bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>{result.characterCount} characters</span>
          <span>
            {charLimit} max
            {percentage > 100 && (
              <span className="text-red-500 ml-1 font-medium">
                (over limit!)
              </span>
            )}
          </span>
        </div>
        <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${barColor}`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
