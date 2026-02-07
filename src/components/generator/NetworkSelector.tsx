'use client';

import { SocialNetwork } from '@/types';
import { NETWORKS } from '@/lib/constants';

interface NetworkSelectorProps {
  selected: SocialNetwork;
  onChange: (network: SocialNetwork) => void;
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function NetworkSelector({ selected, onChange }: NetworkSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        Platform
      </label>
      <div className="grid grid-cols-2 gap-3">
        {NETWORKS.map((network) => (
          <button
            key={network.value}
            type="button"
            onClick={() => onChange(network.value)}
            className={`p-4 rounded-xl border-2 transition-all duration-200 text-left cursor-pointer
              ${
                selected === network.value
                  ? 'border-violet-500 bg-violet-50 dark:bg-violet-950/30 shadow-sm'
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
          >
            <div className="flex items-center gap-3 mb-1">
              <span
                className={
                  selected === network.value
                    ? 'text-violet-600 dark:text-violet-400'
                    : 'text-gray-400 dark:text-gray-500'
                }
              >
                {network.value === 'twitter' ? <TwitterIcon /> : <LinkedInIcon />}
              </span>
              <span className="font-semibold text-sm">{network.label}</span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {network.description}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
