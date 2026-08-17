export const translations = {
  en: {
    welcome: "Welcome",
    subtitle: "Pick a theme and a language — everything updates instantly.",
    settings: "Settings",
    theme: "Theme",
    language: "Language",
    light: "Light",
    dark: "Dark",
    english: "English",
    thai: "Thai",
    reset: "Reset to defaults",
    preview: "Preview",
    currentTheme: "Current theme",
    currentLanguage: "Current language",
    sampleMessage: "This is your preference preview.",
    savedNote: "Your settings are saved in localStorage as “app-settings”.",
  },
  th: {
    welcome: "ยินดีต้อนรับ",
    subtitle:
      "เลือกธีมและภาษา — ทุกอย่างจะอัปเดตทันที",
    settings: "การตั้งค่า",
    theme: "ธีม",
    language: "ภาษา",
    light: "สว่าง",
    dark: "มืด",
    english: "อังกฤษ",
    thai: "ไทย",
    reset: "รีเซ็ตค่าเริ่มต้น",
    preview: "ตัวอย่าง",
    currentTheme: "ธีมปัจจุบัน",
    currentLanguage: "ภาษาปัจจุบัน",
    sampleMessage:
      "นี่คือหน้าตัวอย่างการตั้งค่า",
    savedNote:
      "การตั้งค่าถูกบันทึกใน localStorage กุญแจ “app-settings”",
  },
};

// Small helper so components read `t("welcome")` instead of indexing the map.
export function getTranslator(language) {
  const dictionary = translations[language] ?? translations.en;
  return (key) => dictionary[key] ?? key;
}
