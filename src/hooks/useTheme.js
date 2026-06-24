import { useState, useEffect } from 'react';
import { lightColors, darkColors } from '../styles/colors';

export const useTheme = () => {
  const [isDark, setIsDark] = useState(() => {
    // Check localStorage first
    const saved = localStorage.getItem('bhairava_theme');
    if (saved) return saved === 'dark';
    
    // Check system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    // Save preference
    localStorage.setItem('bhairava_theme', isDark ? 'dark' : 'light');
    
    // Apply to document
    document.documentElement.style.backgroundColor = isDark ? darkColors.background : lightColors.background;
    document.documentElement.style.color = isDark ? darkColors.textPrimary : lightColors.textPrimary;
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);
  const colors = isDark ? darkColors : lightColors;

  return { isDark, toggleTheme, colors };
};