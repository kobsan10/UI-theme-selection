import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "app-settings";

const DEFAULT_SETTINGS = {
  theme: "light",
  language: "en",
};

const VALID_THEMES = ["light", "dark"];
const VALID_LANGUAGES = ["en", "th"];

// Read once at startup. Anything malformed falls back to the defaults so a bad
// localStorage value can never crash the app on boot.
function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;

    const parsed = JSON.parse(raw);
    return {
      theme: VALID_THEMES.includes(parsed?.theme)
        ? parsed.theme
        : DEFAULT_SETTINGS.theme,
      language: VALID_LANGUAGES.includes(parsed?.language)
        ? parsed.language
        : DEFAULT_SETTINGS.language,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(loadSettings);

  // Persist on every change to theme or language.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Storage full or blocked (private mode) — settings still work in-memory.
    }
  }, [settings]);

  // Let CSS drive the palette from a single attribute on <html>.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", settings.theme);
    document.documentElement.setAttribute("lang", settings.language);
  }, [settings.theme, settings.language]);

  const value = useMemo(
    () => ({
      theme: settings.theme,
      language: settings.language,
      setTheme: (theme) => setSettings((prev) => ({ ...prev, theme })),
      setLanguage: (language) => setSettings((prev) => ({ ...prev, language })),
      resetSettings: () => setSettings(DEFAULT_SETTINGS),
    }),
    [settings]
  );

  return (
    <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used inside a <SettingsProvider>");
  }
  return context;
}
