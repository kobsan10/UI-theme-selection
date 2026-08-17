import { useSettings } from "../context/SettingsContext.jsx";
import { getTranslator } from "../i18n/translations.js";

export default function PreviewCard() {
  const { theme, language } = useSettings();
  const t = getTranslator(language);

  return (
    <section className="card">
      <h2>{t("preview")}</h2>

      <dl className="rows">
        <div className="row">
          <dt>{t("currentTheme")}</dt>
          <dd>{theme === "light" ? `☀️ ${t("light")}` : `🌙 ${t("dark")}`}</dd>
        </div>
        <div className="row">
          <dt>{t("currentLanguage")}</dt>
          <dd>
            {language === "en" ? `EN — ${t("english")}` : `TH — ${t("thai")}`}
          </dd>
        </div>
      </dl>

      <p className="sample">{t("sampleMessage")}</p>
      <p className="muted small">{t("savedNote")}</p>
    </section>
  );
}
