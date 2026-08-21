'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { ColorMode, Theme } from './types';
import { api } from './api';
import { getToken } from './api';

interface ThemeContextValue {
  theme: Theme;
  colorMode: ColorMode;
  setTheme: (theme: Theme) => void;
  setColorMode: (mode: ColorMode) => void;
}

const THEME_KEY = 'ablespace_theme';
const COLOR_KEY = 'ablespace_color_mode';

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

// Inline script injected before hydration so the correct theme/accent apply
// on first paint — avoids a flash of the default light/blue combo.
export const themeInitScript = `
(function () {
  try {
    var theme = localStorage.getItem('${THEME_KEY}') || 'light';
    var color = localStorage.getItem('${COLOR_KEY}') || 'blue';
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-accent', color);
  } catch (e) {}
})();
`;

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('light');
  const [colorMode, setColorModeState] = useState<ColorMode>('blue');

  useEffect(() => {
    const storedTheme = (localStorage.getItem(THEME_KEY) as Theme) || 'light';
    const storedColor = (localStorage.getItem(COLOR_KEY) as ColorMode) || 'blue';
    setThemeState(storedTheme);
    setColorModeState(storedColor);
  }, []);

  const applyTheme = (next: Theme) => {
    setThemeState(next);
    localStorage.setItem(THEME_KEY, next);
    document.documentElement.setAttribute('data-theme', next);
    if (getToken()) {
      api.patch('/users/me/preferences', { theme: next }).catch(() => {});
    }
  };

  const applyColorMode = (next: ColorMode) => {
    setColorModeState(next);
    localStorage.setItem(COLOR_KEY, next);
    document.documentElement.setAttribute('data-accent', next);
    if (getToken()) {
      api.patch('/users/me/preferences', { colorMode: next }).catch(() => {});
    }
  };

  return (
    <ThemeContext.Provider
      value={{ theme, colorMode, setTheme: applyTheme, setColorMode: applyColorMode }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
