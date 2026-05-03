import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

export default function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={`relative w-14 h-7 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 flex-shrink-0
        ${isDark
          ? 'bg-gradient-to-r from-violet-600 to-indigo-700 shadow-lg shadow-violet-900/40'
          : 'bg-gradient-to-r from-orange-200 to-amber-200 shadow-sm'
        } ${className}`}
    >
      {/* Track icons */}
      <span className="absolute left-1.5 top-1/2 -translate-y-1/2 text-amber-500 transition-opacity duration-200" style={{ opacity: isDark ? 0 : 1 }}>
        <Sun size={12} />
      </span>
      <span className="absolute right-1.5 top-1/2 -translate-y-1/2 text-violet-200 transition-opacity duration-200" style={{ opacity: isDark ? 1 : 0 }}>
        <Moon size={12} />
      </span>

      {/* Thumb */}
      <span
        className={`absolute top-0.5 w-6 h-6 rounded-full shadow-md transition-all duration-300 flex items-center justify-center text-xs
          ${isDark
            ? 'translate-x-7 bg-white text-violet-600'
            : 'translate-x-0.5 bg-white text-amber-500'
          }`}
      >
        {isDark ? <Moon size={13} /> : <Sun size={13} />}
      </span>
    </button>
  );
}
