import { useEffect, useState } from "react";

type SetValue<T> = (value: T | ((prev: T) => T)) => void;

export default function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, SetValue<T>] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // ignore write errors (private mode / quota)
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

