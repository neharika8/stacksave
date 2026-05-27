"use client";

import { useEffect, useState } from "react";

export function usePersistedState<T>(
  key: string,
  initialValue: T
) {
  const [state, setState] =
    useState<T>(initialValue);

  // LOAD

  useEffect(() => {
    const item =
      localStorage.getItem(key);

    if (item) {
      try {
        setState(JSON.parse(item));
      } catch (error) {
        console.error(error);
      }
    }
  }, [key]);

  // SAVE

  useEffect(() => {
    localStorage.setItem(
      key,
      JSON.stringify(state)
    );
  }, [key, state]);

  return [state, setState] as const;
}