import { useState } from 'react';
import { Sparkles, Mic, BookOpen, TrendingUp, ChevronRight, Star } from 'lucide-react';
import ThemeToggle from '../UI/ThemeToggle';

const LANGUAGES = [
  { code: 'hi-IN', name: 'Hindi',     nativeName: 'हिन्दी',   speakers: '60 Cr+', color: 'from-orange-400 to-orange-600', border: 'border-orange-200', darkBorder: 'dark:border-orange-800', selectedBorder: 'border-orange-500', selectedBg: 'bg-orange-50', textColor: 'text-orange-600', script: 'Devanagari', sample: 'नमस्ते' },
  { code: 'ta-IN', name: 'Tamil',     nativeName: 'தமிழ்',    speakers: '8 Cr+',  color: 'from-red-400 to-red-600',       border: 'border-red-200',    darkBorder: 'dark:border-red-900',    selectedBorder: 'border-red-500',    selectedBg: 'bg-red-50',    textColor: 'text-red-600',    script: 'Tamil',      sample: 'வணக்கம்' },
  { code: 'te-IN', name: 'Telugu',    nativeName: 'తెలుగు',   speakers: '9 Cr+',  color: 'from-blue-400 to-blue-600',     border: 'border-blue-200',   darkBorder: 'dark:border-blue-900',   selectedBorder: 'border-blue-500',   selectedBg: 'bg-blue-50',   textColor: 'text-blue-600',   script: 'Telugu',     sample: 'నమస్కారం' },
  { code: 'mr-IN', name: 'Marathi',   nativeName: 'मराठी',    speakers: '9 Cr+',  color: 'from-yellow-500 to-yellow-600', border: 'border-yellow-200', darkBorder: 'dark:border-yellow-900', selectedBorder: 'border-yellow-500', selectedBg: 'bg-yellow-50', textColor: 'text-yellow-600', script: 'Devanagari', sample: 'नमस्कार' },
  { code: 'bn-IN', name: 'Bengali',   nativeName: 'বাংলা',    speakers: '10 Cr+', color: 'from-green-400 to-green-600',   border: 'border-green-200',  darkBorder: 'dark:border-green-900',  selectedBorder: 'border-green-500',  selectedBg: 'bg-green-50',  textColor: 'text-green-600',  script: 'Bengali',    sample: 'নমস্কার' },
  { code: 'gu-IN', name: 'Gujarati',  nativeName: 'ગુજરાતી', speakers: '6 Cr+',  color: 'from-purple-400 to-purple-600', border: 'border-purple-200', darkBorder: 'dark:border-purple-900', selectedBorder: 'border-purple-500', selectedBg: 'bg-purple-50', textColor: 'text-purple-600', script: 'Gujarati',   sample: 'નમસ્તે' },
  { code: 'kn-IN', name: 'Kannada',   nativeName: 'ಕನ್ನಡ',   speakers: '5 Cr+',  color: 'from-pink-400 to-pink-600',     border: 'border-pink-200',   darkBorder: 'dark:border-pink-900',   selectedBorder: 'border-pink-500',   selectedBg: 'bg-pink-50',   textColor: 'text-pink-600',   script: 'Kannada',    sample: 'ನಮಸ್ಕಾರ' },
  { code: 'ml-IN', name: 'Malayalam', nativeName: 'മലയാളം',  speakers: '3.5 Cr+',color: 'from-teal-400 to-teal-600',     border: 'border-teal-200',   darkBorder: 'dark:border-teal-900',   selectedBorder: 'border-teal-500',   selectedBg: 'bg-teal-50',   textColor: 'text-teal-600',   script: 'Malayalam',  sample: 'നമസ്കാരം' },
];

const LEVELS = [
  { id: 'beginner',     label: 'Beginner',     labelHindi: 'शुरुआती', desc: 'I know very little or nothing',    icon: '🌱', base: 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/30', active: 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-300 dark:border-emerald-500 dark:bg-emerald-950/50 dark:ring-emerald-800', text: 'text-emerald-700 dark:text-emerald-400' },
  { id: 'intermediate', label: 'Intermediate', labelHindi: 'मध्यम',   desc: 'I know basics, want to improve',   icon: '🔥', base: 'border-orange-300 bg-orange-50 dark:border-orange-800 dark:bg-orange-950/30',   active: 'border-orange-500 bg-orange-50 ring-2 ring-orange-300 dark:border-orange-500 dark:bg-orange-950/50 dark:ring-orange-800',   text: 'text-orange-700 dark:text-orange-400' },
  { id: 'advanced',     label: 'Advanced',     labelHindi: 'उन्नत',   desc: 'I speak well, want to master it', icon: '⚡', base: 'border-violet-300 bg-violet-50 dark:border-violet-800 dark:bg-violet-950/30',   active: 'border-violet-500 bg-violet-50 ring-2 ring-violet-300 dark:border-violet-500 dark:bg-violet-950/50 dark:ring-violet-800',   text: 'text-violet-700 dark:text-violet-400' },
];

const FEATURES = [
  { icon: <Mic size={16} />,        text: 'Voice practice' },
  { icon: <BookOpen size={16} />,   text: 'Auto-save vocabulary' },
  { icon: <TrendingUp size={16} />, text: 'Daily streak tracking' },
  { icon: <Sparkles size={16} />,   text: 'AI corrections' },
];

export default function LanguageSelector({ onSelect }) {
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [step, setStep] = useState(1);

  const handleLanguageClick = (lang) => { setSelectedLanguage(lang); setStep(2); };
  const handleStart = () => { if (selectedLanguage && selectedLevel) onSelect(selectedLanguage, selectedLevel); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-violet-50 dark:from-gray-950 dark:via-[#0d0f1a] dark:to-gray-950">
      {/* Nav */}
      <nav className="px-6 py-4 flex items-center justify-between border-b border-orange-100 dark:border-gray-800 bg-white/70 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center gap-2 animate-fade-in-up">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-violet-600 flex items-center justify-center shadow-md animate-float">
            <span className="text-white text-sm font-bold">भा</span>
          </div>
          <span className="font-bold text-slate-800 dark:text-white text-lg tracking-tight">BhashaMitra</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-gray-800 px-3 py-1.5 rounded-full">
            <Star size={11} className="text-yellow-500 fill-yellow-500" />
            Free forever · Powered by AI
          </div>
          <ThemeToggle />
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Hero */}
        <div className="text-center mb-10">
          <div className="animate-fade-in-up stagger-1 inline-flex items-center gap-2 bg-orange-100 dark:bg-orange-950/50 text-orange-700 dark:text-orange-400 text-sm font-medium px-4 py-1.5 rounded-full mb-5 border border-orange-200 dark:border-orange-800">
            <Sparkles size={14} />
            India&apos;s AI Language Learning Partner
          </div>
          <h1 className="animate-fade-in-up stagger-2 text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight mb-3">
            Speak any Indian language
            <br />
            <span className="gradient-text">with confidence</span>
          </h1>
          <p className="animate-fade-in-up stagger-3 text-slate-500 dark:text-slate-400 text-lg max-w-xl mx-auto">
            Practice Hindi, Tamil, Telugu and 5 more languages with an AI tutor that corrects you gently and helps you grow every day.
          </p>
          <div className="animate-fade-in-up stagger-4 flex flex-wrap justify-center gap-2 mt-6">
            {FEATURES.map((f, i) => (
              <div key={i} className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 bg-white dark:bg-gray-800/80 border border-slate-200 dark:border-gray-700 px-3 py-1.5 rounded-full shadow-sm">
                <span className="text-orange-500">{f.icon}</span>
                {f.text}
              </div>
            ))}
          </div>
        </div>

        {/* Step indicator */}
        <div className="animate-fade-in-up stagger-5 flex items-center gap-3 mb-6">
          <div className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full transition-all duration-300 ${step === 1 ? 'bg-orange-500 text-white shadow-md animate-glow' : 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400'}`}>
            {step > 1 ? '✓' : '1'} Choose Language
          </div>
          <div className="flex-1 h-px bg-slate-200 dark:bg-gray-700 relative overflow-hidden">
            <div className={`absolute inset-y-0 left-0 bg-gradient-to-r from-orange-400 to-violet-500 transition-all duration-500 ${step > 1 ? 'w-full' : 'w-0'}`} />
          </div>
          <div className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full transition-all duration-300 ${step === 2 ? 'bg-orange-500 text-white shadow-md animate-glow' : 'bg-slate-100 dark:bg-gray-800 text-slate-400 dark:text-slate-500'}`}>
            2 Choose Level
          </div>
        </div>

        {/* Step 1: Language */}
        {step === 1 && (
          <div className="animate-fade-in-up stagger-6">
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">Which language do you want to learn or improve?</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {LANGUAGES.map((lang, i) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageClick(lang)}
                  className={`animate-fade-in-up card-hover relative p-4 rounded-2xl border-2 text-left transition-all bg-white dark:bg-gray-800/80 ${lang.border} ${lang.darkBorder} hover:shadow-lg dark:hover:border-gray-500`}
                  style={{ animationDelay: `${0.05 * i}s` }}
                >
                  <div className={`text-2xl font-bold mb-1 bg-gradient-to-r ${lang.color} bg-clip-text text-transparent`}>
                    {lang.sample}
                  </div>
                  <div className="font-bold text-slate-800 dark:text-white text-sm">{lang.name}</div>
                  <div className={`text-xs font-medium ${lang.textColor}`}>{lang.nativeName}</div>
                  <div className="text-xs text-slate-400 dark:text-slate-500 mt-1">{lang.speakers} speakers</div>
                  <ChevronRight size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Level */}
        {step === 2 && selectedLanguage && (
          <div className="animate-fade-in-up">
            <button onClick={() => setStep(1)} className="text-sm text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white mb-4 flex items-center gap-1 transition-colors">
              ← Change language
            </button>

            {/* Selected language recap */}
            <div className={`animate-fade-in-up flex items-center gap-3 p-4 rounded-2xl border-2 ${selectedLanguage.selectedBorder} ${selectedLanguage.selectedBg} dark:bg-gray-800 dark:border-gray-600 mb-6 shadow-sm`}>
              <div className={`text-3xl font-bold bg-gradient-to-r ${selectedLanguage.color} bg-clip-text text-transparent`}>
                {selectedLanguage.sample}
              </div>
              <div>
                <div className="font-bold text-slate-800 dark:text-white">{selectedLanguage.name}</div>
                <div className={`text-sm ${selectedLanguage.textColor}`}>{selectedLanguage.nativeName} · {selectedLanguage.script} script</div>
              </div>
              <div className="ml-auto text-emerald-600 dark:text-emerald-400 font-semibold text-sm bg-emerald-50 dark:bg-emerald-950/40 px-2 py-1 rounded-lg">✓ Selected</div>
            </div>

            <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">What&apos;s your current level?</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {LEVELS.map((level, i) => {
                const isSelected = selectedLevel === level.id;
                return (
                  <button
                    key={level.id}
                    onClick={() => setSelectedLevel(level.id)}
                    aria-pressed={isSelected}
                    className={`animate-fade-in-up p-5 rounded-2xl border-2 text-left transition-all card-hover ${isSelected ? level.active : level.base + ' hover:shadow-md'}`}
                    style={{ animationDelay: `${0.08 * i}s` }}
                  >
                    <div className="text-3xl mb-2">{level.icon}</div>
                    <div className="font-bold text-slate-800 dark:text-white">{level.label}</div>
                    <div className={`text-xs font-medium ${level.text} mb-1`}>{level.labelHindi}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{level.desc}</div>
                  </button>
                );
              })}
            </div>

            <button
              onClick={handleStart}
              disabled={!selectedLevel}
              className="animate-fade-in-up w-full py-4 rounded-2xl font-bold text-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed bg-gradient-to-r from-orange-500 to-violet-600 text-white shadow-lg hover:shadow-xl hover:from-orange-600 hover:to-violet-700 flex items-center justify-center gap-2 animate-glow"
            >
              {selectedLevel ? `Start Learning ${selectedLanguage.name} →` : 'Select your level to continue'}
            </button>
            <p className="text-center text-xs text-slate-400 dark:text-slate-500 mt-3">
              Free forever · No sign-up needed · All data stays on your device
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
