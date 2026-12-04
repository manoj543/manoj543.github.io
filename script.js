const toggle = document.querySelector("#theme-toggle");
const preference = window.matchMedia("(prefers-color-scheme: dark)");
const storageKey = "manoj-portfolio-theme";

function savedTheme() {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  toggle.setAttribute("aria-pressed", String(theme === "dark"));
}

function followPreference() {
  const saved = savedTheme();
  applyTheme(saved === "light" || saved === "dark" ? saved : preference.matches ? "dark" : "light");
}

followPreference();
toggle.hidden = false;
preference.addEventListener("change", followPreference);
toggle.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try {
    localStorage.setItem(storageKey, next);
  } catch {
    // The toggle still works for this visit when browser storage is unavailable.
  }
});
