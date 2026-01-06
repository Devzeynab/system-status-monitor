/**
 * LocalStorage service for persisting theme preference
 */

const THEME_KEY = 'system-status-monitor-theme';

/**
 * Theme Storage Operations
 */
export const themeStorage = {
  /**
   * Get theme from localStorage
   */
  get: (): 'light' | 'dark' => {
    try {
      const theme = localStorage.getItem(THEME_KEY);
      return (theme === 'dark' || theme === 'light') ? theme : 'light';
    } catch (error) {
      console.error('Error reading theme from storage:', error);
      return 'light';
    }
  },

  /**
   * Save theme to localStorage
   */
  save: (theme: 'light' | 'dark'): void => {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      console.error('Error saving theme to storage:', error);
    }
  },
};

