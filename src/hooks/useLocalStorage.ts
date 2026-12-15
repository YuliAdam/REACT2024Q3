import { useState } from 'react';

export default function useLocalStorage<T>(key: string, initialValue: T): [T, (i: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    return getStored(key) ?? initialValue;
  });

  const setValue = (value: T) => {
    setStoredValue(value);
    localStorage.setItem(key, JSON.stringify(value));
  };

  return [storedValue, setValue];
}

export function getStored(key: string) {
  const item = localStorage.getItem(key);
  return item ? JSON.parse(item) : null;
}
