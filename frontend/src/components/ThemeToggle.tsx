import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeToggleProps {
  className?: string;
  size?: 'sm' | 'md';
  showLabel?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className = '',
  size = 'md',
  showLabel = false,
}) => {
  const { isDark, toggleTheme } = useTheme();

  const sizeClasses = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8';
  const iconClasses = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`quasha-interactive inline-flex items-center justify-center gap-1.5 rounded-lg cursor-pointer transition-colors ${
        showLabel ? 'px-2.5 h-8 text-xs font-medium' : sizeClasses
      } ${className}`}
    >
      {isDark ? (
        <Sun className={`${iconClasses} text-amber-400 transition-transform duration-200`} />
      ) : (
        <Moon className={`${iconClasses} text-indigo-600 transition-transform duration-200`} />
      )}
      {showLabel && <span>{isDark ? 'Light' : 'Dark'}</span>}
    </button>
  );
};

export default ThemeToggle;
