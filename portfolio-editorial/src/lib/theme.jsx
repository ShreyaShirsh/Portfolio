import { createContext, useCallback, useContext, useEffect, useState } from "react";

// Light is the default. The inline script in index.html applies the saved
// choice to <html data-theme> before the page paints, so there is no flash;
// this provider just keeps React in sync with it and persists changes.
const ThemeContext = createContext({ theme: "light", toggle: () => {} });

const THEME_COLOR = { light: "#f8f4ee", dark: "#12151c" };

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light"
  );

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage may be blocked; the theme still applies for this visit */
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
  }, [theme]);

  const toggle = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
