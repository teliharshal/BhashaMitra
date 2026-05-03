import { Mic, MicOff, Send, Volume2 } from 'lucide-react';

export default function InputArea({ value, onChange, onSend, onStartSpeech, onStopSpeech, isListening, disabled, onSpeakLast, language }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); onSend(); }
  };

  return (
    <div className="px-4 py-3">
      {isListening && (
        <div className="animate-fade-in-up flex items-center gap-2 mb-2 px-1">
          <div className="relative">
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
            <div className="w-2 h-2 bg-red-400 rounded-full absolute inset-0 mic-ring"></div>
          </div>
          <span className="text-xs text-red-600 dark:text-red-400 font-semibold animate-pulse">
            Listening in {language?.name}… speak now
          </span>
        </div>
      )}

      <div className="flex gap-2 items-end">
        <div className="flex-1">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isListening ? `Listening in ${language?.name}…` : `Type in ${language?.name || 'your language'}…`}
            aria-label="Message input"
            className="w-full px-4 py-3 bg-slate-100 dark:bg-gray-800 border border-transparent dark:border-gray-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:bg-white dark:focus:bg-gray-700 focus:border-orange-200 dark:focus:border-orange-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 transition-all text-sm disabled:opacity-60"
            disabled={disabled}
          />
        </div>

        <button
          onClick={isListening ? onStopSpeech : onStartSpeech}
          aria-label={isListening ? 'Stop listening' : 'Start voice input'}
          className={`w-11 h-11 flex items-center justify-center rounded-2xl transition-all flex-shrink-0 ${
            isListening
              ? 'bg-red-500 text-white shadow-lg shadow-red-200 dark:shadow-red-900/50 scale-110'
              : 'bg-slate-100 dark:bg-gray-800 text-slate-600 dark:text-slate-400 hover:bg-orange-100 dark:hover:bg-orange-950/30 hover:text-orange-600 dark:hover:text-orange-400 hover:scale-105'
          }`}
        >
          {isListening ? <MicOff size={18} /> : <Mic size={18} />}
        </button>

        <button
          onClick={onSpeakLast}
          aria-label="Listen to last AI response"
          className="w-11 h-11 flex items-center justify-center rounded-2xl bg-slate-100 dark:bg-gray-800 text-slate-600 dark:text-slate-400 hover:bg-violet-100 dark:hover:bg-violet-950/30 hover:text-violet-600 dark:hover:text-violet-400 hover:scale-105 transition-all flex-shrink-0"
        >
          <Volume2 size={18} />
        </button>

        <button
          onClick={onSend}
          disabled={disabled || !value.trim()}
          aria-label="Send message"
          className="w-11 h-11 flex items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-violet-600 text-white shadow-md hover:shadow-lg hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed disabled:scale-100 transition-all flex-shrink-0"
        >
          <Send size={17} />
        </button>
      </div>

      <p className="text-xs text-slate-400 dark:text-slate-500 mt-2 text-center">
        Enter to send · 🎤 for voice · 🔊 to hear last reply
      </p>
    </div>
  );
}
