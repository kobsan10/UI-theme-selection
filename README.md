# UI Theme Selection

React + Vite app for choosing a theme (light/dark) and language (EN/TH). Settings apply
instantly across the app and survive a refresh via `localStorage`.

```bash
npm install
npm run dev
```

## Structure

- `src/context/SettingsContext.jsx` — provider holding `theme`, `language`, plus
  `setTheme`, `setLanguage`, `resetSettings`. Loads from the `app-settings` key on
  startup and writes back on every change.
- `src/i18n/translations.js` — EN/TH strings and the `getTranslator(language)` helper.
- `src/components/Header.jsx` — localized title.
- `src/components/SettingsPanel.jsx` — theme + language selectors and reset button.
- `src/components/PreviewCard.jsx` — shows the current settings and a localized sample message.

Theming is CSS-variable based: the provider sets `data-theme` on `<html>` and
`src/styles.css` swaps the palette.
