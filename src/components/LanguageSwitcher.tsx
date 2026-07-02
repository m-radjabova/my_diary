import { useTranslation } from "react-i18next";

interface LanguageSwitcherProps {
  compact?: boolean;
}

function LanguageSwitcher({ compact = false }: LanguageSwitcherProps) {
  const { i18n, t } = useTranslation();

  const languages = [
    { code: "en", label: "EN", title: t("common.english") },
    { code: "ru", label: "RU", title: t("common.russian") },
  ] as const;

  return (
    <div
      className={`theme-soft inline-flex items-center rounded-full border p-1 ${
        compact ? "gap-1" : "gap-1.5"
      }`}
      aria-label={t("language.switcherLabel")}
    >
      {languages.map((language) => {
        const isActive = i18n.language === language.code;

        return (
          <button
            key={language.code}
            type="button"
            onClick={() => void i18n.changeLanguage(language.code)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-300 ${
              isActive
                ? "bg-violet-500 text-white shadow-lg shadow-violet-500/20"
                : "theme-text-muted hover:text-[var(--text-primary)]"
            }`}
            title={language.title}
            aria-pressed={isActive}
          >
            {language.label}
          </button>
        );
      })}
    </div>
  );
}

export default LanguageSwitcher;
