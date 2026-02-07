'use client';

import { Tone } from '@/types';
import { TONES } from '@/lib/constants';

interface ToneSelectorProps {
  selected: Tone;
  onChange: (tone: Tone) => void;
}

export function ToneSelector({ selected, onChange }: ToneSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        Tone
      </label>
      <div className="flex flex-wrap gap-2">
        {TONES.map((tone) => (
          <button
            key={tone.value}
            type="button"
            onClick={() => onChange(tone.value)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer
              ${
                selected === tone.value
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md scale-105'
                  : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-violet-400 dark:hover:border-violet-500 hover:shadow-sm'
              }`}
          >
            {tone.emoji} {tone.label}
          </button>
        ))}
      </div>
    </div>
  );
}
