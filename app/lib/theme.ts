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

export function toggleSiteTheme(): "light" | "dark" {
  const current = document.documentElement.getAttribute("data-docs-theme");
  const next: "light" | "dark" = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-docs-theme", next);
  try {
    window.localStorage.setItem(SITE_THEME_STORAGE_KEY, next);
  } catch {
    /* ignore storage restrictions */
  }
  return next;
}
