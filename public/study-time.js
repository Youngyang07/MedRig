// Count foreground study time across the course pages and the full reference atlas.
(() => {
  if (window.top !== window.self) return;
  let start = 0;
  let lastInput = performance.now();
  let lastPath = location.pathname;
  const isStudyPage = path => /^\/(subjects|study|quiz|physiology|explore|models|anatomy|reference)(\/|$)/.test(path);

  function flush() {
    const now = performance.now();
    if (start && isStudyPage(lastPath)) {
      const elapsed = Math.max(0, Math.min(now, lastInput + 60000) - start);
      const date = new Date();
      const key = "medrig.focus.minutes.v1." + [date.getFullYear(), date.getMonth() + 1, date.getDate()].join("-");
      try {
        if (elapsed) {
          localStorage.setItem(key, String((Number(localStorage.getItem(key)) || 0) + Math.min(elapsed, 15000)));
          window.dispatchEvent(new Event("medrig-focus-time"));
        }
      } catch { /* Storage may be unavailable in private browsing. */ }
    }
    lastPath = location.pathname;
    start = document.visibilityState === "visible" && document.hasFocus() && now < lastInput + 60000 ? now : 0;
  }

  function activity() {
    if (lastPath !== location.pathname || performance.now() - lastInput > 60000) flush();
    lastInput = performance.now();
    if (!start) flush();
  }
  for (const event of ["keydown", "pointerdown", "scroll", "focus"]) window.addEventListener(event, activity, { passive: true });
  document.addEventListener("visibilitychange", flush);
  window.addEventListener("blur", flush);
  window.addEventListener("pagehide", flush);
  window.addEventListener("popstate", flush);
  window.setInterval(flush, 10000);
  flush();
})();
