import { useState, useMemo } from 'react';
import { Trash2, ArrowLeft, Search, BookOpen } from 'lucide-react';
import { VocabularyStorage } from '../../utils/storage';
import WordCard from './WordCard';
import ThemeToggle from '../UI/ThemeToggle';

const ONE_WEEK_AGO = new Date(Date.now() - 7 * 86400000);
const TODAY_STR = new Date().toDateString();

export default function VocabularyPanel({ language, onBack }) {
  const [vocabulary, setVocabulary] = useState(() => VocabularyStorage.getAll(language.name));
  const [search, setSearch] = useState('');

  const thisWeekCount = useMemo(
    () => vocabulary.filter((w) => new Date(w.learned) > ONE_WEEK_AGO).length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [vocabulary.length]
  );
  const todayCount = useMemo(
    () => vocabulary.filter((w) => new Date(w.learned).toDateString() === TODAY_STR).length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [vocabulary.length]
  );

  const handleDelete = (wordId) => {
    VocabularyStorage.delete(language.name, wordId);
    setVocabulary((prev) => prev.filter((w) => w.id !== wordId));
  };

  const handleClearAll = () => {
    if (window.confirm(`Clear all ${language.name} vocabulary?`)) {
      VocabularyStorage.clear(language.name);
      setVocabulary([]);
    }
  };

  const filtered = vocabulary.filter((w) => w.word.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-orange-50 dark:from-gray-950 dark:via-[#0d0f1a] dark:to-gray-950">
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-slate-100 dark:border-gray-800 px-4 py-4 sticky top-0 z-10 animate-fade-in-up">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} aria-label="Back to chat" className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-gray-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition-all">
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <BookOpen size={18} className="text-violet-500" />
                {language.name} Vocabulary
              </h1>
              <p className="text-xs text-slate-400 dark:text-slate-500">{vocabulary.length} word{vocabulary.length !== 1 ? 's' : ''} saved</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {vocabulary.length > 0 && (
              <button onClick={handleClearAll} className="flex items-center gap-1.5 text-sm text-red-400 hover:text-red-600 dark:text-red-500 dark:hover:text-red-400 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/20">
                <Trash2 size={14} /> Clear all
              </button>
            )}
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6">
        {vocabulary.length === 0 ? (
          <div className="animate-fade-in-up text-center py-24">
            <div className="text-6xl mb-4 animate-float">📚</div>
            <h2 className="text-xl font-bold text-slate-700 dark:text-slate-300 mb-2">No words yet</h2>
            <p className="text-slate-400 dark:text-slate-500 text-sm max-w-xs mx-auto">Start a conversation — new vocabulary will be automatically saved here as you learn.</p>
            <button onClick={onBack} className="mt-6 bg-gradient-to-r from-orange-500 to-violet-600 text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:shadow-lg transition-all animate-glow">
              Start Learning →
            </button>
          </div>
        ) : (
          <>
            <div className="animate-fade-in-up grid grid-cols-3 gap-3 mb-6">
              {[
                { value: vocabulary.length, label: 'Words saved',  color: 'text-violet-600 dark:text-violet-400' },
                { value: thisWeekCount,     label: 'This week',    color: 'text-orange-500 dark:text-orange-400' },
                { value: todayCount,        label: 'Today',        color: 'text-emerald-500 dark:text-emerald-400' },
              ].map((s, i) => (
                <div key={i} className={`animate-fade-in-up stagger-${i + 1} bg-white dark:bg-gray-800 rounded-2xl border border-slate-200 dark:border-gray-700 p-4 text-center shadow-sm card-hover`}>
                  <div className={`text-2xl font-extrabold ${s.color}`}>{s.value}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="animate-fade-in-up stagger-4 relative mb-5">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search your words…"
                aria-label="Search vocabulary"
                className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-violet-300 dark:focus:border-violet-600 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm shadow-sm transition-all"
              />
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-12 text-slate-400 dark:text-slate-500">No words match &ldquo;{search}&rdquo;</div>
            ) : (
              <>
                <p className="text-xs text-slate-400 dark:text-slate-500 mb-3 font-medium">Tap a card to see its meaning</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {filtered.map((word, i) => (
                    <div key={word.id} className={`animate-fade-in-up`} style={{ animationDelay: `${0.04 * i}s` }}>
                      <WordCard word={word} language={language.code} onDelete={() => handleDelete(word.id)} />
                    </div>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </main>
    </div>
  );
}
