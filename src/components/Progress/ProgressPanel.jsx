import { useMemo } from 'react';
import { ArrowLeft, Flame, MessageSquare, BookOpen, Target, TrendingUp } from 'lucide-react';
import { StatsStorage, VocabularyStorage } from '../../utils/storage';
import ThemeToggle from '../UI/ThemeToggle';

function StatCard({ icon, label, value, colorBg, sub, delay }) {
  return (
    <div className={`animate-fade-in-up bg-white dark:bg-gray-800 rounded-2xl border border-slate-200 dark:border-gray-700 p-5 shadow-sm card-hover`} style={{ animationDelay: delay }}>
      <div className={`w-10 h-10 rounded-xl ${colorBg} flex items-center justify-center mb-3`}>{icon}</div>
      <div className="text-3xl font-extrabold text-slate-800 dark:text-white mb-0.5">{value}</div>
      <div className="text-sm font-semibold text-slate-600 dark:text-slate-300">{label}</div>
      {sub && <div className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{sub}</div>}
    </div>
  );
}

const MILESTONES = [
  { messages: 10,  label: 'First Steps',      icon: '👣', desc: '10 messages sent' },
  { messages: 50,  label: 'Getting Fluent',    icon: '🗣️', desc: '50 messages sent' },
  { messages: 100, label: 'Conversationalist', icon: '🏆', desc: '100 messages sent' },
  { messages: 250, label: 'Language Lover',    icon: '❤️', desc: '250 messages sent' },
  { messages: 500, label: 'Master Speaker',    icon: '🌟', desc: '500 messages sent' },
];
const VOCAB_MILESTONES = [
  { count: 10,  label: 'Word Collector',     icon: '📝', desc: '10 words saved' },
  { count: 50,  label: 'Vocabulary Builder', icon: '📚', desc: '50 words saved' },
  { count: 100, label: 'Word Master',        icon: '🎓', desc: '100 words saved' },
];

const ONE_WEEK_AGO = new Date(Date.now() - 7 * 86400000);

export default function ProgressPanel({ language, onBack }) {
  const streak = StatsStorage.getStreak(language.name);
  const totalMessages = StatsStorage.getTotalMessages(language.name);
  const todayMessages = StatsStorage.getToday(language.name).messages || 0;
  const vocab = VocabularyStorage.getAll(language.name);
  const vocabCount = vocab.length;

  const thisWeekVocab = useMemo(
    () => vocab.filter((w) => new Date(w.learned) > ONE_WEEK_AGO).length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [vocabCount]
  );

  const nextMilestone = MILESTONES.find((m) => totalMessages < m.messages);
  const progressToNext = nextMilestone
    ? Math.min(100, Math.round((totalMessages / nextMilestone.messages) * 100))
    : 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-violet-50 dark:from-gray-950 dark:via-[#0d0f1a] dark:to-gray-950">
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-slate-100 dark:border-gray-800 px-4 py-4 sticky top-0 z-10 animate-fade-in-up">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} aria-label="Back to chat" className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-gray-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition-all">
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <TrendingUp size={18} className="text-orange-500" />
                Your Progress
              </h1>
              <p className="text-xs text-slate-400 dark:text-slate-500">{language.name} learning journey</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 space-y-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StatCard icon={<Flame size={20} className="text-orange-500" />}       label="Day Streak"     value={streak}        colorBg="bg-orange-100 dark:bg-orange-950/50"  sub={streak > 0 ? 'Keep it up!' : 'Start today!'} delay="0.05s" />
          <StatCard icon={<MessageSquare size={20} className="text-blue-500" />} label="Total Messages" value={totalMessages}  colorBg="bg-blue-100 dark:bg-blue-950/50"      sub={`${todayMessages} today`} delay="0.10s" />
          <StatCard icon={<BookOpen size={20} className="text-violet-500" />}    label="Words Saved"    value={vocabCount}     colorBg="bg-violet-100 dark:bg-violet-950/50"  sub={`${thisWeekVocab} this week`} delay="0.15s" />
          <StatCard icon={<Target size={20} className="text-emerald-500" />}     label="Today"          value={todayMessages}  colorBg="bg-emerald-100 dark:bg-emerald-950/50" sub="messages sent" delay="0.20s" />
        </div>

        {nextMilestone && (
          <div className="animate-fade-in-up stagger-5 bg-white dark:bg-gray-800 rounded-2xl border border-slate-200 dark:border-gray-700 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="font-bold text-slate-800 dark:text-white">Next Milestone</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">{nextMilestone.icon} {nextMilestone.label} — {nextMilestone.desc}</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-extrabold text-orange-500 dark:text-orange-400">{progressToNext}%</div>
                <div className="text-xs text-slate-400 dark:text-slate-500">{totalMessages}/{nextMilestone.messages}</div>
              </div>
            </div>
            <div className="w-full bg-slate-100 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
              <div
                className="h-3 rounded-full bg-gradient-to-r from-orange-400 to-violet-500 transition-all duration-700"
                style={{ width: `${progressToNext}%` }}
              />
            </div>
          </div>
        )}

        <div className="animate-fade-in-up stagger-6">
          <h2 className="font-bold text-slate-800 dark:text-white mb-3">🏅 Achievements</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[...MILESTONES, ...VOCAB_MILESTONES].map((m, i) => {
              const earned = i < MILESTONES.length ? totalMessages >= m.messages : vocabCount >= m.count;
              return (
                <div
                  key={i}
                  className={`animate-fade-in-up rounded-2xl border p-4 text-center transition-all card-hover ${
                    earned
                      ? 'bg-gradient-to-br from-orange-50 to-violet-50 dark:from-orange-950/25 dark:to-violet-950/25 border-orange-200 dark:border-orange-800/50 shadow-sm'
                      : 'bg-slate-50 dark:bg-gray-800/50 border-slate-200 dark:border-gray-700 opacity-50'
                  }`}
                  style={{ animationDelay: `${0.04 * i}s` }}
                >
                  <div className={`text-3xl mb-1 ${!earned ? 'grayscale' : ''}`}>{m.icon}</div>
                  <div className="font-semibold text-slate-800 dark:text-slate-200 text-sm">{m.label}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{m.desc}</div>
                  {earned && <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1">✓ Earned</div>}
                </div>
              );
            })}
          </div>
        </div>

        {totalMessages === 0 && (
          <div className="animate-fade-in-up bg-gradient-to-r from-orange-500 to-violet-600 rounded-2xl p-6 text-white text-center">
            <div className="text-3xl mb-2 animate-float">🚀</div>
            <h2 className="font-bold text-lg mb-1">Start your journey today!</h2>
            <p className="text-orange-100 text-sm">Send your first message to begin tracking your progress.</p>
            <button onClick={onBack} className="mt-4 bg-white text-orange-600 font-bold px-6 py-2 rounded-xl text-sm hover:shadow-lg transition-all">
              Start Chatting →
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
