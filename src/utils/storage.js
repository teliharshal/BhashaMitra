// All data stored in browser localStorage — no backend needed

export const VocabularyStorage = {
  add: (word, translation, language) => {
    const key = `vocab_${language}`;
    const vocab = JSON.parse(localStorage.getItem(key) || '[]');
    if (!vocab.find((w) => w.word === word)) {
      vocab.push({
        id: Date.now(),
        word,
        translation,
        learned: new Date().toISOString(),
        reviewed: 0,
      });
      localStorage.setItem(key, JSON.stringify(vocab));
    }
  },
  getAll: (language) => {
    const key = `vocab_${language}`;
    return JSON.parse(localStorage.getItem(key) || '[]');
  },
  delete: (language, wordId) => {
    const key = `vocab_${language}`;
    const vocab = JSON.parse(localStorage.getItem(key) || '[]');
    localStorage.setItem(key, JSON.stringify(vocab.filter((w) => w.id !== wordId)));
  },
  clear: (language) => {
    localStorage.removeItem(`vocab_${language}`);
  },
};

export const StatsStorage = {
  // Track daily practice minutes and message counts
  recordSession: (language, messageCount) => {
    const today = new Date().toISOString().split('T')[0];
    const key = `stats_${language}_${today}`;
    const existing = JSON.parse(localStorage.getItem(key) || '{"messages":0,"date":""}');
    existing.messages = (existing.messages || 0) + messageCount;
    existing.date = today;
    localStorage.setItem(key, JSON.stringify(existing));

    // Update streak
    StatsStorage.updateStreak(language);
  },

  getToday: (language) => {
    const today = new Date().toISOString().split('T')[0];
    const key = `stats_${language}_${today}`;
    return JSON.parse(localStorage.getItem(key) || '{"messages":0}');
  },

  getTotalMessages: (language) => {
    const keys = Object.keys(localStorage).filter((k) => k.startsWith(`stats_${language}_`));
    return keys.reduce((sum, k) => {
      const d = JSON.parse(localStorage.getItem(k) || '{}');
      return sum + (d.messages || 0);
    }, 0);
  },

  updateStreak: (language) => {
    const today = new Date().toISOString().split('T')[0];
    const streakKey = `streak_${language}`;
    const streak = JSON.parse(localStorage.getItem(streakKey) || '{"count":0,"lastDate":""}');
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    if (streak.lastDate === today) return; // already counted today
    if (streak.lastDate === yesterday) {
      streak.count += 1;
    } else if (streak.lastDate !== today) {
      streak.count = 1; // reset streak
    }
    streak.lastDate = today;
    localStorage.setItem(streakKey, JSON.stringify(streak));
  },

  getStreak: (language) => {
    const streakKey = `streak_${language}`;
    const streak = JSON.parse(localStorage.getItem(streakKey) || '{"count":0,"lastDate":""}');
    // If last date is not today or yesterday, streak is broken
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    if (streak.lastDate !== today && streak.lastDate !== yesterday) {
      return 0;
    }
    return streak.count;
  },
};

export const UserPreferences = {
  set: (key, value) => {
    localStorage.setItem(`pref_${key}`, JSON.stringify(value));
  },
  get: (key, defaultValue = null) => {
    const stored = localStorage.getItem(`pref_${key}`);
    return stored ? JSON.parse(stored) : defaultValue;
  },
};
