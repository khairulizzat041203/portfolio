const THEME_KEY = "theme";
/** The --bg colours in globals.css, for the browser bar on phones. */
const DARK = "#0e100f";
const LIGHT = "#f2f4f1";

/** Runs before first paint so a saved light theme does not flash dark. */
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="light"){document.documentElement.dataset.theme="light";document.querySelector("meta[name=theme-color]")?.setAttribute("content","${LIGHT}")}}catch{}`;

export function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  document
    .querySelector("meta[name=theme-color]")
    ?.setAttribute("content", next === "light" ? LIGHT : DARK);
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
}
