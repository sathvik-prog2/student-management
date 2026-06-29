// src/hooks/useLocalStorage.js
import { useState, useEffect } from 'react';

/**
 * Custom hook to manage state synchronized with localStorage.
 * @param {string} key - The localStorage key.
 * @param {*} initialValue - The initial value if key doesn't exist.
 * @returns {[*, Function]} - State value and setter function.
 */
export function useLocalStorage(key, initialValue) {
  // Get initial value from localStorage or use fallback
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Sync state changes with localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, value]);

  return [value, setValue];
}
