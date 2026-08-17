import { useSettings } from "../context/SettingsContext.jsx";
import { getTranslator } from "../i18n/translations.js";

export default function Header() {
  const { language } = useSettings();
  const t = getTranslator(language);

  return (
    <header className="header">
      <h1>{t("welcome")}</h1>
      <p className="muted">{t("subtitle")}</p>
    </header>
  );
}
