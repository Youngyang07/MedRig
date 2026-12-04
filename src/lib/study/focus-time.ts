"use client";

import { useEffect } from "react";

const PREFIX = "medrig.focus.minutes.v1.";
const EVENT = "medrig-focus-time";
const dateKey = (date: Date) => [date.getFullYear(), date.getMonth() + 1, date.getDate()].join("-");

export function useStudyTimer(pathname: string) {
  useEffect(() => {
    if (!/^\/(subjects|study|quiz|physiology|explore|models)(\/|$)/.test(pathname)) return;
    let start = 0, lastInput = performance.now();
    function flush() {
      const now = performance.now();
      if (start > 0) {
        const elapsed = Math.max(0, Math.min(now, lastInput + 60_000) - start);
        const key = PREFIX + dateKey(new Date());
        try {
          if (elapsed) localStorage.setItem(key, String((Number(localStorage.getItem(key)) || 0) + Math.min(elapsed, 15_000)));
        } catch { /* Private browsing can disable storage. */ }
      }
      start = document.visibilityState === "visible" && document.hasFocus() && now < lastInput + 60_000 ? now : 0;
    }
    function activity() { lastInput = performance.now(); if (!start) flush(); }
    const events = ["keydown", "pointerdown", "scroll", "focus"];
    for (const name of events) window.addEventListener(name, activity, { passive: true });
    document.addEventListener("visibilitychange", flush);
    window.addEventListener("blur", flush);
    window.addEventListener("pagehide", flush);
    flush();
    const interval = window.setInterval(flush, 10_000);
    return () => {
      flush();
      window.clearInterval(interval);
      for (const name of events) window.removeEventListener(name, activity);
      document.removeEventListener("visibilitychange", flush);
      window.removeEventListener("blur", flush);
      window.removeEventListener("pagehide", flush);
      window.dispatchEvent(new Event(EVENT));
    };
  }, [pathname]);
}

export function subscribeStudyTime(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => { window.removeEventListener("storage", callback); window.removeEventListener(EVENT, callback); };
}

export function weeklyStudyMinutes() {
  let ms = 0;
  try {
    const day = new Date();
    for (let offset = 0; offset < 7; offset++) {
      ms += Number(localStorage.getItem(PREFIX + dateKey(day))) || 0;
      day.setDate(day.getDate() - 1);
    }
  } catch { /* A student can still use the dashboard without storage. */ }
  return Math.floor(ms / 60_000);
}
