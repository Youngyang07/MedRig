"use client";

const PREFIX = "medrig.focus.minutes.v1.";
const EVENT = "medrig-focus-time";
const dateKey = (date: Date) => [date.getFullYear(), date.getMonth() + 1, date.getDate()].join("-");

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
