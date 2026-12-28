import type { Theme } from "@/config/site";

/**
 * The visitor's light or dark choice, kept in localStorage under this key and
 * applied to <html data-theme>. Without a choice the site uses `site.theme`.
 */
export const themeKey = "theme";

/** Browser toolbar colour for each theme: the page background. */
export const themeColors: Record<Theme, string> = { black: "#0a0a09", light: "#faf9f6" };

/** Runs before the first paint, so a saved choice never flashes the other theme. */
export const themeScript = `(function () {
  try {
    var theme = localStorage.getItem(${JSON.stringify(themeKey)});
    var colors = ${JSON.stringify(themeColors)};
    if (!colors[theme]) return;
    document.documentElement.dataset.theme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", colors[theme]);
  } catch (e) {}
})()`;
