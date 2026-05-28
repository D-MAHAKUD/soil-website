import { Globe } from 'lucide-react';

const LANGUAGES = ['English', 'Hindi', 'Odia'];

export default function LanguageSelector({ language, setLanguage }) {
  return (
    <div className="lang-select-wrap">
      <Globe size={15} />
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="lang-select"
      >
        {LANGUAGES.map((lang) => (
          <option key={lang} value={lang}>{lang}</option>
        ))}
      </select>
    </div>
  );
}
