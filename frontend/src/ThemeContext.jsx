import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};

export const ThemeProvider = ({ children }) => {
  const [mode] = useState('light');

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', 'light');
    localStorage.setItem('aura_theme', 'light');
  }, []);

  const isDark = false;
  const toggleTheme = () => {};

  return (
    <ThemeContext.Provider value={{ mode: 'light', isDark, toggleTheme, setMode: () => {} }}>
      {children}
    </ThemeContext.Provider>
  );
};
