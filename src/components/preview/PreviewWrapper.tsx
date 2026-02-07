'use client';

import { SocialNetwork } from '@/types';
import { TwitterPreview } from './TwitterPreview';
import { LinkedInPreview } from './LinkedInPreview';

interface PreviewWrapperProps {
  content: string;
  network: SocialNetwork;
  isLoading: boolean;
}

export function PreviewWrapper({
  content,
  network,
  isLoading,
}: PreviewWrapperProps) {
  if (isLoading) {
    return (
      <div>
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
          Preview
        </h3>
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 animate-pulse">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700" />
            <div className="space-y-2">
              <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded" />
              <div className="h-3 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-3 w-full bg-gray-200 dark:bg-gray-700 rounded" />
            <div className="h-3 w-4/5 bg-gray-200 dark:bg-gray-700 rounded" />
            <div className="h-3 w-3/5 bg-gray-200 dark:bg-gray-700 rounded" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
        Preview
      </h3>
      {network === 'twitter' ? (
        <TwitterPreview content={content} />
      ) : (
        <LinkedInPreview content={content} />
      )}
    </div>
  );
}
