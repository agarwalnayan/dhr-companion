import { Languages } from 'lucide-react';
import { languageOptions } from '../data/translations';

function LanguageSwitcher({ language, onChange, t }) {
  return (
    <div className="language-switcher">
      <Languages size={16} aria-hidden="true" />
      <select
        value={language}
        onChange={(event) => onChange(event.target.value)}
        aria-label={t ? t('chooseLanguage') : 'Choose language'}
      >
        {languageOptions.map((option) => (
          <option key={option.code} value={option.code}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default LanguageSwitcher;