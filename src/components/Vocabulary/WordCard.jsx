import { useState } from 'react';
import { Trash2, Volume2 } from 'lucide-react';
import { useSpeech } from '../../hooks/useSpeech';

export default function WordCard({ word, language, onDelete }) {
  const { speakText } = useSpeech();
  const [flipped, setFlipped] = useState(false);

  const learnedDate = new Date(word.learned).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

  return (
    <div
      className="bg-white dark:bg-gray-800 rounded-2xl border border-slate-200 dark:border-gray-700 p-4 hover:shadow-md dark:hover:shadow-gray-900/50 transition-all group cursor-pointer card-hover"
      onClick={() => setFlipped((v) => !v)}
    >
      {!flipped ? (
        <div className="animate-fade-in-up">
          <div className="flex items-start justify-between mb-2">
            <div className="text-xl font-bold text-slate-800 dark:text-white">{word.word}</div>
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(); }}
              aria-label={`Delete ${word.word}`}
              className="text-slate-200 dark:text-slate-700 hover:text-red-400 dark:hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 ml-2"
            >
              <Trash2 size={15} />
            </button>
          </div>
          <div className="text-sm text-slate-400 dark:text-slate-500 mb-3">Tap to see meaning</div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 dark:text-slate-500">Learned {learnedDate}</span>
            <button
              onClick={(e) => { e.stopPropagation(); speakText(word.word, language); }}
              aria-label={`Pronounce ${word.word}`}
              className="flex items-center gap-1 text-xs text-orange-500 hover:text-orange-700 dark:hover:text-orange-300 transition-colors font-medium"
            >
              <Volume2 size={13} />
              Pronounce
            </button>
          </div>
        </div>
      ) : (
        <div className="animate-scale-in">
          <div className="text-xs text-slate-400 dark:text-slate-500 mb-1 font-medium uppercase tracking-wide">Meaning</div>
          <div className="text-lg font-semibold text-violet-700 dark:text-violet-400 mb-3">{word.translation}</div>
          <div className="text-xs text-slate-400 dark:text-slate-500">Tap to flip back</div>
        </div>
      )}
    </div>
  );
}
