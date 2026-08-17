import Header from "./components/Header.jsx";
import SettingsPanel from "./components/SettingsPanel.jsx";
import PreviewCard from "./components/PreviewCard.jsx";

export default function App() {
  return (
    <main className="app">
      <Header />
      <div className="grid">
        <SettingsPanel />
        <PreviewCard />
      </div>
    </main>
  );
}
