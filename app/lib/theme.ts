export const SITE_THEME_STORAGE_KEY = "gp-docs-theme";

export const SITE_THEME_INIT_SCRIPT = `
(function(){
  try {
    var saved = localStorage.getItem("${SITE_THEME_STORAGE_KEY}");
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = saved === "dark" || saved === "light" ? saved : (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-docs-theme", theme);
  } catch (e) {}
})();
`;

export function syncSiteTheme(): void {
  try {
    const saved = window.localStorage.getItem(SITE_THEME_STORAGE_KEY);
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved === "dark" || saved === "light" ? saved : prefersDark ? "dark" : "light";
    document.documentElement.setAttribute("data-docs-theme", theme);
  } catch {
    /* ignore storage restrictions */
  }
}

export function getCurrentSiteTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-docs-theme") === "dark" ? "dark" : "light";
}

export function setSiteTheme(theme: "light" | "dark"): "light" | "dark" {
  document.documentElement.setAttribute("data-docs-theme", theme);
  try {
    window.localStorage.setItem(SITE_THEME_STORAGE_KEY, theme);
  } catch {
    /* ignore storage restrictions */
  }
  return theme;
}

export function toggleSiteTheme(): "light" | "dark" {
  const next: "light" | "dark" = getCurrentSiteTheme() === "dark" ? "light" : "dark";
  return setSiteTheme(next);
}
