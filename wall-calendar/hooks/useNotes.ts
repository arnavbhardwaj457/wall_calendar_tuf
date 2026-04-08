"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const getStorageValue = (key: string) => {
  if (typeof window === "undefined") {
    return "";
  }

  return window.localStorage.getItem(key) ?? "";
};

export function useNotes(year: number, month: number) {
  const key = useMemo(() => `notes-${year}-${month}`, [year, month]);
  const [text, setText] = useState<string>(() => getStorageValue(key));
  const [saved, setSaved] = useState<boolean>(false);

  const debounceRef = useRef<number | null>(null);
  const savedBadgeRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (debounceRef.current) {
      window.clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }

    if (savedBadgeRef.current) {
      window.clearTimeout(savedBadgeRef.current);
      savedBadgeRef.current = null;
    }
  }, []);

  useEffect(() => {
    clearTimers();
    setText(getStorageValue(key));
    setSaved(false);
  }, [key, clearTimers]);

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  const saveNote = useCallback(
    (value: string) => {
      setText(value);
      setSaved(false);

      if (debounceRef.current) {
        window.clearTimeout(debounceRef.current);
      }

      debounceRef.current = window.setTimeout(() => {
        window.localStorage.setItem(key, value);
        setSaved(true);

        if (savedBadgeRef.current) {
          window.clearTimeout(savedBadgeRef.current);
        }

        savedBadgeRef.current = window.setTimeout(() => {
          setSaved(false);
        }, 2000);
      }, 500);
    },
    [key],
  );

  return { text, setText: saveNote, saved };
}