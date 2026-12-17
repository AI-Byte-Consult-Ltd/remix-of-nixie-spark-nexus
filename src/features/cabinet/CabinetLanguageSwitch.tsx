import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { isHiddenLang } from "@/i18n/hiddenLangs";
import { cn } from "@/lib/utils";
import { trackUsage } from "@/lib/usageAnalytics";

// The cabinet's own language menu. English is the default (LanguageContext
// falls back to "en" when nothing was chosen); the choice is remembered.
// Hidden languages (src/i18n/hiddenLangs.ts, now Russian) are not offered,
// same as in the site header; in the Google Play app they never apply.
const ALL_OPTIONS: Array<{ value: Language; label: string; title: string }> = [
  { value: "en", label: "EN", title: "English" },
  { value: "ru", label: "RU", title: "Русский" },
  { value: "bg", label: "BG", title: "Български" },
  { value: "es", label: "ES", title: "Español" },
  { value: "pt", label: "PT", title: "Português" },
];
const OPTIONS = ALL_OPTIONS.filter((option) => !isHiddenLang(option.value));

export const CabinetLanguageSwitch = ({ className }: { className?: string }) => {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language"
      className={cn("inline-flex rounded-lg border border-border p-0.5", className)}
    >
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          title={option.title}
          aria-pressed={language === option.value}
          onClick={() => {
            setLanguage(option.value);
            trackUsage("language_changed", { language: option.value });
          }}
          className={cn(
            "rounded-md px-2 py-1 text-xs font-medium transition-colors",
            language === option.value
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};
