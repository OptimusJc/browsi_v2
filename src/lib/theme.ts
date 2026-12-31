import { useState } from 'react';

export type Theme = 'dark' | 'light';

// The script in index.html reads the same key, to set the theme before the first paint.
const STORAGE_KEY = 'theme';

function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

/** The site's theme. Dark is the default, and a visitor's choice is kept in their browser. */
export function useTheme() {
  const [theme, setTheme] = useState(currentTheme);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage is blocked. The choice lasts until the page is reloaded.
    }
    setTheme(next);
  };

  return { theme, toggleTheme };
}
