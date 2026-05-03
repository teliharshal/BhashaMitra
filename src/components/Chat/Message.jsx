import { useState } from 'react';
import { Volume2, ChevronDown, ChevronUp, CheckCircle } from 'lucide-react';
import { useSpeech } from '../../hooks/useSpeech';

export default function Message({ role, text, transliteration, englishHint, corrections, corrected, language, level }) {
  const { speakText } = useSpeech();
  const [showHint, setShowHint] = useState(false);
  const isUser = role === 'user';
  const hasCorrections = isUser && corrections && corrections.length > 0;
  const hasCorrected = isUser && corrected && corrected !== text;

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse msg-user' : 'flex-row msg-ai'}`}>
      {/* Avatar */}
      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5 shadow-sm ${
        isUser
          ? 'bg-gradient-to-br from-blue-500 to-violet-600 text-white'
          : 'bg-gradient-to-br from-orange-400 to-orange-600 text-white'
      }`}>
        {isUser ? 'You' : 'भा'}
      </div>

      <div className={`max-w-sm lg:max-w-lg space-y-2 flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
        {/* Correction card */}
        {(hasCorrections || hasCorrected) && (
          <div className="animate-scale-in bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-2xl px-4 py-3 text-sm w-full shadow-sm">
            <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400 font-semibold mb-2 text-xs uppercase tracking-wide">
              <span>✏️</span> Suggestions
            </div>
            {hasCorrections && corrections.map((corr, idx) => (
              <div key={idx} className="flex flex-wrap items-start gap-1 mb-2 last:mb-0">
                <span className="text-red-500 dark:text-red-400 line-through text-sm">{corr.word}</span>
                <span className="text-slate-400 dark:text-slate-500">→</span>
                <span className="text-emerald-700 dark:text-emerald-400 font-semibold text-sm">{corr.suggestion}</span>
                <span className="text-slate-500 dark:text-slate-400 text-xs w-full mt-0.5">{corr.reason}</span>
              </div>
            ))}
            {hasCorrected && (
              <div className="mt-2 pt-2 border-t border-amber-200 dark:border-amber-800/60 flex items-start gap-1.5">
                <CheckCircle size={13} className="text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-xs text-amber-700 dark:text-amber-400 font-semibold">Better way: </span>
                  <span className="text-sm text-slate-700 dark:text-slate-300 italic">{corrected}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Main bubble */}
        <div className={`px-4 py-3 rounded-2xl shadow-sm transition-all ${
          isUser
            ? 'bg-gradient-to-br from-blue-500 to-violet-600 text-white rounded-tr-sm'
            : 'bg-white dark:bg-gray-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-gray-700 rounded-tl-sm'
        }`}>
          <p className="text-base leading-relaxed">{text}</p>

          {!isUser && (
            <div className="mt-2 space-y-1.5">
              {transliteration && (
                <p className="text-xs text-slate-400 dark:text-slate-500 italic">{transliteration}</p>
              )}
              {englishHint && level === 'beginner' && (
                <div>
                  <button
                    onClick={() => setShowHint((v) => !v)}
                    className="flex items-center gap-1 text-xs text-blue-500 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                  >
                    {showHint ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                    {showHint ? 'Hide meaning' : 'Show meaning'}
                  </button>
                  {showHint && (
                    <p className="animate-scale-in text-xs text-slate-500 dark:text-slate-400 mt-1 bg-blue-50 dark:bg-blue-950/40 px-2 py-1 rounded-lg border border-blue-100 dark:border-blue-900">
                      💡 {englishHint}
                    </p>
                  )}
                </div>
              )}
              <button
                onClick={() => speakText(text, language)}
                aria-label="Listen to this message"
                className="flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
              >
                <Volume2 size={13} />
                Listen
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
