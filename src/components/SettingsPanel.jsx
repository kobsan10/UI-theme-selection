import { useSettings } from "../context/SettingsContext.jsx";
import { getTranslator } from "../i18n/translations.js";

export default function SettingsPanel() {
  const { theme, language, setTheme, setLanguage, resetSettings } =
    useSettings();
  const t = getTranslator(language);

  return (
    <section className="card">
      <h2>{t("settings")}</h2>

      <div className="field">
        <span className="field-label">{t("theme")}</span>
        <div className="button-group" role="group" aria-label={t("theme")}>
          <button
            type="button"
            className={theme === "light" ? "chip chip-active" : "chip"}
            aria-pressed={theme === "light"}
            onClick={() => setTheme("light")}
          >
            ☀️ {t("light")}
          </button>
          <button
            type="button"
            className={theme === "dark" ? "chip chip-active" : "chip"}
            aria-pressed={theme === "dark"}
            onClick={() => setTheme("dark")}
          >
            🌙 {t("dark")}
          </button>
        </div>
      </div>

      <div className="field">
        <span className="field-label">{t("language")}</span>
        <div className="button-group" role="group" aria-label={t("language")}>
          <button
            type="button"
            className={language === "en" ? "chip chip-active" : "chip"}
            aria-pressed={language === "en"}
            onClick={() => setLanguage("en")}
          >
            EN — {t("english")}
          </button>
          <button
            type="button"
            className={language === "th" ? "chip chip-active" : "chip"}
            aria-pressed={language === "th"}
            onClick={() => setLanguage("th")}
          >
            TH — {t("thai")}
          </button>
        </div>
      </div>

      <button type="button" className="reset" onClick={resetSettings}>
        {t("reset")}
      </button>
    </section>
  );
}
