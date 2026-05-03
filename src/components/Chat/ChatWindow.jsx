import { useEffect, useRef, useState } from 'react';
import { Volume2, RotateCcw, BookOpen, TrendingUp, ChevronDown, Flame } from 'lucide-react';
import { useChat } from '../../hooks/useChat';
import { useSpeech } from '../../hooks/useSpeech';
import { StatsStorage, VocabularyStorage } from '../../utils/storage';
import Message from './Message';
import InputArea from './InputArea';
import ThemeToggle from '../UI/ThemeToggle';

const TOPICS = [
  { id: 'free',      label: 'Free Talk',            icon: '💬' },
  { id: 'food',      label: 'Food & Recipes',        icon: '🍛' },
  { id: 'travel',    label: 'Travel in India',       icon: '🚂' },
  { id: 'family',    label: 'Family & Relations',    icon: '👨‍👩‍👧' },
  { id: 'work',      label: 'Work & Career',         icon: '💼' },
  { id: 'shopping',  label: 'Shopping & Bargaining', icon: '🛍️' },
  { id: 'festivals', label: 'Festivals & Culture',   icon: '🪔' },
  { id: 'health',    label: 'Health & Wellness',     icon: '🏥' },
];

export default function ChatWindow({ language, level, onBack, onShowVocab, onShowProgress }) {
  const [topic, setTopic] = useState('free');
  const [showTopics, setShowTopics] = useState(false);
  const { messages, loading, newWords, sendMessage, clearMessages, clearNewWords } = useChat(language.name, level, topic);
  const { isListening, transcript, speakText, startListening, stopListening, resetTranscript } = useSpeech();
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);
  const topicsRef = useRef(null);

  const streak = StatsStorage.getStreak(language.name);
  const vocabCount = VocabularyStorage.getAll(language.name).length;
  const todayStats = StatsStorage.getToday(language.name);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    const handler = (e) => {
      if (topicsRef.current && !topicsRef.current.contains(e.target)) setShowTopics(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const displayValue = transcript.trim() || inputValue;

  const handleSend = async () => {
    const text = displayValue.trim();
    if (!text) return;
    setInputValue('');
    resetTranscript();
    await sendMessage(text);
    StatsStorage.recordSession(language.name, 1);
  };

  const handleSpeakLast = () => {
    const lastAI = [...messages].reverse().find((m) => m.role === 'ai');
    if (lastAI) speakText(lastAI.text, language.code);
  };

  const handleTopicChange = (t) => { setTopic(t.id); setShowTopics(false); clearMessages(); };

  const currentTopic = TOPICS.find((t) => t.id === topic);
  const levelLabel = { beginner: 'Beginner 🌱', intermediate: 'Intermediate 🔥', advanced: 'Advanced ⚡' }[level];

  return (
    <div className="flex flex-col h-screen bg-slate-50 dark:bg-[#0a0b0f]">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-slate-100 dark:border-gray-800 px-4 py-3 flex-shrink-0 shadow-sm animate-fade-in-up">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <button
                onClick={onBack}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-gray-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition-all"
                aria-label="Go back"
              >
                ←
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <span className={`text-lg font-extrabold bg-gradient-to-r ${language.color} bg-clip-text text-transparent`}>
                    {language.sample}
                  </span>
                  <h1 className="font-bold text-slate-800 dark:text-white">{language.name}</h1>
                  <span className="text-xs bg-slate-100 dark:bg-gray-800 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-full">
                    {levelLabel}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button onClick={onShowVocab} className="flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 px-3 py-1.5 rounded-lg hover:bg-violet-50 dark:hover:bg-violet-950/30 transition-all">
                <BookOpen size={15} />
                <span className="hidden sm:inline">Words</span>
                {vocabCount > 0 && (
                  <span className="bg-violet-100 dark:bg-violet-900/50 text-violet-700 dark:text-violet-300 text-xs px-1.5 py-0.5 rounded-full font-bold">{vocabCount}</span>
                )}
              </button>
              <button onClick={onShowProgress} className="flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-orange-600 dark:hover:text-orange-400 px-3 py-1.5 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-950/30 transition-all">
                <TrendingUp size={15} />
                <span className="hidden sm:inline">Progress</span>
              </button>
              <button onClick={clearMessages} className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-gray-800 transition-all" aria-label="New conversation">
                <RotateCcw size={14} />
                <span className="hidden sm:inline">New</span>
              </button>
              <ThemeToggle />
            </div>
          </div>

          {/* Stats + Topic row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              {streak > 0 && (
                <span className="flex items-center gap-1 text-orange-600 dark:text-orange-400 font-semibold">
                  <Flame size={13} className="flicker" />
                  {streak} day streak
                </span>
              )}
              <span>{todayStats.messages || 0} messages today</span>
            </div>

            <div className="relative" ref={topicsRef}>
              <button
                onClick={() => setShowTopics((v) => !v)}
                className="flex items-center gap-1.5 text-xs font-medium bg-slate-100 dark:bg-gray-800 hover:bg-slate-200 dark:hover:bg-gray-700 text-slate-700 dark:text-slate-300 px-3 py-1.5 rounded-lg transition-all"
              >
                <span>{currentTopic.icon}</span>
                <span>{currentTopic.label}</span>
                <ChevronDown size={12} className={`transition-transform duration-200 ${showTopics ? 'rotate-180' : ''}`} />
              </button>

              {showTopics && (
                <div className="animate-scale-in absolute right-0 top-full mt-1 w-52 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-slate-100 dark:border-gray-700 z-20 overflow-hidden">
                  <div className="p-1.5">
                    <p className="text-xs text-slate-400 dark:text-slate-500 px-2 py-1 font-medium">Choose a topic</p>
                    {TOPICS.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => handleTopicChange(t)}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all text-left ${
                          topic === t.id
                            ? 'bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-400 font-semibold'
                            : 'hover:bg-slate-50 dark:hover:bg-gray-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span>{t.icon}</span>
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Messages */}
      <main className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-3xl mx-auto space-y-5">
          {messages.length === 0 ? (
            <EmptyState language={language} level={level} topic={currentTopic} />
          ) : (
            messages.map((msg) => (
              <Message
                key={msg.id}
                role={msg.role}
                text={msg.text}
                transliteration={msg.transliteration}
                englishHint={msg.englishHint}
                corrections={msg.corrections}
                corrected={msg.corrected}
                language={language.code}
                level={level}
              />
            ))
          )}

          {loading && (
            <div className="flex justify-start gap-3 msg-ai">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-sm">
                भा
              </div>
              <div className="bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-2xl rounded-bl-sm px-5 py-3.5 shadow-sm">
                <div className="flex gap-1.5 items-center">
                  <span className="w-2 h-2 bg-orange-400 rounded-full animate-bounce bounce-1"></span>
                  <span className="w-2 h-2 bg-orange-400 rounded-full animate-bounce bounce-2"></span>
                  <span className="w-2 h-2 bg-orange-400 rounded-full animate-bounce bounce-3"></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* New words banner */}
      {newWords.length > 0 && (
        <div className="animate-fade-in-up bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border-t border-emerald-200 dark:border-emerald-800/50 px-4 py-3 flex-shrink-0">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-bold text-emerald-800 dark:text-emerald-400">✨ New words:</span>
              {newWords.map((word, idx) => (
                <button
                  key={idx}
                  onClick={() => speakText(word, language.code)}
                  className="bg-white dark:bg-gray-800 border border-emerald-200 dark:border-emerald-700/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 px-3 py-1 rounded-full text-sm flex items-center gap-1 transition-all shadow-sm font-medium"
                >
                  {word} <Volume2 size={11} />
                </button>
              ))}
            </div>
            <button onClick={clearNewWords} className="text-xs text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-200 flex-shrink-0 font-medium">
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Input */}
      <div className="flex-shrink-0 bg-white dark:bg-gray-900 border-t border-slate-100 dark:border-gray-800">
        <div className="max-w-3xl mx-auto">
          <InputArea
            value={displayValue}
            onChange={setInputValue}
            onSend={handleSend}
            onStartSpeech={() => startListening(language.code)}
            onStopSpeech={stopListening}
            isListening={isListening}
            disabled={loading}
            onSpeakLast={handleSpeakLast}
            language={language}
          />
        </div>
      </div>
    </div>
  );
}

function EmptyState({ language, level, topic }) {
  const starters = {
    free:      ['आप कैसे हैं?', 'मेरा नाम ... है', 'मुझे ... पसंद है'],
    food:      ['मुझे बिरयानी बहुत पसंद है', 'आज खाने में क्या है?'],
    travel:    ['मैं दिल्ली जाना चाहता हूँ', 'ट्रेन कब आएगी?'],
    family:    ['मेरे परिवार में चार लोग हैं', 'मेरी माँ बहुत अच्छी हैं'],
    festivals: ['दीवाली मेरा पसंदीदा त्योहार है'],
    shopping:  ['यह कितने का है?', 'थोड़ा कम करो'],
    work:      ['मैं एक engineer हूँ', 'मेरा काम अच्छा है'],
    health:    ['मुझे बुखार है', 'डॉक्टर कहाँ है?'],
  };
  const hints = starters[topic.id] || starters.free;

  return (
    <div className="animate-fade-in-up flex flex-col items-center justify-center min-h-64 text-center py-8">
      <div className={`animate-float w-16 h-16 rounded-2xl bg-gradient-to-br ${language.color} flex items-center justify-center text-white text-2xl font-bold shadow-lg mb-4`}>
        {language.sample.charAt(0)}
      </div>
      <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-1">{topic.icon} {topic.label}</h2>
      <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 max-w-sm">
        Start speaking {language.name}! Type or use the mic. The AI will respond and gently correct your mistakes.
      </p>
      {level === 'beginner' && (
        <div className="w-full max-w-sm">
          <p className="text-xs text-slate-400 dark:text-slate-500 mb-3 font-medium uppercase tracking-wide">Try saying one of these:</p>
          <div className="flex flex-col gap-2">
            {hints.map((hint, i) => (
              <div key={i} className={`animate-fade-in-up stagger-${i + 1} bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-xl px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 font-medium shadow-sm`}>
                {hint}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
