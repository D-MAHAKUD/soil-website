import { Globe } from 'lucide-react';
import type { SupportedLanguage } from '../types';

interface LanguageSelectorProps {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
}

const LANGUAGES: SupportedLanguage[] = ['English', 'Hindi', 'Odia'];

export default function LanguageSelector({ language, setLanguage }: LanguageSelectorProps) {
  return (
    <div className="lang-select-wrap">
      <Globe size={15} />
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
        className="lang-select"
      >
        {LANGUAGES.map((lang) => (
          <option key={lang} value={lang}>{lang}</option>
        ))}
      </select>
    </div>
  );
}
