'use client';

import { ReactNode, useState } from 'react';

interface LinkedInPreviewProps {
  content: string;
}

function formatContent(text: string): ReactNode[] {
  const parts = text.split(/(#\w+|@\w+)/g);
  return parts.map((part, i) => {
    if (part.startsWith('#') || part.startsWith('@')) {
      return (
        <span key={i} className="text-blue-600 dark:text-blue-400 font-medium">
          {part}
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function LinkedInPreview({ content }: LinkedInPreviewProps) {
  const [expanded, setExpanded] = useState(false);

  if (!content) return null;

  const shouldTruncate = content.length > 140;
  const displayContent =
    shouldTruncate && !expanded ? content.slice(0, 140) : content;

  return (
    <div className="bg-white dark:bg-[#1b1f23] rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm max-w-lg">
      {/* Header */}
      <div className="p-4 pb-0">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex-shrink-0 flex items-center justify-center text-white font-bold">
            U
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-sm text-gray-900 dark:text-gray-100 leading-tight">
                  Your Name
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-tight mt-0.5">
                  Your Title &middot; 1m
                </p>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pt-3 pb-2">
        <div className="text-sm leading-[1.4] text-gray-900 dark:text-gray-100 whitespace-pre-wrap">
          {formatContent(displayContent)}
          {shouldTruncate && !expanded && (
            <>
              {'... '}
              <button
                onClick={() => setExpanded(true)}
                className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:underline font-medium cursor-pointer"
              >
                see more
              </button>
            </>
          )}
        </div>
      </div>

      {/* Engagement */}
      <div className="px-4 py-2">
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-1">
            <div className="flex -space-x-1">
              <span className="inline-flex items-center justify-center w-4.5 h-4.5 rounded-full bg-blue-600 text-[8px] text-white border border-white dark:border-[#1b1f23]">
                👍
              </span>
              <span className="inline-flex items-center justify-center w-4.5 h-4.5 rounded-full bg-red-500 text-[8px] text-white border border-white dark:border-[#1b1f23]">
                ❤️
              </span>
              <span className="inline-flex items-center justify-center w-4.5 h-4.5 rounded-full bg-green-500 text-[8px] text-white border border-white dark:border-[#1b1f23]">
                👏
              </span>
            </div>
            <span>42</span>
          </div>
          <span>5 comments &middot; 2 reposts</span>
        </div>
      </div>

      {/* Action bar */}
      <div className="border-t border-gray-200 dark:border-gray-700 px-2 py-1">
        <div className="grid grid-cols-4">
          {[
            { icon: '👍', label: 'Like' },
            { icon: '💬', label: 'Comment' },
            { icon: '🔁', label: 'Repost' },
            { icon: '✉️', label: 'Send' },
          ].map((action) => (
            <button
              key={action.label}
              className="flex items-center justify-center gap-1.5 py-3 rounded-lg text-xs font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
            >
              <span>{action.icon}</span>
              <span className="hidden sm:inline">{action.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
