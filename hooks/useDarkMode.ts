'use client';

import { useEffect, useState } from 'react';
import useLocalStorage from './useLocalStorage';

export default function useDarkMode() {
  const [persistedDarkMode, setPersistedDarkMode] = useLocalStorage<boolean>('notion-todo-theme', false);
  const [isDarkMode, setIsDarkMode] = useState(persistedDarkMode);

  useEffect(() => {
    setIsDarkMode(persistedDarkMode);
  }, [persistedDarkMode]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setPersistedDarkMode((current) => !current);
  };

  return { isDarkMode, toggleDarkMode };
}
