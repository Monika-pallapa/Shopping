import { useState, useEffect } from "react";

/**
 * useLocalStorage
 * Drop-in replacement for useState that persists value to localStorage.
 * @param {string} key   - localStorage key
 * @param {*}      init  - initial / default value
 */
function useLocalStorage(key, init) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : init;
    } catch {
      return init;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage quota exceeded or private browsing – silently ignore
    }
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
