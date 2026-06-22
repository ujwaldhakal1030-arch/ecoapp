import { useState, useEffect, useCallback, useRef } from "react";
import { playSound } from "./sounds.js";

// Real localStorage persistence (this is a standalone app, not a sandboxed artifact)
export function usePersistentState(key, defaultValue) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : defaultValue;
    } catch (e) {
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (e) {
      // storage unavailable — ignore
    }
  }, [key, state]);

  return [state, setState];
}

export function useSound() {
  const [muted, setMuted] = usePersistentState("eco-muted", false);
  const mutedRef = useRef(muted);
  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  const play = useCallback((name) => {
    if (mutedRef.current) return;
    playSound(name);
  }, []);

  const toggleMuted = useCallback(() => {
    setMuted((prev) => !prev);
  }, [setMuted]);

  return { play, muted, toggleMuted };
}

export function useLanguage() {
  const [lang, setLang] = usePersistentState("eco-lang", "ne");

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "ne" ? "en" : "ne"));
  }, [setLang]);

  return { lang, setLang, toggleLang };
}
