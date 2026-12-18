(() => {
  const html = document.documentElement;
  let pref = "system";
  try {
    const saved = localStorage.getItem("ai-diy:theme");
    if (saved === "light" || saved === "dark") pref = saved;
    if (localStorage.getItem("ai-diy:left-collapsed") === "1") html.dataset.leftCollapsed = "1";
    if (localStorage.getItem("ai-diy:right-collapsed") === "1") html.dataset.rightCollapsed = "1";
  } catch {
    /* Reading via file:// may disable localStorage. */
  }
  const prefersDark = Boolean(
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
  );
  html.dataset.themePref = pref;
  html.dataset.theme = pref === "system" ? (prefersDark ? "dark" : "light") : pref;
})();
